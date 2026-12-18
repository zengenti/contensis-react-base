import { Reducer } from "../../../../node_modules/redux";
import { Effect } from 'redux-saga/effects';
import { type ReduxSagaAppStore } from '../store';
type ReducerInjection = {
    key: string;
    reducer: Reducer;
};
type SagaInjection = {
    key: string;
    saga: Effect[];
};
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
export declare const injectReducer: InjectReducer;
/**
 * Add the `saga` to the `store` under the `key`, unless a saga is already running under that key.
 */
export declare const injectSaga: InjectSaga;
export {};
