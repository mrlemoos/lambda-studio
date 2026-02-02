'use client';
import * as Headless from '@headlessui/react';
import {createContext} from '@lambda-studio/context';
import {cn} from '@lambda-studio/css';
import {
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type Dispatch,
  type HTMLAttributes,
  type JSX,
  type ChangeEvent as ReactChangeEvent,
} from 'react';

import {Label as BaseLabel} from './label';

interface FieldContextType {
  fieldName: string;
  required: boolean;
  onChangeText?: Dispatch<string>;
  value?: string;
  error?: string;
}

const {Provider: FieldProvider, useContext: useFieldContext} = createContext<FieldContextType>({displayName: 'Field'});
export {useFieldContext};

export function Field({
  name,
  as = 'div',
  required = false,
  error,
  onChangeText,
  value,
  ...props
}: Field.Props): JSX.Element {
  return (
    <FieldProvider fieldName={name} required={required} onChangeText={onChangeText} value={value} error={error}>
      <Headless.Field as={as} {...props} />
    </FieldProvider>
  );
}

/**
 * A field component for form fields.
 * This component is used to wrap form inputs and provide a consistent interface for form validation.
 *
 * ```tsx
 * <Field name="username">
 *   <Field.Label>Username</Field.Label>
 *   <Field.Description>Enter your username</Field.Description>
 *   <Field.Control>
 *     <Input />
 *   </Field.Control>
 *   <Field.Feedback />
 * </Field>
 * ```
 *
 * ## Anatomy
 *
 * ```mermaid
 * -> Field
 *   -> Field.Label
 *   -> Field.Description
 *   -> Field.Control
 *     -> Input / Textarea / Select / etc.
 *   -> Field.Feedback
 * ```
 */
export namespace Field {
  export interface Props extends Omit<Headless.FieldProps, 'as'> {
    /** The name of the field. */
    name: string;
    /**
     * The element to render as (default: 'div').
     * @default 'div'
     */
    as?: keyof JSX.IntrinsicElements;
    /**
     * A boolean indicating whether the field is required (default: false).
     * @default false
     */
    required?: boolean;
    /** The error message to display. */
    error?: string;
    /**
     * The function to call when the text changes.
     * This must be defined if the `value` prop is passed.
     */
    onChangeText?: Dispatch<string>;
    /**
     * The value of the field.
     * This must be defined if the `onChangeText` prop is passed.
     */
    value?: string;
  }
  export namespace Label {
    export type Props = Omit<BaseLabel.Props, 'required'>
  }
  export function Label({children, className, ...props}: Field.Label.Props): JSX.Element {
    const {required} = useFieldContext();
    return (
      <BaseLabel required={required} {...props}>
        {children}
      </BaseLabel>
    );
  }
  export namespace Description {
    export type Props = Headless.DescriptionProps
  }
  export function Description({children, className, ...props}: Field.Description.Props): JSX.Element {
    return (
      <Headless.Description className={cn('text-sm/6 text-foreground/50', className)} {...props}>
        {children}
      </Headless.Description>
    );
  }
  export namespace Control {
    export namespace RenderFunction {
      export interface Props<E extends keyof JSX.IntrinsicElements> {
        id: string;
        'aria-invalid': string | undefined;
        'aria-describedby': string | undefined;
        value: string | undefined;
        onChange?: (event: ReactChangeEvent<E>) => void;
      }
    }
    export interface Props<E extends keyof JSX.IntrinsicElements> {
      children: JSX.Element | ((props: Field.Control.RenderFunction.Props<E>) => JSX.Element);
    }
  }

  export function Control<E extends keyof JSX.IntrinsicElements>({
    children,
    ...props
  }: Field.Control.Props<E>): JSX.Element | null {
    const {fieldName, error, onChangeText, value} = useFieldContext();
    const handleChange = useCallback(
      (event: ReactChangeEvent<E>) =>
        onChangeText?.(event.target && 'value' in event.target ? (event.target.value as string) : ''),
      [onChangeText]
    );
    const childrenFn = useRef<(props: Field.Control.RenderFunction.Props<E>) => JSX.Element | null>(null);
    const renderedChild = useMemo(() => {
      const forwardedProps: Field.Control.RenderFunction.Props<E> = {
        id: fieldName,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': error ? computeFeedbackId(fieldName) : computeDescriptionId(fieldName),
        value,
        onChange: handleChange,
        ...props,
      };
      if (typeof childrenFn.current === 'function') {
        return childrenFn.current(forwardedProps);
      }
      return isValidElement(children) ? cloneElement(children, forwardedProps) : null;
    }, [childrenFn, error, fieldName, props, value, handleChange]);

    useEffect(() => {
      if (typeof children === 'function' && childrenFn.current !== children) {
        childrenFn.current = children;
      }
    }, [children]);

    return renderedChild;
  }
  export namespace Feedback {
    export type Props = HTMLAttributes<HTMLSpanElement>
  }
  export function Feedback({children, className, ...props}: Field.Feedback.Props): JSX.Element {
    const {error, fieldName} = useFieldContext();
    const child = children ?? error;
    return (
      <span
        id={computeFeedbackId(fieldName)}
        aria-live="polite"
        aria-atomic="true"
        className={cn('text-sm text-error', !child && 'invisible', className)}
        {...props}
      >
        {child}
      </span>
    );
  }
}

/** A [local] helper function to compute the feedback id for a field. */
function computeFeedbackId(fieldName: string): string {
  return `${fieldName}-feedback`;
}

function computeDescriptionId(fieldName: string): string {
  return `${fieldName}-description`;
}
