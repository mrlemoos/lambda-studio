import {Node, mergeAttributes} from '@tiptap/core';
import {CHARACTER_NAME_NODE_NAME} from './character-name';

/** The name of the parenthetical node. */
export const PARENTHETICAL_NODE_NAME = 'parenthetical' as const;

export const PARENTHETICAL_KEY = '5';

export interface ParentheticalOptions {
  HTMLAttributes: Record<string, any>;
}

export function isParentheticalLine(text: string): boolean {
  return /^\s*\(/.test(text);
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    parenthetical: {
      /**
       * Set parenthetical
       */
      setParenthetical: () => ReturnType;
      /**
       * Toggle parenthetical
       */
      toggleParenthetical: () => ReturnType;
    };
  }
}

export const Parenthetical = Node.create<ParentheticalOptions>({
  name: PARENTHETICAL_NODE_NAME,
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
        tag: 'p[data-type="parenthetical"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'parenthetical',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setParenthetical:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleParenthetical:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, CHARACTER_NAME_NODE_NAME);
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${PARENTHETICAL_KEY}`]: () => this.editor.commands.toggleParenthetical(),
    };
  },
});
