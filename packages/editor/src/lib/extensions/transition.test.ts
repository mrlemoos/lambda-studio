import {describe, expect, it} from 'vitest';
import {isTransitionLine, stripTransitionMarker} from './transition';

describe('transition helpers', () => {
  it('detects transition lines', () => {
    // Arrange
    const withColon = 'CUT TO:';
    const withoutColon = 'CUT TO';

    // Act
    const withColonResult = isTransitionLine(withColon);
    const withoutColonResult = isTransitionLine(withoutColon);

    // Assert
    expect(withColonResult).toBe(true);
    expect(withoutColonResult).toBe(false);
  });

  it('preserves transition colon', () => {
    // Arrange
    const input = 'CUT TO:';

    // Act
    const result = stripTransitionMarker(input);

    // Assert
    expect(result).toBe('CUT TO:');
  });
});
