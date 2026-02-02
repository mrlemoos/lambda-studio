import {invariant, InvariantError} from './invariant.js';

test('invariant(value, message) should throw an InvariantError given a falsy value', () => {
  // Arrange
  const message = 'Value is required';

  // Act
  const fn = () => invariant(false, message);

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('invariant(value, message) should throw an InvariantError given a falsy value and a custom function', () => {
  // Arrange
  const message = 'Value is required';

  // Act
  const fn = () => invariant(false, message, (message) => new InvariantError(message));

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('invariant(value, message) should not throw an InvariantError given a truthy value', () => {
  // Arrange
  const value = 'Value is required';

  // Act
  const fn = () => invariant(value, 'Value is required');

  // Assert
  expect(fn).not.toThrow(InvariantError);
});

test('invariant(value, message) should throw an InvariantError given a falsy value and a custom function', () => {
  // Arrange
  const message = 'Value is required';

  // Act
  const fn = () => invariant(false, message, (message) => new InvariantError(message));

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('invariant(value, message) should not throw an InvariantError given a truthy value and a custom function', () => {
  // Arrange
  const value = 'Value is required';

  // Act
  const fn = () => invariant(value, 'Value is required', (message) => new InvariantError(message));

  // Assert
  expect(fn).not.toThrow(InvariantError);
});

test('invariant(value, message) should throw an InvariantError given a falsy value and a custom function', () => {
  // Arrange
  const message = 'Value is required';

  // Act
  const fn = () => invariant(false, message, (message) => new InvariantError(message));

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('invariant(value, message) should not throw an InvariantError given a truthy value and a custom function', () => {
  // Arrange
  const value = 'Value is required';

  // Act
  const fn = () => invariant(value, 'Value is required', (message) => new InvariantError(message));

  // Assert
  expect(fn).not.toThrow(InvariantError);
});
