import * as Headless from '@headlessui/react';
import {createContext} from '@lambda-studio/context';
import {cn, variants} from '@lambda-studio/css';
import {useEffect, useState, type HTMLAttributes, type JSX, type ReactNode} from 'react';
import {Icon} from './icon';

interface ListboxContextType {
  value: string | undefined;
}

const {Provider: ListboxProvider, useContext: useListboxContext} = createContext<ListboxContextType>({
  displayName: 'Listbox',
});

export const listboxVariants = {
  button: variants(cn('relative block w-full py-1.5 pr-8 pl-3'), {
    variants: {
      variant: {
        box: cn(
          'rounded-lg bg-foreground/5 text-left text-sm/6 text-foreground',
          'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-foreground/25'
        ),
        inherit: cn(''),
      },
    },
  }),
  buttonChevron: variants('group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-foreground/60'),
  options: variants(
    cn(
      'w-(--button-width) rounded-xl border border-foreground/5 bg-foreground/5 p-1 [--anchor-gap:--spacing(1)] focus:outline-none',
      'transition duration-100 ease-in data-leave:data-closed:opacity-0'
    )
  ),
  option: variants(
    'group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-foreground/10'
  ),
  optionText: variants('text-sm/6 text-foreground flex justify-between gap-2 w-full'),
  optionIcon: variants('invisible size-4 fill-foreground group-data-selected:visible'),
};

const LISTBOX_BUTTON_PLACEHOLDER = 'Select an option';

export function Listbox<T extends string>({
  value,
  onSelectionChange,
  children,
  defaultValue,
}: Listbox.Props<T>): JSX.Element {
  const [selected, setSelected] = useState<T | undefined>(value ?? defaultValue);

  function handleChange(nextValue: T) {
    setSelected(nextValue);
    onSelectionChange?.({value: nextValue});
  }

  useEffect(() => {
    if (value !== undefined && value !== selected) {
      setSelected(value);
    }
  }, [value]);

  return (
    <ListboxProvider value={selected}>
      <Headless.Listbox value={value} onChange={handleChange}>
        {children}
      </Headless.Listbox>
    </ListboxProvider>
  );
}

export namespace Listbox {
  export interface SelectionEvent<T extends string> {
    /**
     * The selected value.
     */
    value: T;
  }
  export interface Props<T extends string> extends Pick<
    Headless.ListboxProps,
    'by' | 'as' | 'form' | 'horizontal' | 'invalid' | 'multiple' | 'refName' | 'name'
  > {
    /**
     * The selected value for controlled state.
     * If not passed, the listbox will be uncontrolled and the selected value will be managed by the component.
     * This prop requires the `onSelectionChange` prop to be passed.
     */
    value?: T;
    /**
     * The event handler for when the selected value changes.
     * If not passed, the listbox will be uncontrolled and the selected value will be managed by the component.
     * This prop requires the `value` prop to be passed.
     */
    onSelectionChange?: (event: Listbox.SelectionEvent<T>) => void;
    /**
     * The children of the listbox.
     * This is often used to render the list button and options - subcomponents of this component.
     */
    children: ReactNode;
    /**
     * The default value for the listbox.
     * This is used for initial selections when the listbox is uncontrolled.
     * This will become redundant if the `value` prop is passed.
     */
    defaultValue?: T;
  }

