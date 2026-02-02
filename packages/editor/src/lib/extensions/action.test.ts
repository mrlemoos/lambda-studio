import {describe, expect, it} from 'vitest';
import {isActionLine, isCentredLine, stripActionMarker} from './action';

describe('action helpers', () => {
  it('detects action marker', () => {
    // Arrange
    const withMarker = '! Move';
    const withoutMarker = 'Move';

    // Act
    const withMarkerResult = isActionLine(withMarker);
    const withoutMarkerResult = isActionLine(withoutMarker);

    // Assert
    expect(withMarkerResult).toBe(true);
    expect(withoutMarkerResult).toBe(false);
  });

  it('strips action marker', () => {
    // Arrange
    const input = '! Move';

    // Act
    const result = stripActionMarker(input);

    // Assert
    expect(result).toBe('Move');
  });

  it('detects centered lines', () => {
    // Arrange
    const centered = '>CENTER<';
    const notCentered = 'CENTER';

    // Act
    const centeredResult = isCentredLine(centered);
    const notCenteredResult = isCentredLine(notCentered);

    // Assert
    expect(centeredResult).toBe(true);
    expect(notCenteredResult).toBe(false);
  });
});
