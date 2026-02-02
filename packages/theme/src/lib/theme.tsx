'use client';
import {createContext} from '@lambda-studio/context';
import {useCallback, useEffect, useState, type Dispatch, type JSX, type ReactNode} from 'react';

const LIGHT_THEME = 'light' as const;
const DARK_THEME = 'dark' as const;
const SYSTEM_THEME = 'system' as const;

const LIGHT_MODE_CLASS_NAME = LIGHT_THEME;
const DARK_MODE_CLASS_NAME = DARK_THEME;

/** The default theme to use if no theme is provided. */
export const DEFAULT_THEME = SYSTEM_THEME;

/** The type for the string literal theme values. */
export type Theme = typeof DARK_THEME | typeof LIGHT_THEME | typeof SYSTEM_THEME;

/**
 * The default key to use for storing the user's appearance preference.
 * Refer to the `storageKey` prop for more information.
 */
const DEFAULT_STORAGE_KEY = '$$lambda-studio-theme' as const;

export namespace ThemeProvider {
  export interface Props {
    children: ReactNode;
    /** @default "system" */
    defaultTheme?: Theme;
    /**
     * The key to use for storing the theme in local storage.
     * @default DEFAULT_STORAGE_KEY
     */
    storageKey?: typeof DEFAULT_STORAGE_KEY | (string & {});
  }
}

export interface ThemeContextType {
  theme: Theme;
  setTheme: Dispatch<Theme>;
}

/** The declaration of the context symbol for the theme provider. */
const {Provider: BaseThemeProvider, useContext: useTheme} = createContext<ThemeContextType>({
  displayName: 'ThemeProvider',
});

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = DEFAULT_STORAGE_KEY,
}: ThemeProvider.Props): JSX.Element {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') {
      return defaultTheme;
    }

    const foundTheme = localStorage.getItem(storageKey) as Theme | null;
    return foundTheme ?? defaultTheme;
  });

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const root = window.document.documentElement;

    root.classList.remove(LIGHT_MODE_CLASS_NAME, DARK_MODE_CLASS_NAME);

    if (theme === SYSTEM_THEME) {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? DARK_THEME : LIGHT_THEME;

      root.classList.add(systemTheme);
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  const handleSetTheme = useCallback(
    (nextTheme: Theme) => {
      localStorage.setItem(storageKey, nextTheme);
      setTheme(nextTheme);
    },
    [storageKey]
  );

  return (
    <BaseThemeProvider theme={theme} setTheme={handleSetTheme}>
      {children}
    </BaseThemeProvider>
  );
}

export {useTheme};
