import {expect, test} from 'vitest';
import {getErrorMessage} from './error.js';

test('getErrorMessage() should return error.message when error is an Error instance', () => {
  // Arrange
  const error = new Error('Test error message');

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Test error message');
});

test('getErrorMessage() should return the string when error is a string', () => {
  // Arrange
  const error = 'String error message';

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('String error message');
});

test('getErrorMessage() should return error.message when error is an object with a string message property', () => {
  // Arrange
  const error = {message: 'Object message'};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Object message');
});

test('getErrorMessage() should return error.detail when error is an object with a string detail property', () => {
  // Arrange
  const error = {detail: 'Object detail'};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Object detail');
});

test('getErrorMessage() should return error.description when error is an object with a string description property', () => {
  // Arrange
  const error = {description: 'Object description'};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Object description');
});

test('getErrorMessage() should prioritize message over detail and description', () => {
  // Arrange
  const error = {
    message: 'Message property',
    detail: 'Detail property',
    description: 'Description property',
  };

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Message property');
});

test('getErrorMessage() should prioritize detail over description when message is absent', () => {
  // Arrange
  const error = {
    detail: 'Detail property',
    description: 'Description property',
  };

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Detail property');
});

test('getErrorMessage() should return default message when error is null', () => {
  // Arrange
  const error = null;

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error is undefined', () => {
  // Arrange
  const error = undefined;

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error is a number', () => {
  // Arrange
  const error = 42;

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error is a boolean', () => {
  // Arrange
  const error = true;

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error is an empty object', () => {
  // Arrange
  const error = {};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error object has message but it is not a string', () => {
  // Arrange
  const error = {message: 123};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error object has detail but it is not a string', () => {
  // Arrange
  const error = {detail: {nested: 'value'}};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error object has description but it is not a string', () => {
  // Arrange
  const error = {description: null};

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should return default message when error is an array', () => {
  // Arrange
  const error = ['error1', 'error2'];

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('An unknown error occurred');
});

test('getErrorMessage() should handle Error instances with empty message', () => {
  // Arrange
  const error = new Error('');

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('');
});

test('getErrorMessage() should handle custom Error subclasses', () => {
  // Arrange
  class CustomError extends Error {
    constructor(message: string) {
      super(message);
      this.name = 'CustomError';
    }
  }
  const error = new CustomError('Custom error message');

  // Act
  const result = getErrorMessage(error);

  // Assert
  expect(result).toBe('Custom error message');
});
