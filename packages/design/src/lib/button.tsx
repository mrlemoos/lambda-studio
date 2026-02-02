import * as Headless from '@headlessui/react';
import {cn} from '@lambda-studio/css';
import type {ButtonHTMLAttributes, JSX, RefAttributes} from 'react';
import {Slot, type Slottable} from './slot';
import {Spinner} from './spinner';

export namespace Button {
  export interface Props
    extends ButtonHTMLAttributes<HTMLButtonElement>, RefAttributes<HTMLButtonElement>, Slottable.Element {
    /**
     * A boolean indicating whether the button is loading (default: false).
     * If true, the button will show a spinner icon on the left side of the button label.
     * Events are interrupted as long as the button is loading.
     * @default false
     */
    loading?: boolean;
    /**
     * The text to display while the button is loading.
     * @default 'Loading...'
     */
    loadingText?: 'Loading...' | 'Saving...' | 'Submitting...' | 'Sending...' | (string & {});
  }
}

const DEFAULT_LOADING_TEXT = 'Loading...';

/**
 * A button component that renders a native button underneath with a custom visual style.
 *
 * ```tsx
 * <Button>Click me</Button>
 * ```
 *
 * See the Headless UI [Button](https://headlessui.com/react/button) documentation for more details.
 */
export function Button({
  children,
  className,
  loading = false,
  loadingText = DEFAULT_LOADING_TEXT,
  asChild = false,
  ...props
}: Button.Props): JSX.Element {
  return (
    <Headless.Button
      data-slot="button"
      as={asChild ? Slot : 'button'}
      className={cn(
        'inline-flex origin-bottom-right items-center gap-2 rounded-md bg-gray-700 px-3 py-1.5 text-sm/6 font-medium tracking-wide text-white shadow-inner shadow-white/10 transition-colors hover:bg-gray-600 focus:outline-foreground focus:not-data-focus:outline-none data-focus:outline data-open:bg-gray-700',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300 disabled:shadow-none',
        loading && 'pointer-events-none cursor-not-allowed',
        className
      )}
      {...props}
    >
      {loading && <Spinner className="size-4" />}
      {loading ? loadingText : children}
    </Headless.Button>
  );
}

export default Button;
