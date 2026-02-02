import {describe, expect, it} from 'vitest';
import {isCharacterNameLine, stripCharacterNameMarker} from './character-name';

describe('character name helpers', () => {
  it('detects @ marker', () => {
    // Arrange
    const input = '@ALICE';

    // Act
    const result = isCharacterNameLine(input);

    // Assert
    expect(result).toBe(true);
  });

  it('strips @ marker', () => {
    // Arrange
    const input = '@ALICE';

    // Act
    const result = stripCharacterNameMarker(input);

    // Assert
    expect(result).toBe('ALICE');
  });

  it('detects uppercase names that are not scene headings', () => {
    // Arrange
    const character = 'ALICE';
    const sceneHeading = 'INT. OFFICE';

    // Act
    const characterResult = isCharacterNameLine(character);
    const sceneHeadingResult = isCharacterNameLine(sceneHeading);

    // Assert
    expect(characterResult).toBe(true);
    expect(sceneHeadingResult).toBe(false);
  });
});