  export namespace Button {
    export interface Slots {
      /** The icon to display in the button on the right side of the label. */
      chevronIcon?: Icon.Props;
    }
    export interface Props<T extends string> extends Omit<Headless.ListboxButtonProps, 'children' | 'className'> {
      /**
       * The content of the button.
       * This is the _placeholder_ of the button.
       * If not passed, the placeholder will be displayed.
       * @default LISTBOX_BUTTON_PLACEHOLDER
       */
      children?: typeof LISTBOX_BUTTON_PLACEHOLDER | (string & {}) | JSX.Element;
      /** The class name of the button. */
      className?: string;
      /**
       * Whether to hide the chevron icon.
       * @default false
       */
      hideChevron?: boolean;
      /** The slots for the button. */
      slots?: Listbox.Button.Slots;
      /**
       * The style of the button (default: 'box').
       * If 'inherit', the button will inherit the style of the parent.
       * If 'box', the button will have a box style.
       * @default 'box'
       */
      variant?: 'inherit' | 'box';
      /**
       * The function to compute the label of the button.
       * This is used to compute the label of the button when the value is not passed.
       * @default (value) => value
       */
      computeLabel?: (value: T) => string | JSX.Element;
    }
  }
  export function Button<T extends string>({
    children = LISTBOX_BUTTON_PLACEHOLDER,
    className,
    hideChevron = false,
    variant = 'box',
    computeLabel,
    slots,
    ...props
  }: Listbox.Button.Props<T>): JSX.Element {
    const {value} = useListboxContext();
    const labelWithValue =
      typeof computeLabel === 'function' && typeof value === 'string' ? computeLabel(value as T) : value;
    return (
      <Headless.ListboxButton
        className={cn(listboxVariants.button({variant}), className)}
        data-slot="listbox-button"
        {...props}
      >
        {labelWithValue || children}
        <Icon
          name="chevron-down"
          className={cn(listboxVariants.buttonChevron(), slots?.chevronIcon?.className, hideChevron && 'hidden')}
          aria-hidden="true"
          {...slots?.chevronIcon}
        />
      </Headless.ListboxButton>
    );
  }
  export namespace Options {
    export interface Props extends Omit<Headless.ListboxOptionsProps, 'children' | 'className'> {
      /** The content of the options. This is often used to render the list of options. */
      children: ReactNode;
      /** The class name of the options. */
      className?: string;
    }
  }
  export function Options({children, className, ...props}: Listbox.Options.Props): JSX.Element {
    return (
      <Headless.ListboxOptions
        className={cn(listboxVariants.options(), className)}
        data-slot="listbox-options"
        {...props}
      >
        {children}
      </Headless.ListboxOptions>
    );
  }

  export namespace Option {
    export interface Slots {
      /** The icon to display in the option on the left side of the label. */
      selectionIndicatorIcon?: Icon.Props;
      /** The attributes for the text of the option. */
      text?: Omit<HTMLAttributes<HTMLDivElement>, 'children'>;
    }
    export interface Props extends Omit<Headless.ListboxOptionProps, 'children' | 'className'> {
      /** The content of the option. This is often used to render the label of the option. */
      children: ReactNode;
      /** The class name of the option. */
      className?: string;
      /** The slots for the option. */
      slots?: Listbox.Option.Slots;
      /**
       * Whether to hide the selection indicator icon.
       * @default false
       */
      hideSelectionIndicator?: boolean;
    }
  }

  export function Option({
    children,
    className,
    slots,
    hideSelectionIndicator = false,
    ...props
  }: Listbox.Option.Props): JSX.Element {
    return (
      <Headless.ListboxOption className={cn(listboxVariants.option(), className)} data-slot="listbox-option" {...props}>
        <Icon
          name="check"
          data-slot="listbox-option-selection-indicator-icon"
          className={cn(
            listboxVariants.optionIcon(),
            slots?.selectionIndicatorIcon?.className,
            hideSelectionIndicator && 'hidden'
          )}
          {...slots?.selectionIndicatorIcon}
        />
        <div
          data-slot="listbox-option-text"
          className={cn(listboxVariants.optionText(), slots?.text?.className)}
          {...slots?.text}
        >
          {children}
        </div>
      </Headless.ListboxOption>
    );
  }
}

// export default function Example() {
//   return (
//     <div className="mx-auto h-screen w-52 pt-20">
//       <Headless.Listbox value={selected} onChange={setSelected} __demoMode>
//         <Headless.ListboxButton
//           className={cn(
//             'relative block w-full rounded-lg bg-white/5 py-1.5 pr-8 pl-3 text-left text-sm/6 text-white',
//             'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-white/25'
//           )}
//         >
//           {selected.name}
//           <ChevronDownIcon
//             className="group pointer-events-none absolute top-2.5 right-2.5 size-4 fill-white/60"
//             aria-hidden="true"
//           />
//         </Headless.ListboxButton>
//         <Headless.ListboxOptions
//           anchor="bottom"
//           transition
//           className={clsx(
//             'w-(--button-width) rounded-xl border border-white/5 bg-white/5 p-1 [--anchor-gap:--spacing(1)] focus:outline-none',
//             'transition duration-100 ease-in data-leave:data-closed:opacity-0'
//           )}
//         >
//           {people.map((person) => (
//             <Headless.ListboxOption
//               key={person.name}
//               value={person}
//               className="group flex cursor-default items-center gap-2 rounded-lg px-3 py-1.5 select-none data-focus:bg-white/10"
//             >
//               <CheckIcon className="invisible size-4 fill-white group-data-selected:visible" />
//               <div className="text-sm/6 text-white">{person.name}</div>
//             </Headless.ListboxOption>
//           ))}
//         </Headless.ListboxOptions>
//       </Headless.Listbox>
//     </div>
//   );
// }
