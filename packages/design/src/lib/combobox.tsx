'use client';
import * as Headless from '@headlessui/react';
import {createContext} from '@lambda-studio/context';
import {cn, variants} from '@lambda-studio/css';
import {
  type HTMLAttributes,
  type JSX,
  type ChangeEvent as ReactChangeEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useState,
} from 'react';

import {Icon} from './icon';

interface ComboboxContextType<T extends string> {
  value: T | null | undefined;
  query: string;
  setQuery: (nextQuery: string) => void;
}

const {Provider: ComboboxProvider, useContext: $useComboboxContext} = createContext<ComboboxContextType<string>>({
  displayName: 'Combobox',
});

function useComboboxContext<T extends string>(): ComboboxContextType<T> {
  return $useComboboxContext() as ComboboxContextType<T>;
}

export const comboboxVariants = {
  input: variants(
    cn(
      'relative block w-full py-1.5 pr-8 pl-3 text-sm/6',
      'rounded-lg bg-foreground/5 text-left text-foreground',
      'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-foreground/25'
    )
  ),
  button: variants(
    cn(
      'inline-flex items-center justify-center rounded-md p-1 text-foreground/60',
      'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-foreground/25'
    )
  ),
  buttonChevron: variants('size-4 fill-foreground/60'),
  options: variants(
    cn(
      'w-(--input-width) rounded-xl border border-foreground/5 bg-foreground/5 p-1 [--anchor-gap:--spacing(1)] focus:outline-none',
      'shadow-lg transition duration-100 ease-in data-leave:data-closed:opacity-0'
    )
  ),
  option: variants(
    'group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-foreground/10'
  ),
  optionText: variants('text-sm/6 text-foreground flex justify-between gap-2 w-full'),
  optionIcon: variants('invisible size-4 fill-foreground group-data-selected:visible'),
};

export function Combobox<T extends string>({
  value,
  defaultValue,
  onSelectionChange,
  query,
  defaultQuery = '',
  onQueryChange,
  clearQueryOnClose = true,
  children,
  onClose,
  ...props
}: Combobox.Props<T>): JSX.Element {
  const [selected, setSelected] = useState<T | null | undefined>(value ?? defaultValue ?? null);
  const [localQuery, setLocalQuery] = useState<string>(query ?? defaultQuery);

  const handleChange = useCallback(
    (nextValue: T | null) => {
      setSelected(nextValue);
      onSelectionChange?.({value: nextValue});
    },
    [onSelectionChange]
  );

  const setQuery = useCallback(
    (nextQuery: string) => {
      if (query === undefined) {
        setLocalQuery(nextQuery);
      }
      onQueryChange?.({query: nextQuery});
    },
    [query, onQueryChange]
  );

  const handleClose = useCallback(() => {
    if (clearQueryOnClose) {
      setQuery('');
    }
    onClose?.();
  }, [clearQueryOnClose, onClose, setQuery]);

  useEffect(() => {
    if (value !== undefined && value !== selected) {
      setSelected(value);
    }
  }, [value, selected]);

  useEffect(() => {
    if (query !== undefined && query !== localQuery) {
      setLocalQuery(query);
    }
  }, [query, localQuery]);

  return (
    <ComboboxProvider value={selected ?? null} query={localQuery} setQuery={setQuery}>
      <Headless.Combobox value={selected ?? null} onChange={handleChange} onClose={handleClose} {...props}>
        {children}
      </Headless.Combobox>
    </ComboboxProvider>
  );
}

export namespace Combobox {
  type HeadlessRootProps = Omit<
    Headless.ComboboxProps<string | null, false>,
    'children' | 'value' | 'defaultValue' | 'onChange' | 'by' | 'virtual'
  >;
  export interface SelectionEvent<T extends string> {
    /**
     * The selected value.
     */
    value: T | null;
  }
  export interface QueryEvent {
    /**
     * The current query string.
     */
    query: string;
  }
  export interface Props<T extends string> extends HeadlessRootProps {
    /**
     * The selected value for controlled state.
     * If not passed, the combobox will be uncontrolled and the selected value will be managed by the component.
     * This prop requires the `onSelectionChange` prop to be passed.
     */
    value?: T | null;
    /**
     * The event handler for when the selected value changes.
     * If not passed, the combobox will be uncontrolled and the selected value will be managed by the component.
     * This prop requires the `value` prop to be passed.
     * It is highly recommended to wrap this in a useCallback.
     */
    onSelectionChange?: (event: Combobox.SelectionEvent<T>) => void;
    /**
     * The current query value for controlled state.
     * If not passed, the combobox will manage the query internally.
     */
    query?: string;
    /**
     * The default query value for the combobox.
     * This will become redundant if the `query` prop is passed.
     */
    defaultQuery?: string;
    /**
     * The event handler for when the query changes.
     * It is highly recommended to wrap this in a useCallback.
     */
    onQueryChange?: (event: Combobox.QueryEvent) => void;
    /**
     * Whether to clear the query when the combobox closes.
     * @default true
     */
    clearQueryOnClose?: boolean;
    /**
     * The children of the combobox.
     * This is often used to render the input and options - subcomponents of this component.
     */
    children: ReactNode;
    /**
     * The default value for the combobox.
     * This is used for initial selections when the combobox is uncontrolled.
     * This will become redundant if the `value` prop is passed.
     */
    defaultValue?: T | null;
  }
  export namespace Input {
    export interface Props<T extends string> extends Omit<
      Headless.ComboboxInputProps,
      'className' | 'displayValue' | 'onChange' | 'defaultValue'
    > {
      /** The class name of the input. */
      className?: string;
      /** The function used to display the selected value. */
      displayValue?: (item: T | null) => string;
      /** The default value of the input. */
      defaultValue?: T | null;
      /** The function to call when the input value changes. */
      onChange?: (event: ReactChangeEvent<HTMLInputElement>) => void;
    }
  }

