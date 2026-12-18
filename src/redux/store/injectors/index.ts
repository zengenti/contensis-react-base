import { useRef } from 'react';
import { useStore } from 'react-redux';
import { Reducer } from 'redux';
import { Effect } from 'redux-saga/effects';
import { reduxStore as DefaultStore, type ReduxSagaAppStore } from '../store';
import { injectReducer, injectSaga } from './inject';

type ReduxInjection = { key: string; reducer?: Reducer; saga?: Effect[] };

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
export const injectRedux: InjectRedux = (
  { key, reducer, saga }: ReduxInjection,
  store: ReduxSagaAppStore = DefaultStore
) => {
  // console.info('injectRedux, key: ', key);
  if (reducer) injectReducer({ key, reducer }, store);
  if (saga) injectSaga({ key, saga }, store);
};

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
export const useInjectRedux = ({ key, reducer, saga }: ReduxInjection) => {
  const store = useStore() as ReduxSagaAppStore;
  const injected = useRef<true | null>(null);
  if (injected.current == null) {
    injectRedux({ key, reducer, saga }, store);
    injected.current = true;
  }
};
