import { Reducer } from 'redux';
import { Effect } from 'redux-saga/effects';
import { reduxStore as DefaultStore, type ReduxSagaAppStore } from '../store';
import { wrapSagasInGenerator } from './util';

type ReducerInjection = { key: string; reducer: Reducer };
type SagaInjection = { key: string; saga: Effect[] };

type InjectReducer = {
  (injection: ReducerInjection, store: ReduxSagaAppStore): void;
  /** @deprecated Add a `store` argument to prevent request bleed in SSR */
  (injection: ReducerInjection): void;
};

type InjectSaga = {
  (injection: SagaInjection, store: ReduxSagaAppStore): void;
  /** @deprecated Add a `store` argument to prevent request bleed in SSR */
  (injection: SagaInjection): void;
};

/**
 * Adds a reducer to `store` under `key`, unless the same reducer is already there.
 */
export const injectReducer: InjectReducer = (
  { key, reducer }: ReducerInjection,
  store: ReduxSagaAppStore = DefaultStore
) => {
  if (
    Reflect.has(store.injectedReducers, key) &&
    store.injectedReducers[key] === reducer
  )
    return;
  store.injectedReducers[key] = reducer;

  store.replaceReducer(store.createReducer(store.injectedReducers));
};

/**
 * Add the `saga` to the `store` under the `key`, unless a saga is already running under that key.
 */
export const injectSaga: InjectSaga = (
  { key, saga }: SagaInjection,
  store: ReduxSagaAppStore = DefaultStore
) => {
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
    const injectEffects: Effect[] = [];
    for (const effect of saga) {
      // Inject this saga effect if it's not already present
      if (!store.initialSagas.has(effect)) injectEffects.push(effect);
    }
    const rootSaga = wrapSagasInGenerator(injectEffects);
    store.injectedSagas[key] = {
      key,
      saga: saga,
      task: store.runSaga(rootSaga),
    };
  }
};
