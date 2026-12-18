'use strict';

var selectors = require('./selectors-BT_exexK.js');
var React = require('react');
var reactRedux = require('react-redux');
var store = require('./store-DL-WeJyM.js');

const hasNavigationTree = state => selectors.getImmutableOrJS(state, ['navigation', 'isReady']);
const selectNavigationRoot = state => selectors.getImmutableOrJS(state, ['navigation', 'root']);
const selectNavigationChildren = state => selectors.getImmutableOrJS(state, ['navigation', 'root', 'children']);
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
}, store$1 = store.reduxStore) => {
  if (Reflect.has(store$1.injectedReducers, key) && store$1.injectedReducers[key] === reducer) return;
  store$1.injectedReducers[key] = reducer;
  store$1.replaceReducer(store$1.createReducer(store$1.injectedReducers));
};

/**
 * Add the `saga` to the `store` under the `key`, unless a saga is already running under that key.
 */
const injectSaga = ({
  key,
  saga
}, store$1 = store.reduxStore) => {
  // Proceed with the injection as usual if it's not a duplicate
  let hasSaga = Reflect.has(store$1.injectedSagas, key);
  if (process.env.NODE_ENV !== 'production') {
    const oldDescriptor = store$1.injectedSagas[key]; // enable hot reloading of daemon and once-till-unmount sagas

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
      if (!store$1.initialSagas.has(effect)) injectEffects.push(effect);
    }
    const rootSaga = store.wrapSagasInGenerator(injectEffects);
    store$1.injectedSagas[key] = {
      key,
      saga: saga,
      task: store$1.runSaga(rootSaga)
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
}, store$1 = store.reduxStore) => {
  // console.info('injectRedux, key: ', key);
  if (reducer) injectReducer({
    key,
    reducer
  }, store$1);
  if (saga) injectSaga({
    key,
    saga
  }, store$1);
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
  const store = reactRedux.useStore();
  const injected = React.useRef(null);
  if (injected.current == null) {
    injectRedux({
      key,
      reducer,
      saga
    }, store);
    injected.current = true;
  }
};

const setVersion = (commitRef, buildNo) => selectors.action(store.SET_VERSION, {
  commitRef,
  buildNo
});
const setVersionStatus = status => selectors.action(store.SET_VERSION_STATUS, {
  status
});

var version = /*#__PURE__*/Object.freeze({
  __proto__: null,
  setVersion: setVersion,
  setVersionStatus: setVersionStatus
});

exports.hasNavigationTree = hasNavigationTree;
exports.injectReducer = injectReducer;
exports.injectRedux = injectRedux;
exports.injectSaga = injectSaga;
exports.navigation = navigation;
exports.setVersion = setVersion;
exports.setVersionStatus = setVersionStatus;
exports.useInjectRedux = useInjectRedux;
exports.version = version;
//# sourceMappingURL=version-DYi2KQBn.js.map
