export declare function reduxInjectorSaga(injectorFn: () => Promise<{
    key: string;
    reducer: any;
    saga: any;
}>): Generator<Promise<{
    key: string;
    reducer: any;
    saga: any;
}> | import("redux-saga/effects").GetContextEffect, void, import("../../../node_modules/redux").Store<import("../..").AppState, import("../../../node_modules/redux").Action, unknown> & {
    runSaga: (sagas: import("@redux-saga/types").Effect[] | (() => Generator)) => import("redux-saga").Task;
    close: () => void;
    initialSagas: Set<any>;
    injectedReducers: any;
    injectedSagas: any;
    createReducer: (injectedReducers?: any) => import("../../../node_modules/redux").Reducer<import("../..").AppState>;
} & {
    key: any;
    reducer: any;
    saga: any;
}>;
