const INVARIANT_ERROR_NAME = 'InvariantError' as const;
/** A readonly symbol used to identify the invariant error instance. */
const INVARIANT_ERROR_SYMBOL = Symbol.for('invariant.error');

export class InvariantError extends Error {
  /** A symbol used to identify the invariant error instance. */
  readonly $__invariantSymbol = INVARIANT_ERROR_SYMBOL;

  constructor(message: string) {
    super(message);
    this.name = INVARIANT_ERROR_NAME;
  }
}

/**
 * A helper function that checks if the error is an instance of the InvariantError class.
 * This function checks if the error is an instance of the InvariantError class, or if the error has a name property
 * that is equal to the `INVARIANT_ERROR_NAME` constant.
 * This function works as a type guard for the InvariantError class as well.
 *
 * ```ts
 * if (isInvariantError(error)) {
 *   // Handle the invariant error
 * }
 * ```
 */
export function isInvariantError(error: unknown): error is InvariantError {
  if (error instanceof InvariantError) return true;

  if (typeof error === 'object' && error !== null) {
    if ('name' in error && error.name === INVARIANT_ERROR_NAME) {
      return true;
    }
    if ('$__invariantSymbol' in error && error.$__invariantSymbol === INVARIANT_ERROR_SYMBOL) {
      return true;
    }
  }

  return false;
}

/** The default message to use for the invariant error. */
export const DEFAULT_MESSAGE = `The invariant() function condition could not be satisfied.
Refer to the stacktrace for more information on where the condition did not meet.`;

/**
 * A helper function that throws an invariant error if the value is falsy.
 * This function throws a new instance of the InvariantError class with the provided message,
 * or the default message in case no message is provided.
 *
 * ```ts
 * invariant(value, 'Value is required')
 * ```
 *
 * By default, as mentioned above, the function throws a new instance of the InvariantError class with the provided message,
 * or the default message in case no message is provided.
 * You can provide a custom function that returns a new instance of the InvariantError class with the provided message.
 *
 * ```ts
 * invariant(value, 'Value is required', (message) => new InvariantError(message))
 * ```
 *
 * The function also works as a type guard for the NonNullable<typeof value> type.
 *
 * ```ts
 * invariant(value, 'Value is required')
 * if (isInvariantError(error)) {
 *   // Handle the invariant error
 * }
 * ```
 *
 * @throws InvariantError
 */
export function invariant(
  value: unknown,
  message = DEFAULT_MESSAGE,
  fn: (message: string) => Error = (message: string) => new InvariantError(message)
): asserts value is NonNullable<typeof value> {
  if (!value) {
    throw fn(message);
  }
}