  export function Input<T extends string>({
    className,
    displayValue,
    defaultValue,
    onChange,
    ...props
  }: Combobox.Input.Props<T>): JSX.Element {
    const {setQuery} = useComboboxContext<T>();
    const resolvedDisplayValue: (item: T | null) => string = displayValue ?? ((item) => item ?? '');

    function handleChange(event: ReactChangeEvent<HTMLInputElement>): void {
      setQuery(event.target.value);
      onChange?.(event);
    }

    return (
      <Headless.ComboboxInput
        className={cn(comboboxVariants.input(), className)}
        data-slot="combobox-input"
        displayValue={resolvedDisplayValue}
        defaultValue={defaultValue ?? undefined}
        onChange={handleChange}
        {...props}
      />
    );
  }

  export namespace Button {
    export interface Slots {
      /** The icon to display in the button. */
      chevronIcon?: Omit<Icon.Props, 'name' | 'aria-hidden'>;
    }
    export interface Props extends Omit<Headless.ComboboxButtonProps, 'children' | 'className'> {
      /** The content of the button. */
      children?: ReactNode;
      /** The class name of the button. */
      className?: string;
      /**
       * Whether to hide the chevron icon.
       * @default false
       */
      hideChevron?: boolean;
      /** The slots for the button. */
      slots?: Combobox.Button.Slots;
    }
  }

  export function Button({
    children,
    className,
    hideChevron = false,
    slots,
    ...props
  }: Combobox.Button.Props): JSX.Element {
    return (
      <Headless.ComboboxButton
        className={cn(comboboxVariants.button(), className)}
        data-slot="combobox-button"
        {...props}
      >
        {children}
        <Icon
          name="chevron-down"
          className={cn(comboboxVariants.buttonChevron(), slots?.chevronIcon?.className, hideChevron && 'hidden')}
          aria-hidden="true"
          {...slots?.chevronIcon}
        />
      </Headless.ComboboxButton>
    );
  }

  export namespace Options {
    export interface Props extends Omit<Headless.ComboboxOptionsProps, 'children' | 'className'> {
      /** The content of the options. This is often used to render the list of options. */
      children: ReactNode;
      /** The class name of the options. */
      className?: string;
    }
  }

  export function Options({children, className, ...props}: Combobox.Options.Props): JSX.Element {
    return (
      <Headless.ComboboxOptions
        className={cn(comboboxVariants.options(), className)}
        data-slot="combobox-options"
        {...props}
      >
        {children}
      </Headless.ComboboxOptions>
    );
  }

  export namespace Option {
    export interface Slots {
      /** The icon to display in the option on the left side of the label. */
      selectionIndicatorIcon?: Icon.Props;
      /** The attributes for the text of the option. */
      text?: Omit<HTMLAttributes<HTMLDivElement>, 'children'>;
    }
    export interface Props<T extends string> extends Omit<
      Headless.ComboboxOptionProps,
      'children' | 'className' | 'value'
    > {
      /** The option value. */
      value: T;
      /** The content of the option. This is often used to render the label of the option. */
      children: ReactNode;
      /** The class name of the option. */
      className?: string;
      /** The slots for the option. */
      slots?: Combobox.Option.Slots;
      /**
       * Whether to hide the selection indicator icon.
       * @default false
       */
      hideSelectionIndicator?: boolean;
    }
  }

  export function Option<T extends string>({
    children,
    className,
    slots,
    hideSelectionIndicator = false,
    ...props
  }: Combobox.Option.Props<T>): JSX.Element {
    return (
      <Headless.ComboboxOption
        className={cn(comboboxVariants.option(), className)}
        data-slot="combobox-option"
        {...props}
      >
        <Icon
          name="check"
          data-slot="combobox-option-selection-indicator-icon"
          className={cn(
            comboboxVariants.optionIcon(),
            slots?.selectionIndicatorIcon?.className,
            hideSelectionIndicator && 'hidden'
          )}
          {...slots?.selectionIndicatorIcon}
        />
        <div
          data-slot="combobox-option-text"
          className={cn(comboboxVariants.optionText(), slots?.text?.className)}
          {...slots?.text}
        >
          {children}
        </div>
      </Headless.ComboboxOption>
    );
  }
}
