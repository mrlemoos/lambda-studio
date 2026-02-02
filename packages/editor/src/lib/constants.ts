import {ACTION_KEY, ACTION_NODE_NAME} from './extensions/action';
import {CHARACTER_NAME_KEY, CHARACTER_NAME_NODE_NAME} from './extensions/character-name';
import {DIALOGUE_KEY, DIALOGUE_NODE_NAME} from './extensions/dialogue';
import {PARENTHETICAL_KEY, PARENTHETICAL_NODE_NAME} from './extensions/parenthetical';
import {SCENE_HEADING_KEY, SCENE_HEADING_NODE_NAME} from './extensions/scene-heading';
import {TRANSITION_KEY, TRANSITION_NODE_NAME} from './extensions/transition';

/**
 * A map of shortcut keys to their corresponding node names.
 * Note that this does NOT include the modifier keys (⌘, ⌥, ⇧, ⌃).
 */
export const SHORTCUT_KEYS = {
  ACTION: ACTION_KEY,
  CHARACTER_NAME: CHARACTER_NAME_KEY,
  DIALOGUE: DIALOGUE_KEY,
  PARENTHETICAL: PARENTHETICAL_KEY,
  SCENE_HEADING: SCENE_HEADING_KEY,
  TRANSITION: TRANSITION_KEY,
} as const;

/** The type of shortcut key. */
export type ShortcutKey = keyof typeof SHORTCUT_KEYS;

/** A helper function to check if a value is a shortcut key. */
export function isShortcutKey(value: unknown): value is ShortcutKey {
  return Object.values(SHORTCUT_KEYS).includes(value as never);
}

const SCRIPT_ELEMENT_TYPE_NAMES = [
  ACTION_NODE_NAME,
  CHARACTER_NAME_NODE_NAME,
  DIALOGUE_NODE_NAME,
  PARENTHETICAL_NODE_NAME,
  SCENE_HEADING_NODE_NAME,
  TRANSITION_NODE_NAME,
] as const;

/** The literal string type for the script element type. */
export type ScriptElementType = (typeof SCRIPT_ELEMENT_TYPE_NAMES)[number];

export function isScriptElementType(value: unknown): value is ScriptElementType {
  return SCRIPT_ELEMENT_TYPE_NAMES.includes(value as ScriptElementType);
}

/** The default script element type. */
export const DEFAULT_SCRIPT_ELEMENT_TYPE = ACTION_NODE_NAME;

export interface EditorDockOption {
  /** The name of the option. */
  name: string;
  /** The value of the option. */
  value: ScriptElementType;
  /** The visuals for the shortcut of the option. */
  shortcut: string;
}

/**
 * A configuration of the editor dock options with its display name, value,
 * and its visual representation of the shortcut key.
 */
export const EDITOR_DOCK_OPTIONS: EditorDockOption[] = [
  {
    name: 'Action',
    value: ACTION_NODE_NAME,
    shortcut: `⌘+${ACTION_KEY}`,
  },
  {
    name: 'Character',
    value: CHARACTER_NAME_NODE_NAME,
    shortcut: `⌘+${CHARACTER_NAME_KEY}`,
  },
  {
    name: 'Dialogue',
    value: DIALOGUE_NODE_NAME,
    shortcut: `⌘+${DIALOGUE_KEY}`,
  },
  {
    name: 'Parens',
    value: PARENTHETICAL_NODE_NAME,
    shortcut: `⌘+${PARENTHETICAL_KEY}`,
  },
  {
    name: 'Scene',
    value: SCENE_HEADING_NODE_NAME,
    shortcut: `⌘+${SCENE_HEADING_KEY}`,
  },
  {
    name: 'Transition',
    value: TRANSITION_NODE_NAME,
    shortcut: `⌘+${TRANSITION_KEY}`,
  },
].sort((left, right) => left.shortcut.localeCompare(right.shortcut));

/** The welcome script for the editor page, written as an HTML template string. */
export const WELCOME_SCRIPT = `<p class="uppercase text-left mt-4 mb-2" data-type="scene-heading">INT. WELCOME TO ZED - NIGHT</p><p class="text-left my-3 leading-normal" data-type="action">Are you a night owl?&nbsp;&nbsp;A dream chaser?&nbsp;&nbsp;A cafe writer?</p><p class="text-left my-3 leading-normal" data-type="action">It doesn't matter.</p><p class="text-left my-3 leading-normal" data-type="action">You should find your inspiration and blocks here.</p><p class="text-left my-3 leading-normal" data-type="action">God didn't create the universe in a day.</p><p class="text-left my-3 leading-normal" data-type="action">So enjoy the ride.</p><p class="text-left my-3 leading-normal" data-type="action">And create.</p>`;
