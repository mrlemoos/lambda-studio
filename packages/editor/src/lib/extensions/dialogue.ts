import {Node, mergeAttributes} from '@tiptap/core';
import {CHARACTER_NAME_NODE_NAME} from './character-name';

/** The name of the dialogue node. */
export const DIALOGUE_NODE_NAME = 'dialogue' as const;

/** The keyboard shortcut for the dialogue node. */
export const DIALOGUE_KEY = '4';

export interface DialogueOptions {
  HTMLAttributes: Record<string, any>;
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    dialogue: {
      /**
       * Set dialogue
       */
      setDialogue: () => ReturnType;
      /**
       * Toggle dialogue
       */
      toggleDialogue: () => ReturnType;
    };
  }
}

export const Dialogue = Node.create<DialogueOptions>({
  name: DIALOGUE_NODE_NAME,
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
        tag: 'p[data-type="dialogue"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'dialogue',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setDialogue:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleDialogue:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, CHARACTER_NAME_NODE_NAME);
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${DIALOGUE_KEY}`]: () => this.editor.commands.setDialogue(),
    };
  },
});
