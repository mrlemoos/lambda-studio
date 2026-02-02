import {Node, mergeAttributes} from '@tiptap/core';

import {SCENE_HEADING_NODE_NAME} from './scene-heading';

/** The name of the action node. */
export const ACTION_NODE_NAME = 'action' as const;
export const ACTION_KEY = '2';

export interface ActionOptions {
  HTMLAttributes: Record<string, any>;
}

export function isActionLine(text: string): boolean {
  return /^\s*!/.test(text);
}

export function stripActionMarker(text: string): string {
  return text.replace(/^\s*!\s?/, '');
}

export function isCentredLine(text: string): boolean {
  return /^\s*>.*<\s*$/.test(text);
}

export function stripCenterMarkers(text: string): string {
  return text.replace(/^\s*>\s?/, '').replace(/\s?<\s*$/, '');
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    action: {
      /**
       * Set action/description
       */
      setAction: () => ReturnType;
      /**
       * Toggle action/description
       */
      toggleAction: () => ReturnType;
    };
  }
}

export const Action = Node.create<ActionOptions>({
  name: ACTION_NODE_NAME,
  priority: 1000, // Higher priority to make it default
  addOptions() {
    return {
      HTMLAttributes: {},
    };
  },
  addAttributes() {
    return {
      align: {
        default: null,
        parseHTML: (element) => element.getAttribute('data-align'),
        renderHTML: (attributes) => {
          if (!attributes.align) {
            return {};
          }
          return {'data-align': attributes.align};
        },
      },
    };
  },
  group: 'block',
  content: 'inline*',
  parseHTML() {
    return [
      {
        tag: 'p[data-type="action"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'action',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setAction:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleAction:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, SCENE_HEADING_NODE_NAME);
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${ACTION_KEY}`]: () => this.editor.commands.toggleAction(),
    };
  },
});
