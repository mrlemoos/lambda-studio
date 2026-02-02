'use client';
import {createContext} from '@lambda-studio/context';
import type {Editor} from '@tiptap/react';

/** The type of the editor instance. */

interface EditorContextType {
  editor: Editor;
}

export const {Provider: EditorProvider, useContext: useEditorContext} = createContext<EditorContextType>({
  displayName: 'Editor',
});
