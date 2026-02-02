import {describe, expect, it} from 'vitest';
import {isParentheticalLine} from './parenthetical';

describe('parenthetical helpers', () => {
  it('detects parenthetical lines', () => {
    // Arrange
    const parenthetical = '(whispering)';
    const plain = 'whispering';

    // Act
    const parentheticalResult = isParentheticalLine(parenthetical);
    const plainResult = isParentheticalLine(plain);

    // Assert
    expect(parentheticalResult).toBe(true);
    expect(plainResult).toBe(false);
  });
});
