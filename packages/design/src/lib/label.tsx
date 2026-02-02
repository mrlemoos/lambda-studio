import {cn} from '@lambda-studio/css';
import type {JSX, LabelHTMLAttributes, RefAttributes} from 'react';

export namespace Label {
  export interface Props extends LabelHTMLAttributes<HTMLLabelElement>, RefAttributes<HTMLLabelElement> {
    /** Whether the label is for a required field. */
    required?: boolean;
  }
}

/**
 * A label component for form inputs.
 *
 * ```tsx
 * <Label htmlFor="title" required>Title</Label>
 * ```
 */
export function Label({children, className, required, ...props}: Label.Props): JSX.Element {
  return (
    <label className={cn('mb-1 block text-sm font-medium text-foreground', className)} {...props}>
      {children}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
  );
}
