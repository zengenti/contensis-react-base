import { getContext } from 'redux-saga/effects';
import type { ReduxSagaAppStore } from '~/redux/store/store';
import { injectRedux } from '~/redux/store/injectors';

export function* reduxInjectorSaga(
  injectorFn: () => Promise<{ key: string; reducer: any; saga: any }>
) {
  if (typeof injectorFn === 'function') {
    const store: ReduxSagaAppStore = yield getContext('store');
    const { key, reducer, saga } = yield injectorFn();
    injectRedux({ key, reducer, saga }, store);
  }
}
