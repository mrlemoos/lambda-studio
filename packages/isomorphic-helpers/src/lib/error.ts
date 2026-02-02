/** The (default) message returned when no error message is found. */
export const DEFAULT_ERROR_MESSAGE = 'An unknown error occurred' as const;

/**
 * A helper function to receive an error and return a string message.
 *
 * With an instance of Error, it will return the error.message.
 * See the example below:
 * ```ts
 * const error = new Error('Test error message');
 * const message = getErrorMessage(error);
 * message; // 'Test error message'
 * ```
 *
 * With an object with a string message property, it will return the message property.
 * See the example below:
 * ```ts
 * const error = {message: 'Test error message'};
 * const message = getErrorMessage(error);
 * message; // 'Test error message'
 * ```
 *
 * With an object with a string detail property, it will return the detail property.
 * See the example below:
 * ```ts
 * const error = {detail: 'Test error detail'};
 * const message = getErrorMessage(error);
 * message; // 'Test error detail'
 * ```
 *
 * With an object with a string description property, it will return the description property.
 * See the example below:
 * ```ts
 * const error = {description: 'Test error description'};
 * const message = getErrorMessage(error);
 * message; // 'Test error description'
 * ```
 *
 * With an unknown value, it will default to {@link DEFAULT_ERROR_MESSAGE}.
 * See the example below:
 * ```ts
 * const error = null;
 * const message = getErrorMessage(error);
 * message; // 'An unknown error occurred'
 * ```
 *
 * @see DEFAULT_ERROR_MESSAGE
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  if (typeof error === 'string') {
    return error;
  }
  if (typeof error === 'object' && error !== null) {
    if ('message' in error && typeof error.message === 'string') {
      return error.message;
    }
    if ('detail' in error && typeof error.detail === 'string') {
      return error.detail;
    }
    if ('description' in error && typeof error.description === 'string') {
      return error.description;
    }
  }
  return DEFAULT_ERROR_MESSAGE;
}
