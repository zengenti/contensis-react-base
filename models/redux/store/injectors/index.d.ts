import { Reducer } from "../../../../node_modules/redux";
import { Effect } from 'redux-saga/effects';
import { type ReduxSagaAppStore } from '../store';
type ReduxInjection = {
    key: string;
    reducer?: Reducer;
    saga?: Effect[];
};
type InjectRedux = {
    (injection: ReduxInjection, store: ReduxSagaAppStore): void;
    /** @deprecated Add a `store` argument to prevent request bleed in SSR */
    (injection: ReduxInjection): void;
};
/**
 * Inject a reducer and/or saga into `store` under `key`.
 *
 * Get the store with `yield getContext('store')` in a saga, or use the
 * `useInjectRedux` hook in a component. The `injectRedux` key on StaticRoutes
 * and ContentTypeMappings passes the store for you.
 */
export declare const injectRedux: InjectRedux;
/**
 * React hook: inject a reducer and/or saga into the store of the nearest
 * react-redux `<Provider>`, on the component's first render. It also runs
 * during SSR, and injects into that request's redux store.
 *
 * CHANGED v4.2.0: was previously a simple alias of `injectRedux` and is now a real hook (calling other hooks).
 * - Calls from a component, `useInjectRedux({ key, reducer, saga })`, work as before.
 * - Calls from outside a component (a saga, a thunk, module code) now throw "Invalid hook call" error.
 *
 * **Use `injectRedux` with a store argument outside of a component render**
 */
export declare const useInjectRedux: ({ key, reducer, saga }: ReduxInjection) => void;
export {};
