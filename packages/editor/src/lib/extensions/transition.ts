import {Node, mergeAttributes} from '@tiptap/core';

/** The name of the transition node. */
export const TRANSITION_NODE_NAME = 'transition' as const;

export const TRANSITION_KEY = '6';

export interface TransitionOptions {
  HTMLAttributes: Record<string, any>;
}

export function isTransitionLine(text: string): boolean {
  const trimmed = text.trim();
  return trimmed.length > 0 && trimmed.endsWith(':');
}

export function stripTransitionMarker(text: string): string {
  return text.trim();
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    transition: {
      /**
       * Set transition
       */
      setTransition: () => ReturnType;
      /**
       * Toggle transition
       */
      toggleTransition: () => ReturnType;
    };
  }
}

export const Transition = Node.create<TransitionOptions>({
  name: TRANSITION_NODE_NAME,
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
        tag: 'p[data-type="transition"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'transition',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setTransition:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleTransition:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, 'action');
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${TRANSITION_KEY}`]: () => this.editor.commands.setTransition(),
    };
  },
});
