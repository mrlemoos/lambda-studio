'use client';
import {invariant} from '@lambda-studio/invariant';
import {createContext as createContext__React, use, useMemo, type Context, type JSX, type ReactNode} from 'react';

const CONTEXT_INSTANCE_NOT_FOUND_ERROR_NAME = 'ContextInstanceNotFoundError' as const;
/** A readonly symbol used to identify the context instance not found error instance. */
const CONTEXT_INSTANCE_NOT_FOUND_ERROR_SYMBOL = Symbol.for('context.instance.not.found.error');

/**
 * The default error message to use when the context is accessed by a component
 * which is not a descendant of the context provider.
 */
const DEFAULT_ERROR_MESSAGE = `The context could not be accessed within one of the context subcomponents.
This is most likely due to the descendant components not being wrapped by the <{{context}}> provider component.
Please ensure that the <{{context}}> provider component is wrapped around the entire context structure.` as const;

export class ContextInstanceNotFoundError extends Error {
  /** A symbol used to identify the context instance not found error instance. */
  protected readonly $__contextInstanceNotFoundErrorSymbol = CONTEXT_INSTANCE_NOT_FOUND_ERROR_SYMBOL;

  constructor(
    private readonly contextName: string,
    message: string
  ) {
    super(message.replace('{{context}}', contextName));
    this.name = CONTEXT_INSTANCE_NOT_FOUND_ERROR_NAME;
    this.$__contextInstanceNotFoundErrorSymbol = CONTEXT_INSTANCE_NOT_FOUND_ERROR_SYMBOL;
  }

  /** An accessor for the name of the context instance. */
  context(): string {
    return this.contextName;
  }
}

/**
 * A type guard function that checks if the given unknown object is an instance
 * of the `ContextInstanceNotFoundError` class.
 */
export function isContextInstanceNotFoundError(error: unknown): error is ContextInstanceNotFoundError {
  if (error instanceof ContextInstanceNotFoundError) {
    return true;
  }

  if (typeof error === 'object' && !!error) {
    if ('name' in error && error.name === CONTEXT_INSTANCE_NOT_FOUND_ERROR_NAME) {
      return true;
    }
    if (
      '$__contextInstanceNotFoundErrorSymbol' in error &&
      error.$__contextInstanceNotFoundErrorSymbol === CONTEXT_INSTANCE_NOT_FOUND_ERROR_SYMBOL
    ) {
      return true;
    }
  }
  return false;
}

export interface CreateContextOptions<T> {
  /**
   * The display name of the context.
   * It should not have the suffix "Context" because it will be added automatically.
   */
  displayName: string;
  /**
   * A factory function that returns a string thrown as the error message.
   * The error parameter is the error message thrown by the context instance.
   *
   * This is used, for instance, when the accessor hook is called by a component
   * which is not a descendant of the context provider.
   *
   * You can use the `{{context}}` placeholder to insert the computed name of
   * the context instance in the returned error message. This message will be
   * thrown in an object of type `ContextInstanceError` with a `message` property.
   *
   * @default () => DEFAULT_ERROR_MESSAGE
   */
  error?: (errorType: 'undefined.context.instance') => typeof DEFAULT_ERROR_MESSAGE | (string & {});
  /**
   * The default value to use for the context.
   * @default null
   */
  defaultValue?: T | null;
}

export interface CreateContextReturnType<T> {
  /**
   * The provider component for the context with memoised value.
   *
   * The provider component expects its attributes (T) as props.
   * See an example below:
   *
   * ```tsx
   * interface ThemeContextType {
   *   theme: Theme;
   *   setTheme: (theme: Theme) => void;
   * }
   *
   * const {
   *   // ...
   *   Provider: ThemeProvider,
   * } = createContext<ThemeContextType>({ displayName: 'Theme' });
   *
   * // ...
   *
   * <ThemeProvider theme="dark">
   *   // ...
   * </ThemeProvider>
   * ```
   */
  Provider: (props: T & {children: ReactNode}) => JSX.Element;
  /**
   * A custom React hook that returns the value of the context.
   * This hook also throws an error (ContextInstanceNotFoundError) if the context value is either null or undefined.
   * See an example below:
   *
   * ```tsx
   * const {
   *   // ...
   *   useContext: useUserContext
   * } = createContext({ displayName: 'User' });
   *
   * const user = useUserContext();
   * ```
   *
   * @throws ContextInstanceNotFoundError
   */
  useContext: () => T;
  /**
   * The display name of the context.
   */
  displayName: string;
  /**
   * The context instance of a nullable value (T | null).
   */
  Context: Context<T | null>;
}

