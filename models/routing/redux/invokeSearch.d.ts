import { OnRouteLoadedArgs, RouteLoadedOptions } from "../../models";
import { SearchRouteOptions } from "../../search/models/SearchActions";
/**
 * Invokes the Search saga if:
 * - `searchOptions` is present on `staticRoute` or `contentTypeRoute`
 * - `searchOptions` is provided by the consumer app
 *   - and path starts with one of `onPaths: ['/search']`
 *   - or a `facet` or `listingType` is present in provided `searchOptions`
 *
 * A `config` is required if we want to inject the redux reducer here, sagas are injected automatically
 */
export declare function handleSearchSaga({ location, params, routeSearchOptions, searchOptions, ssr, }: OnRouteLoadedArgs & RouteLoadedOptions & {
    routeSearchOptions: SearchRouteOptions;
}): Generator<import("redux-saga/effects").CallEffect<void> | Promise<typeof import("../../search")> | import("redux-saga/effects").CallEffect<Generator<Promise<{
    key: string;
    reducer: any;
    saga: any;
}> | import("redux-saga/effects").GetContextEffect, void, import("../../../node_modules/redux").Store<import("../../models").AppState, import("../../../node_modules/redux").Action, unknown> & {
    runSaga: (sagas: import("@redux-saga/types").Effect[] | (() => Generator)) => import("redux-saga").Task;
    close: () => void;
    initialSagas: Set<any>;
    injectedReducers: any;
    injectedSagas: any;
    createReducer: (injectedReducers?: any) => import("../../../node_modules/redux").Reducer<import("../../models").AppState>;
} & {
    key: any;
    reducer: any;
    saga: any;
}>>, void, typeof import("../../search")>;
