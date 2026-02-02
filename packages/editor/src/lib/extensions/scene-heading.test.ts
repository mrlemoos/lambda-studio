import {describe, expect, it} from 'vitest';
import {isSceneHeadingLine} from './scene-heading';

describe('scene heading helpers', () => {
  it('isSceneHeadingLine(text) should detect dot-prefixed headings', () => {
    // Arrange
    const input = '.INT. ROOM';

    // Act
    const result = isSceneHeadingLine(input);

    // Assert
    expect(result).toBe(true);
  });

  it('isSceneHeadingLine(text) should detect standard headings', () => {
    // Arrange
    const input = 'INT. ROOM';

    // Act
    const result = isSceneHeadingLine(input);

    // Assert
    expect(result).toBe(true);
  });

  it('isSceneHeadingLine(text) should detect short headings', () => {
    // Arrange
    const interior = 'I. HOUSE';
    const exterior = 'E. HOUSE';
    const combo = 'INT./EXT. CAR';

    // Act
    const interiorResult = isSceneHeadingLine(interior);
    const exteriorResult = isSceneHeadingLine(exterior);
    const comboResult = isSceneHeadingLine(combo);

    // Assert
    expect(interiorResult).toBe(true);
    expect(exteriorResult).toBe(true);
    expect(comboResult).toBe(true);
  });
});
