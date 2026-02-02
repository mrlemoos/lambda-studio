import {useEffect} from 'react';
import {isShortcutKey} from './constants';

/**
 * A hook that captures keyboard events and prevents default behavior for shortcut keys.
 * For instance, this is intended to prevent the ⌘+1, ⌘+2, etc. from triggering the default behaviour
 * of the browser, e.g., switching tabs on Safari.
 *
 * ```tsx
 * useKeyboardCaptureEffect();
 * ```
 */
export function useKeyboardCaptureEffect() {
  useEffect(() => {
    function handlePreventDefault(event: KeyboardEvent) {
      if (event.metaKey && isShortcutKey(event.key)) {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    document.addEventListener('keydown', handlePreventDefault);

    return () => {
      document.removeEventListener('keydown', handlePreventDefault);
    };
  }, []);
}
