import { E as getImmutableOrJS, B as action } from './selectors-B0OTKlis.js';
import { useRef } from 'react';
import { useStore } from 'react-redux';
import { r as reduxStore, w as wrapSagasInGenerator, b as SET_VERSION, c as SET_VERSION_STATUS } from './store-DASdm5DA.js';

const hasNavigationTree = state => getImmutableOrJS(state, ['navigation', 'isReady']);
const selectNavigationRoot = state => getImmutableOrJS(state, ['navigation', 'root']);
const selectNavigationChildren = state => getImmutableOrJS(state, ['navigation', 'root', 'children']);
const selectNavigationDepends = () => [];

var navigation = /*#__PURE__*/Object.freeze({
  __proto__: null,
  hasNavigationTree: hasNavigationTree,
  selectNavigationChildren: selectNavigationChildren,
  selectNavigationDepends: selectNavigationDepends,
  selectNavigationRoot: selectNavigationRoot
});

/**
 * Adds a reducer to `store` under `key`, unless the same reducer is already there.
 */
const injectReducer = ({
  key,
  reducer
}, store = reduxStore) => {
  if (Reflect.has(store.injectedReducers, key) && store.injectedReducers[key] === reducer) return;
  store.injectedReducers[key] = reducer;
  store.replaceReducer(store.createReducer(store.injectedReducers));
};

/**
 * Add the `saga` to the `store` under the `key`, unless a saga is already running under that key.
 */
const injectSaga = ({
  key,
  saga
}, store = reduxStore) => {
  // Proceed with the injection as usual if it's not a duplicate
  let hasSaga = Reflect.has(store.injectedSagas, key);
  if (process.env.NODE_ENV !== 'production') {
    const oldDescriptor = store.injectedSagas[key]; // enable hot reloading of daemon and once-till-unmount sagas

    if (hasSaga && oldDescriptor.saga !== saga) {
      oldDescriptor.task.cancel();
      hasSaga = false;
    }
  }
  if (!hasSaga) {
    // Check if the saga has already been added in the initial sagas
    const injectEffects = [];
    for (const effect of saga) {
      // Inject this saga effect if it's not already present
      if (!store.initialSagas.has(effect)) injectEffects.push(effect);
    }
    const rootSaga = wrapSagasInGenerator(injectEffects);
    store.injectedSagas[key] = {
      key,
      saga: saga,
      task: store.runSaga(rootSaga)
    };
  }
};

/**
 * Inject a reducer and/or saga into `store` under `key`.
 *
 * Get the store with `yield getContext('store')` in a saga, or use the
 * `useInjectRedux` hook in a component. The `injectRedux` key on StaticRoutes
 * and ContentTypeMappings passes the store for you.
 */
const injectRedux = ({
  key,
  reducer,
  saga
}, store = reduxStore) => {
  // console.info('injectRedux, key: ', key);
  if (reducer) injectReducer({
    key,
    reducer
  }, store);
  if (saga) injectSaga({
    key,
    saga
  }, store);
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
const useInjectRedux = ({
  key,
  reducer,
  saga
}) => {
  const store = useStore();
  const injected = useRef(null);
  if (injected.current == null) {
    injectRedux({
      key,
      reducer,
      saga
    }, store);
    injected.current = true;
  }
};

const setVersion = (commitRef, buildNo) => action(SET_VERSION, {
  commitRef,
  buildNo
});
const setVersionStatus = status => action(SET_VERSION_STATUS, {
  status
});

var version = /*#__PURE__*/Object.freeze({
  __proto__: null,
  setVersion: setVersion,
  setVersionStatus: setVersionStatus
});

export { injectRedux as a, injectSaga as b, setVersionStatus as c, hasNavigationTree as h, injectReducer as i, navigation as n, setVersion as s, useInjectRedux as u, version as v };
//# sourceMappingURL=version-DGRzhPO9.js.map
