'use client';
import {cn} from '@lambda-studio/css';
import {Dock} from '@lambda-studio/design/dock';
import * as TipTap from '@tiptap/react';
import type {HTMLAttributes, JSX, ReactNode} from 'react';

import {EditorProvider} from './editor-context';
import {Action, CharacterName, Dialogue, FountainEnter, Parenthetical, SceneHeading, Transition} from './extensions';
import {Document, Paragraph, Text} from './extensions/core';
import {useKeyboardCaptureEffect} from './keyboard-capture';

/** The fallback content of the editor. */
const FALLBACK_CONTENT = '<p data-type="action"></p>';

/** The editor container classes for setting the basic paper layout. */
const EDITOR_CONTAINER_CLASS = cn('overflow-hidden');

/** The editor page container classes for setting the basic paper layout. */
const EDITOR_PAGE_CLASS = cn(
  'outline-none',
  'focus:outline-none',
  'box-border',
  'w-(--size-paper-width)',
  'min-h-(--size-paper-height)',
  'pl-(--size-paper-left-margin)',
  'pr-(--size-paper-right-margin)',
  'pt-(--size-paper-top-margin)',
  'pb-(--size-paper-bottom-margin)',
  'border border-(--color-border)',
  'text-script',
  'font-script',
  'leading-normal',
  '[&_p.is-editor-empty:first-child:before]:content-[attr(data-placeholder)]',
  '[&_p.is-editor-empty:first-child:before]:float-left',
  '[&_p.is-editor-empty:first-child:before]:text-[#adb5bd]',
  '[&_p.is-editor-empty:first-child:before]:pointer-events-none',
  '[&_p.is-editor-empty:first-child:before]:h-0'
);

const PARAGRAPH_CLASS = cn('my-2');

const SCENE_HEADING_CLASS = cn('uppercase', 'text-left', 'mt-4', 'mb-2');

const CHARACTER_NAME_CLASS = cn('uppercase', 'mx-auto', 'text-center', 'mt-4', 'mb-1', 'max-w-[22ch]');

const DIALOGUE_CLASS = cn('mx-auto', 'my-1', 'text-left', 'max-w-[38ch]', 'leading-[1.6]');

const ACTION_CLASS = cn(
  'text-left',
  'my-3',
  'leading-normal',
  'data-[align=center]:text-center',
  'data-[align=center]:mx-auto'
);

const PARENTHETICAL_CLASS = cn('mx-auto', 'my-1', 'text-left', 'max-w-[32ch]', 'leading-[1.4]');

const TRANSITION_CLASS = cn('uppercase', 'text-right', 'mt-4', 'mb-2', 'pr-[5%]');

/** The default placeholder text to display in the editor when it is empty. */
const DEFAULT_PLACEHOLDER = 'Start writing your screenplay...' as const;

export namespace Editor {
  /** The type of the editor instance. It is a type alias for the `TipTap.Editor` type. */
  export type Instance = TipTap.Editor;
  export interface Slots {
    dock?: Omit<Dock.Props, 'children'>;
    dockItem?: Omit<Dock.Item.Props, 'children'>;
  }
  export interface TextChangeEvent {
    /** The new content of the editor. */
    content: string;
    /** The editor instance that triggered the event. */
    editor: Editor.Instance;
  }
  export interface Props extends Omit<
    HTMLAttributes<HTMLDivElement>,
    'content' | 'onChange' | 'placeholder' | 'children'
  > {
    /** The actual (controlled) content of the editor. */
    content?: string;
    /** The event handler for when the text of the editor changes. */
    onTextChange?: (event: Editor.TextChangeEvent) => void;
    /**
     * The placeholder text to display in the editor when it is empty (default: DEFAULT_PLACEHOLDER).
     * @default DEFAULT_PLACEHOLDER
     */
    placeholder?: string;
    /** The slots for the editor. */
    slots?: Editor.Slots;
    /**
     * The fallback content to display if the editor is not initialised (default: null).
     * @default null
     */
    fallback?: JSX.Element | null;
    /**
     * The descendants to whom the editor will be provided.
     * This is, in the component tree, rendered as a sibling of the `EditorContent` component.
     * Passing a custom child is useful for when a child component needs to access the editor instance via the context,
     * e.g.:
     * ```tsx
     * <Editor>
     *   <EditorDock />
     * </Editor>
     * ```
     *
     * Where, inside `editor-dock.tsx`, the editor calls `useEditorContext`.
     */
    children?: ReactNode;
    /**
     * A boolean indicating whether the editor is editable (default: true).
     * @default true
     */
    editable?: boolean;
  }
}

/**
 * A React client component that renders a feature-rich screenplay editor built on top of [TipTap](https://tiptap.dev/),
 * composed of custom extensions for Fountain screenplay syntax and a custom dock for managing the editor.
 */
export function Editor({
  content = '',
  onTextChange,
  placeholder = DEFAULT_PLACEHOLDER,
  className,
  slots,
  fallback = null,
  children,
  editable = true,
  ...props
}: Editor.Props): JSX.Element | null {
  const editor = TipTap.useEditor({
    immediatelyRender: false,
    editable,
    extensions: [
      Document,
      Text,
      Action.configure({HTMLAttributes: {class: ACTION_CLASS}}), // Action first to make it default
      Paragraph.configure({HTMLAttributes: {class: PARAGRAPH_CLASS}}),
      SceneHeading.configure({HTMLAttributes: {class: SCENE_HEADING_CLASS}}),
      CharacterName.configure({
        HTMLAttributes: {class: CHARACTER_NAME_CLASS},
      }),
      Dialogue.configure({HTMLAttributes: {class: DIALOGUE_CLASS}}),
      Parenthetical.configure({
        HTMLAttributes: {class: PARENTHETICAL_CLASS},
      }),
      Transition.configure({HTMLAttributes: {class: TRANSITION_CLASS}}),
      FountainEnter,
    ],
    content: content || FALLBACK_CONTENT,
    onUpdate: ({editor}) => {
      onTextChange?.({content: editor.getHTML(), editor});
    },
    editorProps: {
      attributes: {
        class: EDITOR_PAGE_CLASS,
        'data-placeholder': placeholder,
      },
    },
  });

  useKeyboardCaptureEffect();

  return editor ? (
    <EditorProvider editor={editor}>
      <div data-slot="editor" className={cn(EDITOR_CONTAINER_CLASS, className)} {...props}>
        <TipTap.EditorContent editor={editor} />
        {children}
      </div>
    </EditorProvider>
  ) : (
    fallback
  );
}
