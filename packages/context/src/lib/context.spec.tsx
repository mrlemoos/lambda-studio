import {InvariantError} from '@lambda-studio/invariant';
import {renderHookSandbox as renderHook, renderSandbox} from '@lambda-studio/testing';
import type {JSX} from 'react';
import {expect, test} from 'vitest';

import {ContextInstanceNotFoundError, createContext, isContextInstanceNotFoundError} from './context.js';

interface SampleContext {
  value: string;
}

interface DisplayNameMeta {
  displayName?: string;
}

const sampleContext = createContext<SampleContext>({displayName: 'Sample'});

function SampleValueReader(): JSX.Element {
  const {value} = sampleContext.useContext();
  return <span>{value}</span>;
}

test('createContext() should throw ContextInstanceNotFoundError when used outside Provider', () => {
  // Arrange
  const {useContext} = createContext<SampleContext>({displayName: 'SampleMissingProvider'});

  // Act
  const fn = () => renderHook(() => useContext());

  // Assert
  expect(fn).toThrow(ContextInstanceNotFoundError);
});

test('ContextInstanceNotFoundError should replace the context placeholder', () => {
  // Arrange
  const message = String('Missing {{context}} provider.');

  // Act
  const error = new ContextInstanceNotFoundError('ThemeContext', message);

  // Assert
  expect(error.message).toBe('Missing ThemeContext provider.');
  expect(error.context()).toBe('ThemeContext');
});

test('isContextInstanceNotFoundError() should return true for ContextInstanceNotFoundError instances', () => {
  // Arrange
  const error = new ContextInstanceNotFoundError('ThemeContext', 'Missing {{context}} provider.');

  // Act
  const result = isContextInstanceNotFoundError(error);

  // Assert
  expect(result).toBe(true);
});

test('isContextInstanceNotFoundError() should return true for named objects', () => {
  // Arrange
  const errorLike: {name: string} = {name: 'ContextInstanceNotFoundError'};

  // Act
  const result = isContextInstanceNotFoundError(errorLike);

  // Assert
  expect(result).toBe(true);
});

test('isContextInstanceNotFoundError() should return true for symbol-marked objects', () => {
  // Arrange
  const errorLike: {$__contextInstanceNotFoundErrorSymbol: symbol} = {
    $__contextInstanceNotFoundErrorSymbol: Symbol.for('context.instance.not.found.error'),
  };

  // Act
  const result = isContextInstanceNotFoundError(errorLike);

  // Assert
  expect(result).toBe(true);
});

test('isContextInstanceNotFoundError() should return false for other errors', () => {
  // Arrange
  const error = new Error('Nope');

  // Act
  const result = isContextInstanceNotFoundError(error);

  // Assert
  expect(result).toBe(false);
});

test('isContextInstanceNotFoundError() should return false for non-object values', () => {
  // Arrange
  const value = String('invalid');

  // Act
  const result = isContextInstanceNotFoundError(value);

  // Assert
  expect(result).toBe(false);
});

test('createContext() should throw an InvariantError when displayName is missing', () => {
  // Arrange
  const options: {displayName: string} = {displayName: ''};

  // Act
  const fn: () => void = () => createContext<SampleContext>(options);

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('createContext() should throw an InvariantError when displayName ends with Context', () => {
  // Arrange
  const options: {displayName: string} = {displayName: 'SampleContext'};

  // Act
  const fn: () => void = () => createContext<SampleContext>(options);

  // Assert
  expect(fn).toThrow(InvariantError);
});

test('createContext() should set displayName metadata for provider and hook', () => {
  // Arrange
  const {Provider, displayName, useContext} = createContext<SampleContext>({displayName: 'Metadata'});

  // Act
  const providerName = (Provider as DisplayNameMeta).displayName;
  const hookName = (useContext as DisplayNameMeta).displayName;

  // Assert
  expect(displayName).toBe('MetadataContext');
  expect(providerName).toBe('Provider(MetadataContext)');
  expect(hookName).toBe('useContext(MetadataContext)');
});

test('createContext() should provide values to descendants', () => {
  // Arrange
  const value: SampleContext = {value: 'provided'};

  // Act
  const {screen} = renderSandbox(
    <sampleContext.Provider value={value.value}>
      <SampleValueReader />
    </sampleContext.Provider>,
    {}
  );

  // Assert
  expect(screen.getByText('provided')).toBeTruthy();
});

test('createContext() should return defaultValue when no Provider is present', () => {
  // Arrange
  const defaultValue: SampleContext = {value: 'default'};
  const {useContext} = createContext<SampleContext>({
    displayName: 'DefaultValue',
    defaultValue,
  });

  // Act
  const {result} = renderHook(() => useContext());

  // Assert
  expect(result.current).toBe(defaultValue);
});

test('createContext() should use the custom error message when throwing', () => {
  // Arrange
  const {useContext} = createContext<SampleContext>({
    displayName: 'CustomMessage',
    error: () => 'Missing {{context}} provider.',
  });

  // Act
  const fn: () => void = () => renderHook(() => useContext());

  // Assert
  expect(fn).toThrow('Missing CustomMessageContext provider.');
});