/**
 * A helper function that creates a React Context with a memoised value and named instance.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 *   Provider: ThemeProvider,
 *   useContext: useTheme,
 *   displayName: 'Theme',
 *   Context: ThemeContext,
 * } = createContext<ThemeContextType>({ displayName: 'Theme' });
 * ```
 *
 * Beyond the straightforward, basic usage, the function also allows you to pass a custom error message
 * to be thrown when the context is accessed by a component which is not a descendant of the context provider.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 * } = createContext<ThemeContextType>({ displayName: 'Theme', error: () => 'The theme context could not be accessed within one of the theme subcomponents.' });
 * ```
 *
 * You can also pass a custom error message factory function that returns a string.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 * } = createContext<ThemeContextType>({ displayName: 'Theme', error: (errorType) => {
 *   switch (errorType) {
 *     case 'undefined.context.instance':
 *       return 'The theme context could not be accessed within one of the theme subcomponents.';
 *     default:
 *       return DEFAULT_ERROR_MESSAGE;
 *   }
 * } });
 * ```
 *
 * You can also pass a default value to the context.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 * } = createContext<ThemeContextType>({ displayName: 'Theme', defaultValue: { theme: 'light', setTheme: () => {} } });
 * ```
 *
 * You can also pass a custom error message factory function that returns a string.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 * } = createContext<ThemeContextType>({ displayName: 'Theme', error: (errorType) => {
 *   switch (errorType) {
 *     case 'undefined.context.instance':
 *       return 'The theme context could not be accessed within one of the theme subcomponents.';
 *     default:
 *       return DEFAULT_ERROR_MESSAGE;
 *   }
 * } });
 * ```
 *
 * You can also pass a default value to the context.
 * See an example below:
 *
 * ```tsx
 * const {
 *   // ...
 * } = createContext<ThemeContextType>({
 *   displayName: 'Theme',
 *   defaultValue: { theme: 'light', setTheme: () => {} },
 * });
 * ```
 */
export function createContext<T extends object>({
  displayName,
  error = () => DEFAULT_ERROR_MESSAGE,
  defaultValue = null,
}: CreateContextOptions<T>): CreateContextReturnType<T> {
  invariant(
    !!displayName,
    `The createContext<T>() function expects a displayName string attribute.
This value is used to name the context instance and its provider, making it more identifiable in React DevTools.
Ensure to pass a valid string value for the displayName attribute, e.g. createContext({ displayName: 'MyContext' }).`
  );

  invariant(
    !displayName.endsWith('Context'),
    `The displayName string attribute must NOT end with the suffix "StaleEditor".
This will produce a context instance with the name "StaleEditorContext".
Ensure to pass a valid string value for the displayName attribute, e.g. createContext({ displayName: 'StaleEditor' }).`
  );
  const LocalContext = createContext__React<T | null>(defaultValue);
  const contextName = `${displayName}Context`;

  function Provider({children, ...props}: T & {children: ReactNode}): JSX.Element {
    // memoises the value of the context provider as prop-first or as 'value' prop
    // in case of a primitive value and the props have only one key.
    const value = useMemo<T>(() => props as unknown as T, [props]);

    return <LocalContext value={value}>{children}</LocalContext>;
  }
  Provider.displayName = `Provider(${contextName})`;

  function useContext(): T {
    const contextValue = use(LocalContext);
    invariant(
      contextValue !== null && typeof contextValue !== 'undefined',
      error?.('undefined.context.instance'),
      (message) => new ContextInstanceNotFoundError(contextName, message)
    );
    return contextValue as T;
  }
  useContext.displayName = `useContext(${contextName})`;

  return {
    Provider,
    useContext,
    displayName: contextName,
    Context: LocalContext,
  };
}
