import {
  renderHook as $renderHook,
  fireEvent,
  render,
  RenderHookOptions,
  RenderHookResult,
  type RenderOptions,
  type RenderResult,
  screen,
} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import 'jsdom';
import type {JSX} from 'react';

export namespace renderHookSandbox {
  export interface Options<Props> extends Omit<RenderHookOptions<Props>, 'legacyRoot' | 'reactStrictMode'> {}
  export interface Result<Output, Props> extends RenderHookResult<Output, Props> {}
}
/**
 * The testing sandbox for rendering a React hook as a descendant of the ThemeProvider.
 * ```tsx
 * const {result} = renderHookSandbox(() => use(UserContext));
 * expect(result.current.user).toBeDefined();
 * ```
 *
 * As the return value, this function returns the result of the renderHook function.
 */
export function renderHookSandbox<Input, Output>(
  renderHook: (props: Input) => Output,
  options?: renderHookSandbox.Options<Input>
): renderHookSandbox.Result<Output, Input> {
  return $renderHook(renderHook, {...options, reactStrictMode: true});
}

export namespace renderSandbox {
  export interface Options extends Omit<RenderOptions, 'legacyRoot' | 'reactStrictMode'> {}
  export interface Result extends RenderResult {
    /** The user event instance for the sandbox. */
    user: typeof userEvent;
    /** The screen instance for the sandbox. */
    screen: typeof screen;
    /** The fireEvent instance for the sandbox. */
    fireEvent: typeof fireEvent;
  }
}
/**
 * The testing sandbox for rendering a React component as a descendant of the ThemeProvider.
 *
 * ```tsx
 * const {user} = renderSandbox(<MyComponent />);
 * await user.click(screen.getByText('Click me'));
 * ```
 *
 * As the return value, this function exposes the user event, screen API and fireEvent API for the sandbox.
 */
export function renderSandbox(jsx: JSX.Element, options: renderSandbox.Options): renderSandbox.Result {
  const result = render(jsx, {...options, reactStrictMode: true});
  return {...result, user: userEvent, screen, fireEvent};
}
