import {InputRule, Node, mergeAttributes} from '@tiptap/core';
import {ACTION_NODE_NAME} from './action';

/** The name of the scene heading node. */
export const SCENE_HEADING_NODE_NAME = 'sceneHeading' as const;
export const SCENE_HEADING_KEY = '1';
export interface SceneHeadingOptions {
  HTMLAttributes: Record<string, any>;
}

export function isSceneHeadingLine(text: string): boolean {
  const trimmed = text.trim();
  if (!trimmed) {
    return false;
  }
  if (trimmed.startsWith('.')) {
    return true;
  }
  return /^(?:INT\.|EXT\.|INT\.\/EXT\.|I\.|E\.|I\/E\.)\s/i.test(trimmed);
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    sceneHeading: {
      /**
       * Set a scene heading
       */
      setSceneHeading: () => ReturnType;
      /**
       * Toggle a scene heading
       */
      toggleSceneHeading: () => ReturnType;
    };
  }
}

export const SceneHeading = Node.create<SceneHeadingOptions>({
  name: SCENE_HEADING_NODE_NAME,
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
        tag: 'p[data-type="scene-heading"]',
      },
    ];
  },
  renderHTML({HTMLAttributes}) {
    return [
      'p',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-type': 'scene-heading',
      }),
      0,
    ];
  },
  addCommands() {
    return {
      setSceneHeading:
        () =>
        ({commands}) => {
          return commands.setNode(this.name);
        },
      toggleSceneHeading:
        () =>
        ({commands}) => {
          return commands.toggleNode(this.name, ACTION_NODE_NAME);
        },
    };
  },
  addKeyboardShortcuts() {
    return {
      [`Mod-${SCENE_HEADING_KEY}`]: () => this.editor.commands.setSceneHeading(),
    };
  },
  addInputRules() {
    return [
      new InputRule({
        find: /^(?:INT\.|EXT\.|INT\.\/EXT\.|I\.|E\.)\s$/i,
        handler: ({range, match, chain}) => {
          const text = match[0];
          chain()
            .deleteRange({from: range.from, to: range.to})
            .setNode(this.name)
            .insertContentAt(range.from, text)
            .run();
        },
      }),
    ];
  },
});
