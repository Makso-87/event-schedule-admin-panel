import 'react';

// Mantine 8 uses this React 19 type name in its declarations while supporting React 18.
// Keep React 18's synthetic event shape and the native toggle event fields.
declare module 'react' {
    type ToggleEventHandler<T = Element> = EventHandler<
        SyntheticEvent<T, globalThis.ToggleEvent> & Pick<globalThis.ToggleEvent, 'oldState' | 'newState'>
    >;
}
