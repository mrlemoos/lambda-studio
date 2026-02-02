---
name: Script Database Schema
overview: Design and implement a comprehensive database schema for project-based script management with collaboration features, draft versioning, delta tracking, and activity logging.
todos:
  - id: generate-auth-schema
    content: Run better-auth CLI to generate User, Session, Account, Verification tables
    status: completed
  - id: add-project-model
    content: Create Project model with owner and metadata fields
    status: completed
  - id: modify-script-model
    content: Add projectId and ownerId to Script model
    status: completed
  - id: modify-draft-model
    content: Add version, name, isBaseline to ScriptDraft model
    status: completed
  - id: modify-element-model
    content: Add order field to ScriptElement model
    status: completed
  - id: add-project-member
    content: Create ProjectMember model with role-based permissions
    status: completed
  - id: add-comment-model
    content: Create Comment model with polymorphic relations and threading
    status: completed
  - id: add-activity-model
    content: Create Activity model for audit logging
    status: completed
  - id: add-draft-change
    content: Create DraftChange model for delta tracking
    status: completed
  - id: add-indexes
    content: Add database indexes for optimized queries
    status: completed
  - id: generate-migration
    content: Generate and review Prisma migration files
    status: completed
isProject: false
---

# Database Schema Design for Script Management

## Overview

Extend the existing Prisma schema at `[packages/db/src/prisma/schema.prisma](packages/db/src/prisma/schema.prisma)` to support:

- Project-based organization (one project → many scripts)
- Multi-user collaboration with sharing and permissions
- Comments on scripts, drafts, and elements
- Activity/audit logging
- Delta tracking for draft changes
- Ordered script elements

## Current State

Existing models:

- **Script**: Title page info, metadata, status
- **ScriptDraft**: Version of a script
- **ScriptElement**: Individual elements (dialogue, action, etc.)

Missing: Project, User (better-auth will generate), collaboration tables, activity log, delta tracking

## Schema Design

### Core Tables

#### 1. **Project** (NEW)

Organize multiple scripts under a single project workspace.

```prisma
model Project {
  id       String @id @default(uuid())
  publicId String @unique @default(cuid())

  name        String
  description String?

  ownerId String
  owner   User   @relation(fields: [ownerId], references: [id])

  scripts Script[]
  members ProjectMember[]

  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  deletedAt DateTime?
}
```

#### 2. **Script** (MODIFY)

Add `projectId` foreign key and owner tracking.

```prisma
model Script {
  // ... existing fields ...

  projectId String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  ownerId String
  owner   User   @relation(fields: [ownerId], references: [id])

  comments Comment[]
  activities Activity[]
}
```

#### 3. **ScriptDraft** (MODIFY)

Add version number and change tracking.

```prisma
model ScriptDraft {
  // ... existing fields ...

  version     Int     @default(1)
  name        String? // Optional draft name (e.g., "First revision", "Director's cut")
  isBaseline  Boolean @default(false) // First draft in chain

  changes     DraftChange[]
  comments    Comment[]
  activities  Activity[]

  @@index([scriptId, version])
}
```

#### 4. **ScriptElement** (MODIFY)

Add explicit ordering for maintaining element sequence.

```prisma
model ScriptElement {
  // ... existing fields ...

  order Int // Position in the draft sequence

  comments Comment[]

  @@index([scriptDraftId, order])
}
```

### Collaboration Tables

#### 5. **ProjectMember** (NEW)

Track users invited to collaborate on projects with role-based permissions.

```prisma
model ProjectMember {
  id String @id @default(uuid())

  projectId String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)

  userId String
  user   User   @relation(fields: [userId], references: [id], onDelete: Cascade)

  role MemberRole @default(VIEWER)

  invitedBy String?
  invitedAt DateTime @default(now())

  @@unique([projectId, userId])
  @@index([userId])
}

enum MemberRole {
  OWNER
  EDITOR
  COMMENTER
  VIEWER
}
```

#### 6. **Comment** (NEW)

Support comments on scripts, drafts, or specific elements.

```prisma
model Comment {
  id       String @id @default(uuid())
  publicId String @unique @default(cuid())

  content String

  authorId String
  author   User   @relation(fields: [authorId], references: [id])

  // Polymorphic relationship - comment can be on script, draft, or element
  scriptId        String?
  script          Script?        @relation(fields: [scriptId], references: [id], onDelete: Cascade)

  scriptDraftId   String?
  scriptDraft     ScriptDraft?   @relation(fields: [scriptDraftId], references: [id], onDelete: Cascade)

  scriptElementId String?
  scriptElement   ScriptElement? @relation(fields: [scriptElementId], references: [id], onDelete: Cascade)

  // Thread support for replies
  parentId String?
  parent   Comment?  @relation("CommentThread", fields: [parentId], references: [id], onDelete: Cascade)
  replies  Comment[] @relation("CommentThread")

  resolved   Boolean   @default(false)
  resolvedBy String?
  resolvedAt DateTime?

  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  deletedAt DateTime?

  @@index([scriptId])
  @@index([scriptDraftId])
  @@index([scriptElementId])
  @@index([authorId])
}
```

### Activity & Delta Tracking

#### 7. **Activity** (NEW)

Audit log for tracking all actions across projects, scripts, and drafts.

