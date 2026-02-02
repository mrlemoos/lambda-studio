import {Node, mergeAttributes} from '@tiptap/core';
import {isSceneHeadingLine} from './scene-heading';

/** The name of the character name node. */
export const CHARACTER_NAME_NODE_NAME = 'characterName' as const;
export const CHARACTER_NAME_KEY = '3';

export interface CharacterNameOptions {
  HTMLAttributes: Record<string, any>;
}

export function isCharacterNameLine(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith('@')) {
    return true;
  }
  if (isSceneHeadingLine(trimmed)) {
    return false;
  }
  const hasUppercase = /[A-Z]/.test(trimmed);
  const hasLowercase = /[a-z]/.test(trimmed);
  return hasUppercase && !hasLowercase;
}

export function stripCharacterNameMarker(text: string): string {
  return text.replace(/^\s*@\s?/, '');
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    characterName: {
      /**
       * Set a character name
       */
      setCharacterName: () => ReturnType;
      /**
       * Toggle a character name
       */
      toggleCharacterName: () => ReturnType;
    };
  }
}

export const CharacterName = Node.create<CharacterNameOptions>({
  name: CHARACTER_NAME_NODE_NAME,
  priority: 1000,
  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },
  group: 'block',
  content: 'inline*',
  parseHTML() {
    return [
      {
        tag: 'p[data-type="character-name"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'character-name',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setCharacterName:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleCharacterName:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, 'action');
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${CHARACTER_NAME_KEY}`]: () => this.editor.commands.setCharacterName(),
    };
  },
});
