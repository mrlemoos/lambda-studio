'use client';
import {Dock} from '@lambda-studio/design/dock';
import {Listbox} from '@lambda-studio/design/listbox';
import {Shortcut} from '@lambda-studio/design/shortcut';
import type {Editor} from '@tiptap/react';
import {useCallback, useEffect, useState, type JSX} from 'react';

import {
  DEFAULT_SCRIPT_ELEMENT_TYPE,
  EDITOR_DOCK_OPTIONS,
  isScriptElementType,
  type ScriptElementType,
} from './constants';

/** A (local) helper function that derives the active script element type from the current selection. */
function getActiveElementType(editor: Editor): ScriptElementType {
  const selection = editor.state.selection;
  const nodeName = selection?.$anchor?.parent?.type?.name;
  return isScriptElementType(nodeName) ? nodeName : DEFAULT_SCRIPT_ELEMENT_TYPE;
}

/** A (local) helper function that computes the label of the editor dock option. */
function computeLabel(value: ScriptElementType): string {
  const option = EDITOR_DOCK_OPTIONS.find((option) => option.value === value);
  return option?.name ?? value;
}

interface EditorDockProps {
  /** The editor instance. */
  editor: Editor;
}

/**
 * The editor dock component.
 *
 * ```tsx
 * <EditorDock editor={editor} />
 * ```
 */

export function EditorDock({editor}: EditorDockProps): JSX.Element {
  const [activeElementType, setActiveElementType] = useState<ScriptElementType>(DEFAULT_SCRIPT_ELEMENT_TYPE);

  useEffect(() => {
    const handleSelectionUpdate = ({editor}: {editor: Editor}) => {
      setActiveElementType(getActiveElementType(editor));
    };

    // synchronises once on mount to reflect the initial selection.
    handleSelectionUpdate({editor});

    editor.on('selectionUpdate', handleSelectionUpdate);

    return () => {
      editor.off('selectionUpdate', handleSelectionUpdate);
    };
  }, [editor]);

  const handleSelectionChange = useCallback(
    ({value}: Listbox.SelectionEvent<ScriptElementType>) => {
      setActiveElementType(value);
      editor.commands.setNode(value);
    },
    [editor]
  );

  return (
    <Dock>
      <Dock.Item as="div">
        <Listbox value={activeElementType} onSelectionChange={handleSelectionChange}>
          <Listbox.Button variant="inherit" className="w-40" computeLabel={computeLabel}>
            Element Type
          </Listbox.Button>
          <Listbox.Options anchor="top">
            {EDITOR_DOCK_OPTIONS.map(({name, value, shortcut}) => (
              <Listbox.Option key={value} value={value}>
                <span>{name}</span>
                <Shortcut className="ml-auto text-lg">{shortcut}</Shortcut>
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Listbox>
      </Dock.Item>
    </Dock>
  );
}
