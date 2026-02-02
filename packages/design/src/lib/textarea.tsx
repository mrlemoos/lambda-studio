import {cn} from '@lambda-studio/css';
import type {JSX, RefAttributes, TextareaHTMLAttributes} from 'react';

export namespace Textarea {
  export interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement>, RefAttributes<HTMLTextAreaElement> {}
}

export function Textarea({children, className, ...props}: Textarea.Props): JSX.Element {
  return (
    <textarea
      className={cn(
        'mt-3 block w-full resize-none rounded-lg border-none bg-white/5 px-3 py-1.5 text-sm/6 text-white',
        'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25',
        className
      )}
      {...props}
    >
      {children}
    </textarea>
  );
}