```prisma
model Activity {
  id String @id @default(uuid())

  action ActivityAction

  userId String
  user   User   @relation(fields: [userId], references: [id])

  // Polymorphic - activity can be on project, script, or draft
  projectId     String?
  project       Project?     @relation(fields: [projectId], references: [id], onDelete: Cascade)

  scriptId      String?
  script        Script?      @relation(fields: [scriptId], references: [id], onDelete: Cascade)

  scriptDraftId String?
  scriptDraft   ScriptDraft? @relation(fields: [scriptDraftId], references: [id], onDelete: Cascade)

  metadata Json? // Store additional context (e.g., what changed)

  createdAt DateTime @default(now())

  @@index([projectId, createdAt])
  @@index([scriptId, createdAt])
  @@index([scriptDraftId, createdAt])
  @@index([userId, createdAt])
}

enum ActivityAction {
  PROJECT_CREATED
  PROJECT_UPDATED
  PROJECT_DELETED
  PROJECT_MEMBER_ADDED
  PROJECT_MEMBER_REMOVED

  SCRIPT_CREATED
  SCRIPT_UPDATED
  SCRIPT_DELETED
  SCRIPT_STATUS_CHANGED

  DRAFT_CREATED
  DRAFT_UPDATED
  DRAFT_PUBLISHED

  ELEMENT_ADDED
  ELEMENT_UPDATED
  ELEMENT_DELETED
  ELEMENT_REORDERED

  COMMENT_ADDED
  COMMENT_RESOLVED
}
```

#### 8. **DraftChange** (NEW)

Delta tracking for changes between drafts (tracks additions, modifications, deletions).

```prisma
model DraftChange {
  id String @id @default(uuid())

  scriptDraftId String
  scriptDraft   ScriptDraft @relation(fields: [scriptDraftId], references: [id], onDelete: Cascade)

  changeType ChangeType

  // For modified/deleted elements, reference the element
  elementId String?

  // Store the delta data
  previousContent String? // Original content (for modified/deleted)
  newContent      String? // New content (for added/modified)
  previousOrder   Int?    // Original position
  newOrder        Int?    // New position
  elementType     ScriptElementType?

  authorId  String
  author    User     @relation(fields: [authorId], references: [id])

  createdAt DateTime @default(now())

  @@index([scriptDraftId, createdAt])
}

enum ChangeType {
  ELEMENT_ADDED
  ELEMENT_MODIFIED
  ELEMENT_DELETED
  ELEMENT_MOVED
}
```

## Better Auth Integration

Better-auth will auto-generate these tables when running `npx @better-auth/cli@latest generate`:

- **user** (or **User** depending on config)
- **session**
- **account**
- **verification**

We'll reference the `User` model in our foreign keys. The better-auth CLI command needs to be run before migration.

## Implementation Steps

### Todo Tasks

1. **Generate better-auth schema**: Run CLI to create User tables
2. **Add Project model**: Create project organization table
3. **Update Script model**: Add projectId, ownerId, and relations
4. **Update ScriptDraft model**: Add versioning and change tracking
5. **Update ScriptElement model**: Add order field for sequencing
6. **Add ProjectMember model**: Implement collaboration permissions
7. **Add Comment model**: Support threaded comments on any entity
8. **Add Activity model**: Create comprehensive audit log
9. **Add DraftChange model**: Implement delta tracking between drafts
10. **Add indexes**: Optimize query performance for common access patterns
11. **Generate migration**: Create and review Prisma migration
12. **Test schema**: Verify relationships and constraints

## Considerations

### Performance

- Indexes on foreign keys and frequently queried fields
- Consider partitioning Activity table by date for long-term projects
- Element ordering query optimization with compound index

### Real-time Collaboration

- Schema supports async collaboration (comments, activity log)
- For real-time presence/cursors, consider app-layer solution (WebSockets, Pusher, Partykit)
- Consider optimistic locking for concurrent edits (add `version` field to ScriptDraft)

### Data Integrity

- Cascade deletes for project → scripts → drafts → elements
- Soft deletes (deletedAt) already implemented for recovery
- Consider adding database-level check constraints for polymorphic relations

### Scalability

- Delta tracking may create large number of records - consider archival strategy
- Activity log retention policy for old projects
- Consider separate storage for large content (S3/blob storage) if script elements grow large

## Migration Strategy

1. Run better-auth CLI first: `npx @better-auth/cli@latest generate --config=packages/auth/src/lib/auth.ts`
2. Add new models to schema
3. Generate Prisma migration: `pnpm exec prisma migrate dev --name add-collaboration-schema`
4. Review generated SQL before applying to production
5. Consider data migration script if existing Script records need projectId assignment

## Diagram

```mermaid
erDiagram
    User ||--o{ Project : owns
    User ||--o{ ProjectMember : "member of"
    User ||--o{ Script : owns
    User ||--o{ Comment : authors
    User ||--o{ Activity : performs
    User ||--o{ DraftChange : authors

    Project ||--o{ Script : contains
    Project ||--o{ ProjectMember : "has members"

    Script ||--o{ ScriptDraft : "has versions"
    Script ||--o{ Comment : "commented on"
    Script ||--o{ Activity : "activity for"
    Script }o--|| Project : "belongs to"

    ScriptDraft ||--o{ ScriptElement : contains
    ScriptDraft ||--o{ DraftChange : "tracks changes"
    ScriptDraft ||--o{ Comment : "commented on"
    ScriptDraft ||--o{ Activity : "activity for"

    ScriptElement ||--o{ Comment : "commented on"

    Comment ||--o{ Comment : "replies to"
```
