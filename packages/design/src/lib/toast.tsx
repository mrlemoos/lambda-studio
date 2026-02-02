'use client';
import {cn} from '@lambda-studio/css';
import {merge} from '@lambda-studio/isomorphic-helpers';
import {Fragment, type JSX, type ReactElement, type ReactNode} from 'react';
import * as Sonner from 'sonner';

import {Icon} from './icon';
import {Spinner} from './spinner';

const TOAST_GAP_PIXELS = 12;
const MAX_VISIBLE_TOASTS = 3;

const DEFAULT_TOAST_OPTIONS: NonNullable<Sonner.ToasterProps['toastOptions']> = {
  className: 'rounded-lg px-2 py-1.5 text-sm/6',
};

/** The default options for the toast component. */
const DEFAULT_OPTIONS: Sonner.ToasterProps = {
  position: 'bottom-center',
  duration: 3000,
  icons: {
    close: <Icon name="x-mark" />,
    success: <Icon name="check" />,
    error: <Icon name="x-circle" />,
    warning: <Icon name="exclamation-triangle" />,
    info: <Icon name="information-circle" />,
    loading: <Spinner className="size-4" />,
  },
  className: cn('rounded-lg px-2 py-1.5 text-sm/6'),
  richColors: true,
  toastOptions: DEFAULT_TOAST_OPTIONS,
  gap: TOAST_GAP_PIXELS,
  visibleToasts: MAX_VISIBLE_TOASTS,
};

/**
 * A function to display a toast notification with a title and options.
 *
 * ```ts
 * toast.success('Hello, world!', {
 *   position: 'top-right',
 *   duration: 5000,
 *   richColors: true,
 * });
 * ```
 */
export namespace toast {
  export type Options = Sonner.ExternalToast
  export function success(title: ReactNode | (() => ReactNode), options: Options = {}) {
    return Sonner.toast.success(title, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function error(title: ReactNode | (() => ReactNode), options: Options = {}) {
    return Sonner.toast.error(title, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function warning(title: ReactNode | (() => ReactNode), options: Options = {}) {
    return Sonner.toast.warning(title, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function info(title: ReactNode | (() => ReactNode), options: Options = {}) {
    return Sonner.toast.info(title, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function loading(title: ReactNode | (() => ReactNode), options: Options = {}) {
    return Sonner.toast.loading(title, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function custom(jsx: (id: number | string) => ReactElement, options: Options = {}) {
    return Sonner.toast.custom(jsx, merge(DEFAULT_TOAST_OPTIONS, options));
  }
  export function dismiss(id: number | string) {
    return Sonner.toast.dismiss(id);
  }
}

export namespace ToastProvider {
  export interface Props {
    children: ReactNode;
  }
}

/**
 * A component to provide the toast context to the app.
 *
 * ```ts
 * <ToastProvider>
 *   ...
 * </ToastProvider>
 * ```
 */
export function ToastProvider({children}: ToastProvider.Props): JSX.Element {
  return (
    <Fragment>
      {children}
      <Sonner.Toaster {...DEFAULT_OPTIONS} />
    </Fragment>
  );
}
