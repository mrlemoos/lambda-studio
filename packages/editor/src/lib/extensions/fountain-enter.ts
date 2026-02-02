import {Extension} from '@tiptap/core';

import {ACTION_NODE_NAME, isActionLine, isCentredLine, stripActionMarker, stripCenterMarkers} from './action';
import {
  CHARACTER_NAME_KEY,
  CHARACTER_NAME_NODE_NAME,
  isCharacterNameLine,
  stripCharacterNameMarker,
} from './character-name';
import {DIALOGUE_NODE_NAME} from './dialogue';
import {PARENTHETICAL_NODE_NAME, isParentheticalLine} from './parenthetical';
import {SCENE_HEADING_NODE_NAME, isSceneHeadingLine} from './scene-heading';
import {TRANSITION_NODE_NAME, isTransitionLine, stripTransitionMarker} from './transition';

export const FountainEnter = Extension.create({
  name: 'fountainEnter',
  addKeyboardShortcuts() {
    return {
      Tab: () => {
        const {state} = this.editor;
        const {selection} = state;

        if (([DIALOGUE_NODE_NAME, ACTION_NODE_NAME] as string[]).includes(selection.$head.parent.type.name)) {
          const chain = this.editor.chain().setNode(CHARACTER_NAME_KEY);
          return chain.run();
        }
        return false;
      },
      Enter: () => {
        const {state} = this.editor;
        const {selection} = state;
        const $from = selection.$from;
        const lineText = $from.parent.textContent;

        let targetType: string | null = null;
        let targetAttrs: Record<string, unknown> | undefined;
        let updatedText = lineText;

        if (isSceneHeadingLine(lineText)) {
          targetType = SCENE_HEADING_NODE_NAME;
          if (lineText.trim().startsWith('.')) {
            updatedText = lineText.replace(/^\s*\.\s?/, '');
          }
        } else if (isTransitionLine(lineText)) {
          targetType = TRANSITION_NODE_NAME;
          updatedText = stripTransitionMarker(lineText);
        } else if (isParentheticalLine(lineText)) {
          targetType = PARENTHETICAL_NODE_NAME;
        } else if (isCentredLine(lineText)) {
          targetType = ACTION_NODE_NAME;
          targetAttrs = {align: 'center'};
          updatedText = stripCenterMarkers(lineText);
        } else if (isCharacterNameLine(lineText)) {
          targetType = CHARACTER_NAME_NODE_NAME;
          updatedText = stripCharacterNameMarker(lineText);
        } else if (isActionLine(lineText)) {
          targetType = ACTION_NODE_NAME;
          updatedText = stripActionMarker(lineText);
        }

        if (!targetType) {
          return false;
        }

        const range = {from: $from.start(), to: $from.end()};
        const shouldSetDialogue = targetType === CHARACTER_NAME_NODE_NAME;

        const chain = this.editor
          .chain()
          .setNode(targetType, targetAttrs)
          .insertContentAt(range, updatedText)
          .splitBlock();

        if (shouldSetDialogue) {
          chain.setNode(DIALOGUE_NODE_NAME);
        }

        return chain.run();
      },
    };
  },
});
