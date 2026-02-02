import * as Headless from '@headlessui/react';
import {cn} from '@lambda-studio/css';
import type {JSX} from 'react';

export namespace Input {
  export type Props = Headless.InputProps
}

export function Input({className, ...props}: Input.Props): JSX.Element {
  return (
    <Headless.Input
      {...props}
      className={cn(
        'mt-3 block w-full rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
        'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25',
        className
      )}
    />
  );
}
