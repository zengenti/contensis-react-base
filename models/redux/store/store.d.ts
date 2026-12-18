import { History, MemoryHistory } from 'history';
import { Action, Store, Reducer } from "../../../node_modules/redux";
import { Task } from 'redux-saga';
import { Effect } from 'redux-saga/effects';
import { AppState, StateType } from "../../models";
type ReduxAppStore = Store<AppState, Action>;
type PatchedRunSaga = (sagas: Effect[] | (() => Generator)) => Task;
export type ReduxSagaAppStore = ReduxAppStore & {
    runSaga: PatchedRunSaga;
    close: () => void;
    initialSagas: Set<any>;
    injectedReducers: any;
    injectedSagas: any;
    createReducer: (injectedReducers?: any) => Reducer<AppState>;
};
/** A no-op reducer to serve for server-rendered reducers
 * that are re-injected client-side */
export declare const stubReducer: (state?: null) => null;
/**
 * @deprecated The last created store. In a browser there is only ever one store.
 * In SSR, every request creates a store on the server and sets this same global reference,
 * so during SSR it can belong to another request.
 *
 * Use the store that is scoped only to the current request we are running in:
 * `yield getContext('store')` in a saga, or `useStore()` in a component.
 *
 * Exported publicly as `store` from `@zengenti/contensis-react-base/redux` and is NOT safe for SSR usage.
 */
export declare let reduxStore: ReduxSagaAppStore;
declare const _default: (featureReducers: any, initialState: AppState, history: History | MemoryHistory, stateType: StateType) => Promise<ReduxSagaAppStore>;
export default _default;
