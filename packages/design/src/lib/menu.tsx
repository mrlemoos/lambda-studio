'use client';
import * as Headless from '@headlessui/react';
import {createContext} from '@lambda-studio/context';
import {cn} from '@lambda-studio/css';
import {ButtonHTMLAttributes, type JSX, type ReactNode, type RefAttributes} from 'react';

import {Icon} from './icon';

type __Position = Exclude<NonNullable<Headless.MenuItemsProps['anchor']>, false>;

interface MenuContextType {
  position: __Position;
  transition: boolean;
}

const {Provider: BaseMenuProvider, useContext: useMenuContext} = createContext<MenuContextType>({
  displayName: 'Menu',
});

/**
 * A menu component that defines the structure of the Menu.
 *
 * ```tsx
 * <Menu>
 *   <MenuButton>Options</MenuButton>
 *   <MenuItems>
 *     <MenuItem>
 *       <button>Edit</button>
 *     </MenuItem>
 *     <MenuItem>
 *       <button>Duplicate</button>
 *     </MenuItem>
 *   </MenuItems>
 * </Menu>
 * ```
 */
export function Menu({children, position = 'bottom end', transition = true, ...props}: Menu.Props): JSX.Element {
  return (
    <BaseMenuProvider position={position} transition={transition}>
      <Headless.Menu data-slot="menu" {...props}>
        {children}
      </Headless.Menu>
    </BaseMenuProvider>
  );
}

export namespace Menu {
  export type Position = __Position;
  export interface Props extends Omit<Headless.MenuProps, '__demoMode'> {
    /**
     * Where the structure of the menu is placed in.
     */
    children: ReactNode;
    /**
     * The position of the menu relative to the button (default: 'bottom end').
     * @default 'bottom end'
     */
    position?: Menu.Position;
    /**
     * Whether the menu should have a transition (default: true).
     * @default true
     */
    transition?: boolean;
  }
  export namespace Button {
    export interface Props
      extends
        Omit<Headless.MenuButtonProps, 'children' | 'className'>,
        RefAttributes<HTMLButtonElement>,
        ButtonHTMLAttributes<HTMLButtonElement> {
      /** The content of the button. This is often the label of the button. */
      children: ReactNode;
      /** The class name of the button. */
      className?: string;
    }
  }
  export function Button({children, className, ...props}: Menu.Button.Props): JSX.Element {
    return (
      <Headless.MenuButton
        {...props}
        data-slot="menu-button"
        className={cn(
          'inline-flex items-center gap-2 rounded-md bg-gray-800 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-inner shadow-white/10 focus:not-data-focus:outline-none data-focus:outline data-focus:outline-white data-hover:bg-gray-700 data-open:bg-gray-700',
          className
        )}
      >
        {children}
        <Icon name="chevron-down" className="size-4 fill-white/60" />
      </Headless.MenuButton>
    );
  }
  export namespace Items {
    export interface Props
      extends Omit<Headless.MenuItemsProps, 'children' | 'anchor' | 'transition'>, RefAttributes<HTMLDivElement> {
      /** The content of the items. This is often the list of items to display in the menu. */
      children: ReactNode;
    }
  }
  export function Items({children, className, ...props}: Menu.Items.Props): JSX.Element {
    const {position, transition} = useMenuContext();
    return (
      <Headless.MenuItems
        {...props}
        data-slot="menu-items"
        anchor={position}
        transition={transition}
        className={cn(
          'w-52 origin-top-right rounded-xl border border-white/5 bg-white/5 p-1 text-sm/6 text-white transition duration-100 ease-out [--anchor-gap:--spacing(1)] focus:outline-none data-closed:scale-95 data-closed:opacity-0',
          className
        )}
      >
        {children}
      </Headless.MenuItems>
    );
  }
  export namespace Item {
    export interface Props
      extends
        Omit<Headless.MenuItemProps, 'children' | 'className'>,
        RefAttributes<HTMLButtonElement>,
        ButtonHTMLAttributes<HTMLButtonElement> {
      /** The content of the item. This is often the label of the item. */
      children: ReactNode;
      /** The class name of the item. */
      className?: string;
      /** The icon to display in the item on the left side of the label. */
      icon?: Icon.Name;
      /** The keyboard shortcut to display in the item. */
      shortcut?: `⌘${string}` | `⌥${string}` | `⇧${string}` | `⌃${string}`;
    }
  }
  export function Item({
    children,
    className,
    icon,
    shortcut,
    as,
    refName,
    disabled,
    ref,
    ...props
  }: Menu.Item.Props): JSX.Element {
    return (
      <Headless.MenuItem as={as} refName={refName} disabled={disabled} ref={ref} data-slot="menu-item">
        <button
          className={cn(
            'group flex w-full items-center gap-2 rounded-lg px-3 py-1.5 data-focus:bg-white/10',
            className
          )}
          {...props}
        >
          {icon && <Icon name={icon} className="size-4 fill-white/30" />}
          {children}
          {shortcut && (
            <kbd className="ml-auto hidden font-sans text-xs text-white/50 group-data-focus:inline">{shortcut}</kbd>
          )}
        </button>
      </Headless.MenuItem>
    );
  }
}
