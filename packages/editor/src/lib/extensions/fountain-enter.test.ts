import {Editor} from '@tiptap/core';
import {afterEach, describe, expect, it} from 'vitest';
import {Action} from './action';
import {CharacterName} from './character-name';
import {Document, Paragraph, Text} from './core';
import {Dialogue} from './dialogue';
import {FountainEnter} from './fountain-enter';
import {Parenthetical} from './parenthetical';
import {SceneHeading} from './scene-heading';
import {Transition} from './transition';

function createEditor() {
  return new Editor({
    extensions: [
      Document,
      Text,
      Action,
      Paragraph,
      SceneHeading,
      CharacterName,
      Dialogue,
      Parenthetical,
      Transition,
      FountainEnter,
    ],
    content: '<p data-type="action"></p>',
  });
}

function pressEnter(editor: Editor) {
  editor.commands.focus('end');
  editor.view.dom.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'Enter',
      code: 'Enter',
      keyCode: 13,
      which: 13,
      bubbles: true,
    })
  );
}

describe('FountainEnter', () => {
  let editor: Editor;

  afterEach(() => {
    editor?.destroy();
  });

  it('converts @ character names on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">@ALICE</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('characterName');
    expect(first.textContent).toBe('ALICE');
  });

  it('converts uppercase character names on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">ALICE</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('characterName');
    expect(first.textContent).toBe('ALICE');
  });

  it('converts dot-prefixed scene headings on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">.INT. OFFICE</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('sceneHeading');
    expect(first.textContent).toBe('INT. OFFICE');
  });

  it('converts transitions ending with a colon on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">CUT TO:</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('transition');
    expect(first.textContent).toBe('CUT TO:');
  });

  it('converts action lines on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">! Runs</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('action');
    expect(first.textContent).toBe('Runs');
  });

  it('converts parentheticals on Enter', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">(whispering)</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('parenthetical');
    expect(first.textContent).toBe('(whispering)');
  });

  it('centers action lines wrapped with > and <', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">&gt;CENTER&lt;</p>');

    // Act
    pressEnter(editor);

    // Assert
    const first = editor.state.doc.child(0);
    expect(first.type.name).toBe('action');
    expect(first.attrs.align).toBe('center');
    expect(first.textContent).toBe('CENTER');
  });

  it('sets the next line to dialogue after character names', () => {
    // Arrange
    editor = createEditor();
    editor.commands.setContent('<p data-type="action">@ALICE</p>');

    // Act
    pressEnter(editor);

    // Assert
    const second = editor.state.doc.child(1);
    expect(second.type.name).toBe('dialogue');
  });
});
