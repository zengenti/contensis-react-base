'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var ContensisDeliveryApi = require('./ContensisDeliveryApi-B4fNAtan.js');
var contensisDeliveryApi = require('contensis-delivery-api');
var React = require('react');
var reactRedux = require('react-redux');
var slice = require('./slice-5xJMH24n.js');
var mapJson = require('jsonpath-mapper');
var sagas = require('./sagas-wEWdR8Yz.js');
require('reselect');
require('immer');
require('deep-equal');
require('deepmerge');
require('query-string');
var contensisCoreApi = require('contensis-core-api');
var urls = require('./urls-DGZlAs0y.js');
require('isomorphic-fetch');
var express = require('express');
var http = require('http');
var to = require('await-to-js');
var selectors$1 = require('./selectors-D8KXI7Ll.js');
var CookieHelper_class = require('./CookieHelper.class-Det3qfdU.js');
var ChangePassword_container = require('./ChangePassword.container-Co7aITiv.js');
var selectors = require('./selectors-BT_exexK.js');
var CookieConstants = require('./CookieConstants-CN1e2I1R.js');
var httpProxy = require('http-proxy');
var fs = require('fs');
var path = require('path');
var appRootPath = require('app-root-path');
var server$1 = require('react-dom/server');
var reactRouterDom = require('react-router-dom');
var reactHelmet = require('react-helmet');
var styled = require('styled-components');
var serialize = require('serialize-javascript');
var lodash = require('lodash');
var lodashClean = require('lodash-clean');
var cookiesMiddleware = require('universal-cookie-express');
var App = require('./App-B2RirsPI.js');
var store = require('./store-BOyffVFp.js');
var version = require('./version-C74W3lwG.js');
var RouteLoader = require('./RouteLoader-qNGpgDW1.js');
var stream = require('stream');
var server$2 = require('@loadable/server');
var chalk = require('chalk');
var minifyCssString = require('minify-css-string');
var reactCookie = require('react-cookie');
var reactHelmetAsync = require('react-helmet-async');
var server$3 = require('react-router-dom/server');
var SSRContext = require('./SSRContext-B9p7ffVn.js');
require('./VersionInfo-DCncFAuc.js');
require('@reduxjs/toolkit');
require('loglevel');
require('@redux-saga/core/effects');
require('./version-CJynOae6.js');
require('./util-De2w-kF0.js');
require('./selectors-DAQR0uZa.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('enterprise-fetch');
require('./ToJs-BsWqWjdm.js');
require('history');
require('redux-saga');
require('redux');
require('redux-thunk');
require('redux-injectors-19');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

var React__default = /*#__PURE__*/_interopDefault(React);
var mapJson__default = /*#__PURE__*/_interopDefault(mapJson);
var express__default = /*#__PURE__*/_interopDefault(express);
var http__default = /*#__PURE__*/_interopDefault(http);
var to__default = /*#__PURE__*/_interopDefault(to);
var httpProxy__default = /*#__PURE__*/_interopDefault(httpProxy);
var fs__default = /*#__PURE__*/_interopDefault(fs);
var path__default = /*#__PURE__*/_interopDefault(path);
var appRootPath__default = /*#__PURE__*/_interopDefault(appRootPath);
var serialize__default = /*#__PURE__*/_interopDefault(serialize);
var cookiesMiddleware__default = /*#__PURE__*/_interopDefault(cookiesMiddleware);
var chalk__default = /*#__PURE__*/_interopDefault(chalk);
var minifyCssString__default = /*#__PURE__*/_interopDefault(minifyCssString);

/**
 * Util class holds our search results helper boilerplate methods
 */
class Util {
  static GetIds(entries, fieldId) {
    if (fieldId) {
      return entries === null || entries === void 0 ? void 0 : entries.map(e => {
        var _e$fieldId, _e$fieldId2;
        return Array.isArray(e === null || e === void 0 ? void 0 : e[fieldId]) ? e === null || e === void 0 || (_e$fieldId = e[fieldId]) === null || _e$fieldId === void 0 ? void 0 : _e$fieldId.map(f => {
          var _f$sys;
          return f === null || f === void 0 || (_f$sys = f.sys) === null || _f$sys === void 0 ? void 0 : _f$sys.id;
        }) : (e === null || e === void 0 || (_e$fieldId2 = e[fieldId]) === null || _e$fieldId2 === void 0 || (_e$fieldId2 = _e$fieldId2.sys) === null || _e$fieldId2 === void 0 ? void 0 : _e$fieldId2.id) || '';
      }).flat();
    }
    return entries === null || entries === void 0 ? void 0 : entries.map(e => {
      var _e$sys;
      return (e === null || e === void 0 || (_e$sys = e.sys) === null || _e$sys === void 0 ? void 0 : _e$sys.id) || '';
    });
  }
  static GetItems(result) {
    return this.GetResults(result) ? result.items : [];
  }
  static GetResults(result) {
    if (result !== null && result !== void 0 && result.items) {
      return result;
    } else {
      return null;
    }
  }
}
const mergeResults = (results, parentResults, replaceContentTypeIds, linkFieldId) => results.map(r => {
  if (replaceContentTypeIds.some(c => c === r.sys.contentTypeId)) {
    const resolvedParent = parentResults === null || parentResults === void 0 ? void 0 : parentResults.find(e => {
      var _e$linkFieldId;
      return (_e$linkFieldId = e[linkFieldId]) === null || _e$linkFieldId === void 0 ? void 0 : _e$linkFieldId.some(l => {
        var _l$sys;
        return ((_l$sys = l.sys) === null || _l$sys === void 0 ? void 0 : _l$sys.id) === r.sys.id;
      });
    });
    if (resolvedParent) return {
      ...resolvedParent,
      ...r,
      entryTitle: resolvedParent.entryTitle,
      entryDescription: resolvedParent.entryDescription,
      sys: resolvedParent.sys,
      originalSys: r.sys
    };else return r;
  }
  return r;
}).filter(r => r);

/**
 * Builds our complete Delivery API Query object from a set of provided arguments
 * @param queryParams
 * @returns Delivery API Query
 */
const searchQuery = ({
  assetTypes,
  contentTypeIds,
  customWhere,
  fields,
  filters,
  idFilters = [],
  sharedFilters = [],
  pageSize,
  pageIndex = 0,
  orderBy,
  searchTerm,
  versionStatus = 'published',
  webpageTemplates,
  weightedSearchFields
}) => {
  const expressions$1 = [...sagas.defaultExpressions(versionStatus), ...sagas.contentTypeIdExpression(contentTypeIds, webpageTemplates, assetTypes), ...sagas.customWhereExpressions(customWhere), ...sagas.filterExpressions(filters), ...sagas.filterExpressions(idFilters), ...((sharedFilters === null || sharedFilters === void 0 ? void 0 : sharedFilters.length) > 0 ? [contensisCoreApi.Op.or(...sagas.filterExpressions(sharedFilters, true))] : []), ...sagas.termExpressions(searchTerm || '', weightedSearchFields || [])];
  const query = new contensisCoreApi.Query(...expressions$1);
  query.orderBy = sagas.orderByExpression(orderBy || []);
  if (fields && fields.length > 0) {
    query.fields = fields;
  }

  // (query as any).includeArchived = true;
  // (query as any).includeDeleted = true;
  query.pageIndex = pageIndex;
  query.pageSize = pageSize;
  return query;
};
const appendSearchQueryFilters = (query, idFilters) => {
  query.where.addRange(sagas.filterExpressions(idFilters));
};
const finalQuery = ({
  assetTypes,
  contentTypeIds,
  fields,
  filters,
  idFilters,
  sharedFilters,
  pageSize,
  pageIndex,
  orderBy,
  searchTerm,
  versionStatus = 'published',
  webpageTemplates,
  weightedSearchFields
}, children) => {
  const expressions$1 = [...sagas.defaultExpressions(versionStatus), contensisCoreApi.Op.or(contensisCoreApi.Op.and(...sagas.contentTypeIdExpression(contentTypeIds, webpageTemplates, assetTypes), ...sagas.filterExpressions(filters), ...sagas.filterExpressions(idFilters || []), ...(sharedFilters !== null && sharedFilters !== void 0 && sharedFilters.length ? [contensisCoreApi.Op.or(...sagas.filterExpressions(sharedFilters || [])
  // Op.and(
  //   ...sharedFilters.map(sf =>
  //     Op.not(exp.fieldExpression(sf.key, true, 'exists')[0])
  //   ),
  //   ...exp.filterExpressions(idFilters)
  // )
  )] : [])), ...children.map(child => contensisCoreApi.Op.and(...sagas.contentTypeIdExpression(child.contentTypeIds, child.webpageTemplates, child.assetTypes), ...sagas.filterExpressions(child.sharedFilters || []), ...sagas.filterExpressions(child.idFilters || [])))), ...sagas.termExpressions(searchTerm || '', weightedSearchFields || [])];
  const query = new contensisCoreApi.Query(...expressions$1);
  query.orderBy = sagas.orderByExpression(orderBy || []);
  if (fields && fields.length > 0) {
    query.fields = fields;
  }

  // (query as any).includeArchived = true;
  // (query as any).includeDeleted = true;
  query.pageIndex = pageIndex || 0;
  query.pageSize = pageSize;
  return query;
};

/**
 * Create a filter expression from a provided filters configuration object
 * and populate them based on the presence of that key in params, filter
 * out any filter keys that do not have a value set in params
 * @param f filters configuration from any level
 * @param params request.query object from Express middleware
 * @returns FilterExpression[] we can use to use with searchQuery function
 */
const makeFilterExpressions = (f, params) => {
  const expressions = [];
  for (const [paramKey, filterConfig] of Object.entries(f)) {
    var _params$paramKey;
    const filterValues = (_params$paramKey = params[paramKey]) === null || _params$paramKey === void 0 ? void 0 : _params$paramKey.split(',');
    if (typeof filterValues !== 'undefined') expressions.push({
      key: typeof filterConfig === 'object' ? filterConfig.fieldId : filterConfig,
      values: filterValues,
      fieldOperator: typeof filterConfig === 'object' && filterConfig.fieldOperator ? filterConfig.fieldOperator : 'equalTo',
      logicOperator: typeof filterConfig === 'object' && filterConfig.logicOperator ? filterConfig.logicOperator : 'or'
    });
  }
  return expressions;
};
const makeDerivedIdsFilterExpression = (prevFieldId, entries, ownIds = false, alwaysApplyFilter = false) => {
  const previouslyDerivedIdsFilter = [];
  const prevResultIds = Util.GetIds(entries);
  if (prevFieldId && (prevResultIds === null || prevResultIds === void 0 ? void 0 : prevResultIds.length) > 0) previouslyDerivedIdsFilter.push({
    key: ownIds ? 'sys.id' : `${prevFieldId}.sys.id`,
    values: prevResultIds,
    fieldOperator: 'in',
    logicOperator: 'or'
  });else if (alwaysApplyFilter) previouslyDerivedIdsFilter.push({
    key: 'intended-dud',
    values: ['1'],
    fieldOperator: 'in',
    logicOperator: 'or'
  });
  return previouslyDerivedIdsFilter;
};
const resolveParentEntries = async (parentContentTypeIds, replaceContentTypeIds, parentFieldId, results, params, debug) => {
  // Build variables from query config to use in our Delivery API Query
  const previousIdsFilter = makeDerivedIdsFilterExpression(parentFieldId, results);
  const query = searchQuery({
    contentTypeIds: parentContentTypeIds,
    idFilters: previousIdsFilter
  });
  query.fields = params.fields ? [...JSON.parse(params.fields), parentFieldId] : [];
  if (debug) console.log(`\nResolve parent entries query: \n${JSON.stringify(query.toJSON()).substring(0, 1000)}`);
  const parentResults = await ContensisDeliveryApi.cachedSearch.searchUsingPost(query, Number(params.linkDepth || 0), params.projectId);
  return mergeResults(results, Util.GetItems(parentResults), replaceContentTypeIds, parentFieldId);
};

/* eslint-disable no-console */

class QueryLevelResults {
  constructor({
    level: _level,
    contentTypeIds,
    linkFields,
    filters,
    sharedFilters,
    returnEntries,
    resolveFirstParent,
    params: _params = {},
    parent: _parent,
    debug = false
  }) {
    this.validatedLinks = [];
    this.children = [];
    this.params = {};
    this.firstQuery = new contensisDeliveryApi.Query();
    this.firstResults = {};
    this.finalQuery = new contensisDeliveryApi.Query();
    this.finalResults = {};
    this.AddChild = ({
      child
    }) => {
      this.children.push(child);
    };
    this.RunFirstQuery = async () => {
      const {
        firstQuery: query,
        params,
        parent,
        runFirstQuery
      } = this;
      if (parent !== null && parent !== void 0 && parent.validatedLinks.length) {
        // add any idFilters derived from parent query results
        appendSearchQueryFilters(query, makeFilterExpressions(Object.fromEntries(parent.validatedLinks.map(vl => [vl.linkFieldId, {
          fieldId: `sys.id`
        }])), Object.fromEntries(parent.validatedLinks.map(vl => [vl.linkFieldId, vl.entryIds.join(',') || `no ids from parent ${parent.level}`]))));
      }
      if (runFirstQuery) {
        if (this.debug) console.log(`\nLevel ${this.level} - First query: \n${JSON.stringify(query.toJSON()).substring(0, 1000)}`);
        this.firstResults = await ContensisDeliveryApi.cachedSearch.searchUsingPost(query, 0, params.projectId);

        // mapResultsToValidatedLinks
        for (const linkFieldId of this.linkFieldIds) {
          this.validatedLinks.push({
            contentTypeId: this.linkFields[linkFieldId].contentTypeId || '',
            linkFieldId,
            entryIds: Util.GetIds(this.firstResults.items, linkFieldId)
          });
        }
      }
    };
    this.RunFinalQuery = async () => {
      const {
        level,
        children,
        finalQuery: query,
        params,
        runFinalQuery
      } = this;
      if (!children.some(c => c.returnEntries)) {
        const firstChild = children === null || children === void 0 ? void 0 : children[0];
        // add any idFilters derived from child query results
        if (firstChild) appendSearchQueryFilters(query, makeFilterExpressions(Object.fromEntries(firstChild.validatedLinks.map(vl => [vl.linkFieldId, {
          fieldId: `${vl.linkFieldId}.sys.id`
        }])), Object.fromEntries(firstChild.validatedLinks.map(vl => [vl.linkFieldId, vl.entryIds.join(',') || `no ids from child ${firstChild.level}`]))));
      }
      if (level === 0 && this.returnEntries) {
        // This is the final query to be run and response returned to the caller
        // Only this bit cares about linkDepth, fields and pagination parameters
        query.fields = JSON.parse(params.fields || '[]');
        query.pageSize = params.pageSize;
        query.pageIndex = params.pageIndex;
        // query.orderBy = params.orderBy;
      }
      if (runFinalQuery) {
        if (this.debug) console.log(`\nLevel ${this.level} - Final query: \n${JSON.stringify(query.toJSON()).substring(0, 1000)}`);
        this.finalResults = await ContensisDeliveryApi.cachedSearch.searchUsingPost(query, Number(params.linkDepth) || 0, params.projectId);
        if (this.parent) this.parent.runFinalQuery = true;

        // mapResultsToValidatedLinks
        for (const linkFieldId of ((_this$parent = this.parent) === null || _this$parent === void 0 ? void 0 : _this$parent.linkFieldIds) || []) {
          var _this$parent, _this$parent2;
          this.validatedLinks.push({
            contentTypeId: ((_this$parent2 = this.parent) === null || _this$parent2 === void 0 ? void 0 : _this$parent2.linkFields[linkFieldId].contentTypeId) || '',
            linkFieldId,
            entryIds: Util.GetIds(this.finalResults.items)
          });
        }
      }
    };
    this.GetResultsEntries = () => {
      var _finalResults$items;
      const {
        finalResults,
        firstResults
      } = this;
      return finalResults !== null && finalResults !== void 0 && (_finalResults$items = finalResults.items) !== null && _finalResults$items !== void 0 && _finalResults$items.length ? finalResults.items : firstResults.items;
    };
    this.GetResults = () => {
      const {
        finalResults,
        firstResults
      } = this;
      return typeof (finalResults === null || finalResults === void 0 ? void 0 : finalResults.totalCount) !== 'undefined' ? finalResults : firstResults;
    };
    this.level = _level;
    this.contentTypeIds = contentTypeIds;
    this.linkFields = linkFields;
    this.linkFieldIds = Object.keys(linkFields).map(fId => fId);
    this.filters = filters;
    this.sharedFilters = sharedFilters;
    this.returnEntries = typeof returnEntries === 'undefined' ? _level === 0 : returnEntries;
    this.resolveFirstParent = resolveFirstParent || false;
    this.params = _params;
    this.parent = _parent;
    this.debug = debug;
    this.runFirstQuery = Object.keys(_params).some(p => Object.keys(filters).includes(p) || Object.keys(sharedFilters).includes(p));
    this.runFinalQuery = Object.keys(_params).some(p => Object.keys(filters).includes(p) || Object.keys(sharedFilters).includes(p));
    this.firstQuery = searchQuery({
      contentTypeIds,
      filters: makeFilterExpressions(filters, _params),
      sharedFilters: makeFilterExpressions(sharedFilters, _params),
      // idFilters: parent?.validatedLinks
      //   ? makeFilterExpressions(parent.validatedLinks, params)
      //   : [], // these dont exist yet
      fields: ['sys.id', ...this.linkFieldIds],
      pageSize: 2000,
      searchTerm: _params.term,
      versionStatus: _params.versionStatus
    });
    this.finalQuery = searchQuery({
      contentTypeIds,
      filters: makeFilterExpressions(filters, _params),
      sharedFilters: makeFilterExpressions(sharedFilters, _params),
      fields: JSON.parse(_params.fields || '[]'),
      pageIndex: _level === 0 ? Number(_params.pageIndex) : 0,
      pageSize: _level === 0 ? Number(_params.pageSize) : 2000,
      searchTerm: _params.term,
      versionStatus: _params.versionStatus
    });
  }
}

/* eslint-disable no-console */
class LinkDepthSearchService {
  constructor({
    contentTypeId: _contentTypeId = '',
    filters: _filters = {},
    sharedFilters: _sharedFilters = {},
    linkFields: _linkFields = {},
    params: _params,
    debug = false
  }) {
    this.DoSearch = async () => {
      // Run queries "top-down" through each level of `linkField`
      for (const queryLevel of this.queryLevels) {
        await queryLevel.RunFirstQuery();
      }

      // Run queries "bottom-up" through each level of `linkField`
      for (const queryLevel of [...this.queryLevels].reverse()) {
        await queryLevel.RunFinalQuery();
      }

      // Run a final query that will aggregate the results from all levels
      // adding all levels to the query that have `returnEntries` set true
      return await this.RunFinalQueries();
    };
    this.RunFinalQueries = async () => {
      const finalQueryLevels = this.queryLevels.filter(ql => ql.level > 0 && ql.returnEntries || ql.level === 0 && ql.returnEntries !== false);

      // Decide if we need a further final query if any child level(s) have had `returnEntries` set to true
      if (finalQueryLevels.length > 1 || finalQueryLevels.length === 1 && finalQueryLevels[0].level !== 0) {
        var _params$orderBy;
        // Build final query
        const {
          contentTypeIds,
          filters,
          sharedFilters,
          params
        } = this;
        const derivedIds = finalQueryLevels[0].children.filter(ql => !ql.returnEntries).map(ql => ql.validatedLinks).flat() || [];
        const derivedIdFilters = derivedIds.map(vl => makeFilterExpressions({
          [vl.linkFieldId]: {
            fieldId: `${vl.linkFieldId}.sys.id`
          }
        }, {
          [vl.linkFieldId]: vl.entryIds.join(',') || 'no results for filter'
        })).flat() || [];
        // This is the final query to be run and response returned to the caller
        // Only this bit cares about linkDepth, fields and pagination parameters
        const query = finalQuery({
          contentTypeIds,
          filters: makeFilterExpressions(filters, params),
          sharedFilters: makeFilterExpressions(sharedFilters, params),
          idFilters: derivedIdFilters,
          fields: params.fields ? [...JSON.parse(params.fields), ...finalQueryLevels.map(l => {
            var _l$parent;
            return ((_l$parent = l.parent) === null || _l$parent === void 0 ? void 0 : _l$parent.linkFieldIds) || [];
          }).flat()] : [],
          orderBy: (_params$orderBy = params.orderBy) === null || _params$orderBy === void 0 ? void 0 : _params$orderBy.split(','),
          pageIndex: Number(params.pageIndex) || 0,
          pageSize: typeof Number(params.pageSize) === 'number' ? Number(params.pageSize) : 25,
          searchTerm: params.term,
          versionStatus: params.versionStatus
        }, (finalQueryLevels === null || finalQueryLevels === void 0 ? void 0 : finalQueryLevels[0].children.filter(ql => ql.returnEntries).map(ql => {
          var _ql$parent, _ql$parent2;
          const entriesAtLevel = ql.GetResultsEntries() || ((_ql$parent = ql.parent) === null || _ql$parent === void 0 ? void 0 : _ql$parent.GetResultsEntries());
          const previousIdsFilter = ql.returnEntries || !!ql.children.some(qc => qc.returnEntries) ? (_ql$parent2 = ql.parent) === null || _ql$parent2 === void 0 ? void 0 : _ql$parent2.linkFieldIds.map(fieldId => makeDerivedIdsFilterExpression(fieldId, entriesAtLevel, true, ql.runFinalQuery)).flat() : [];
          return {
            contentTypeIds: ql.contentTypeIds,
            filters: makeFilterExpressions(ql.filters, params),
            sharedFilters: makeFilterExpressions(ql.sharedFilters, params),
            idFilters: previousIdsFilter
          };
        })) || []);
        if (this.debug) console.log(`\nFinal query: ${derivedIds.reduce((accumulator, object) => accumulator + object.entryIds.length, 0)} derived ids \n${JSON.stringify(query.toJSON()).substring(0, 1000)}`);
        const finalQueryResult = await ContensisDeliveryApi.cachedSearch.searchUsingPost(query, Number(params.linkDepth) || 0, params.projectId);

        // Resolve any parent entries

        const resolveParentLevels = finalQueryLevels.filter(ql => ql.resolveFirstParent);
        let entries = finalQueryResult.items;
        for (const resolveParents of resolveParentLevels) {
          var _resolveParents$paren, _resolveParents$paren2;
          entries = await resolveParentEntries(((_resolveParents$paren = resolveParents.parent) === null || _resolveParents$paren === void 0 ? void 0 : _resolveParents$paren.contentTypeIds) || [], resolveParents.contentTypeIds, ((_resolveParents$paren2 = resolveParents.parent) === null || _resolveParents$paren2 === void 0 ? void 0 : _resolveParents$paren2.linkFieldIds[0]) || 'unknown', finalQueryResult.items,
          // or entries?
          this.params, this.debug);
        }
        return {
          ...finalQueryResult,
          items: entries
        };
      } else {
        var _this$queryLevels$fin;
        if (this.debug) console.log(`\nNo further queries required\n`);
        return (_this$queryLevels$fin = this.queryLevels.find(ql => ql.level === 0)) === null || _this$queryLevels$fin === void 0 ? void 0 : _this$queryLevels$fin.GetResults();
      }
    };
    this.InitQueryLevels = () => {
      const createChildQueryLevels = (linkFields, parentQueryLevel, level = 1) => {
        return Object.entries(linkFields).map(([, {
          contentTypeId = '',
          filters = {},
          linkFields = {},
          resolveFirstParent,
          returnEntries,
          sharedFilters = {}
        }]) => {
          const thisLevel = new QueryLevelResults({
            level,
            contentTypeIds: Array.isArray(contentTypeId) ? contentTypeId : [contentTypeId],
            filters: Object.fromEntries(Object.entries(filters).map(([fKey, fVal]) => [fKey, typeof fVal === 'string' ? {
              fieldId: fVal
            } : fVal])),
            sharedFilters: Object.fromEntries(Object.entries(sharedFilters).map(([fKey, fVal]) => [fKey, typeof fVal === 'string' ? {
              fieldId: fVal
            } : fVal])),
            linkFields,
            parent: parentQueryLevel,
            params,
            resolveFirstParent,
            returnEntries,
            debug: this.debug
          });
          parentQueryLevel.AddChild({
            child: thisLevel
          });
          return [thisLevel, ...createChildQueryLevels(linkFields, thisLevel, level + 1)];
        }).flat();
      };
      const {
        contentTypeIds,
        filters,
        sharedFilters,
        linkFields,
        params
      } = this;
      const firstLevel = new QueryLevelResults({
        level: 0,
        contentTypeIds,
        filters: Object.fromEntries(Object.entries(filters).map(([fKey, fVal]) => [fKey, typeof fVal === 'string' ? {
          fieldId: fVal
        } : fVal])),
        sharedFilters: Object.fromEntries(Object.entries(sharedFilters).map(([fKey, fVal]) => [fKey, typeof fVal === 'string' ? {
          fieldId: fVal
        } : fVal])),
        linkFields,
        params,
        debug: this.debug
      });
      const queryLevels = [firstLevel, ...createChildQueryLevels(linkFields, firstLevel)];
      // return queryLevels;

      // If we are only returning entries from level 0
      // we can skip running the first query and finalQuery will suffice
      if (queryLevels.find(ql => ql.returnEntries && ql.level !== 0)) return queryLevels;else return queryLevels.map(ql => {
        ql.runFirstQuery = false;
        // ql.runFinalQuery = false;
        return ql;
      });
    };
    this.contentTypeIds = Array.isArray(_contentTypeId) ? _contentTypeId : [_contentTypeId];
    this.filters = _filters;
    this.sharedFilters = _sharedFilters;
    this.linkFields = _linkFields;
    this.params = _params;
    this.debug = debug;
    this.queryLevels = this.InitQueryLevels();
  }
}

/**
 * Make a LinkDepth api at the uri specified in middlewareConfig.
 * The api supports a GET request and specified filters are supplied as query-string parameters.
 * The response should be a normal Delivery API response.
 * @param app Express app instance
 * @param middlewareConfig Middleware configuration that represents the content types we want to search within, any filters that are required and any linkFields we wish to search within to derive a set of search results from the entries that contain the linkFields. Each key inside of linkFields represents another "linkDepth" of entries and we can specify all the same contentTypeId, filters, and linkFields of their own. There is no currently no limit on how deep these linkFields can go
 * @returns Returns nothing if uri, contentTypeId or linkFields is not set in middlewareConfig
 */
const makeLinkDepthApi = (app, middlewareConfig) => {
  const {
    uri,
    contentTypeId,
    linkFields
  } = middlewareConfig;
  if (!contentTypeId || !linkFields || !uri) return;
  app.get(uri, makeLinkDepthMiddleware(middlewareConfig));
};

/** Create a content type hierarchy from supplied config and produces
 * a RequestHandler function to serve our Express middleware */
const makeLinkDepthMiddleware = ({
  contentTypeId,
  filters = {},
  sharedFilters = {},
  linkFields,
  debug
}) => {
  try {
    // The runtime express request handler
    const linkDepthMiddleware = async (req, res) => {
      try {
        // Short cache duration copied from canterbury project
        urls.setCachingHeaders(res, {
          cacheControl: 'private',
          surrogateControl: '10'
        });

        // Gather all params from the request, we will use them at the right query levels later
        const params = Object.fromEntries([...Object.entries(req.params), ...Object.entries(req.query)].map(([k, v]) => [k, v === null || v === void 0 ? void 0 : v.toString()]));
        const result = await new LinkDepthSearchService({
          contentTypeId,
          linkFields,
          filters,
          sharedFilters,
          params,
          debug
        }).DoSearch();
        res.json(result);
      } catch (error) {
        // This is a runtime error encountered when processing a given request
        console.error(error);
        res.statusCode = 500;
        res.json(error);
      }
    };
    return linkDepthMiddleware;
  } catch (error) {
    // This will be an error building the middleware
    // we can only serve what the error was as the request handler instead
    console.error(error);
    const errorMiddleware = async (req, res) => {
      res.statusCode = 500;
      res.json(JSON.stringify(error));
    };
    return errorMiddleware;
  }
};

/**
 * Development proxy for Subsite PoC
 * Catch all routes before they hit CRB handlers
 * and rewrite them to include the subsite base path,
 * this allows us to run the subsite in a subfolder in development
 * In production we will handle this with a path rewrite in the Cloud Dashboard site configuration,
 * @param subsitePath the content base path we will rewrite to
 * @param exceptions an array of path prefixes to ignore when rewriting, useful for ignoring assets that do not live in the subsite base path
 */
const subsiteDebugMiddleware = (subsitePath, exceptions = []) => (req, res, next) => {
  if (!subsitePath || req.hostname !== 'localhost' || req.path.startsWith('/api/') || exceptions.some(exception => req.path.startsWith(exception))) return next();
  if (!req.path.startsWith(`${subsitePath}/`)) {
    console.warn(`[subsite-debug-middleware] Rewriting (${subsitePath})${req.url}`);
    if (req.path === '/' || req.path === subsitePath) req.url = subsitePath;else req.url = `${subsitePath}${req.url}`;
    res.setHeader('x-crb-subsite-content-path', req.url);

    // Important to set the subsite_path header as this drives the subsite-scoped routing logic
    req.headers['subsite_path'] = subsitePath;
  }
  next();
};

/** The credentials a release request can be resolved with. A bearer token from
 *  the Authorization header or the login cookies, plus the refresh token where
 *  one may be used. */

/**
 * Under `USE_IDP` the release resolves the member from the access token alone:
 * the `Authorization` header, else identity-client's access token cookie. No
 * refresh token, and that absence is the point: without one the legacy fallback
 * below cannot run, so a stale `RefreshToken` cookie belonging to somebody else
 * can never decide who this release answers to.
 */
const getIdpRequestCredentials = req => {
  var _req$headers$authoriz;
  const cookies = new CookieHelper_class.Cookies(req.headers.cookie || '').getAll();
  return {
    bearerToken: ((_req$headers$authoriz = req.headers.authorization) === null || _req$headers$authoriz === void 0 ? void 0 : _req$headers$authoriz.replace(/^Bearer /i, '')) || cookies[ChangePassword_container.IDP_ACCESS_TOKEN_COOKIE]
  };
};

/** The credentials a request can be resolved with: a bearer token from the
 *  Authorization header or the login cookies, plus the refresh token cookie.
 *  `cookiesMiddleware()` is registered later by webApp, so read the header
 *  direct. */
const getRequestCredentials = req => {
  var _req$headers$authoriz2;
  // The access-token release reads the access token only.
  if (selectors.isIdpEnabled()) return getIdpRequestCredentials(req);
  const cookies = new CookieHelper_class.Cookies(req.headers.cookie || '').getAll();
  return {
    bearerToken: ((_req$headers$authoriz2 = req.headers.authorization) === null || _req$headers$authoriz2 === void 0 ? void 0 : _req$headers$authoriz2.replace(/^Bearer /i, '')) || cookies[CookieConstants.LOGIN_COOKIE] || cookies[CookieConstants.BEARER_TOKEN_COOKIE],
    refreshToken: cookies[CookieConstants.REFRESH_TOKEN_COOKIE]
  };
};

/**
 * Resolve a user from the credentials supplied, so callers only need care
 * about the returned user (or `null` when nothing authenticates).
 *
 * The bearer token is tried first, falling back to the refresh token if it's
 * missing or stale. The resolved user carries their groups where they were
 * resolved, so callers can check group membership. Groups are only resolved
 * when `resolveGroups` is set.
 *
 * A failed bearer token is only reported when the request fails to
 * authenticate overall - a stale bearer that a refresh login recovers from
 * is the normal case and is not logged.
 */
const authenticateRequest = async (bearerToken, refreshToken, resolveGroups = false) => {
  // Remember why the bearer token (if any) didn't resolve a user, so it can
  // be reported only when the request fails to authenticate overall.
  let bearerError = null;
  if (bearerToken) {
    // TODO: `/api/security/users/@current` lifted from contensis-management-api,
    // could just use the management api?
    const [error, response] = await to.to(fetch(`${ChangePassword_container.LoginHelper.CMS_URL}/api/security/users/@current`, {
      headers: {
        Authorization: `Bearer ${bearerToken}`,
        Accept: 'application/json'
      }
    }));
    if (error) {
      bearerError = error;
    } else if (!(response !== null && response !== void 0 && response.ok)) {
      // `statusText` is the HTTP/1 reason phrase, which is empty over HTTP/2
      // and when the server omits it (Node doesn't send one), so remember the
      // numeric status only.
      bearerError = `@current responded ${response.status}`;
    } else {
      const [parseError, user] = await to.to(response.json());
      if (parseError) {
        bearerError = parseError;
      } else if (!(user !== null && user !== void 0 && user.id)) {
        bearerError = '@current response has no user id';
      } else {
        // `@current` returns the user alone, so where the caller needs
        // checking against user groups, resolve them the same way the refresh
        // path does. A failure here leaves the user without groups, so
        // group-restricted tokens fail closed for them while plain
        // `requireLogin: true` tokens still release - log it so a surprise
        // 403 is traceable.
        if (resolveGroups) {
          const [groupsError, groupsResponse] = await to.to(fetch(`${ChangePassword_container.LoginHelper.CMS_URL}/api/security/users/${user.id}/groups?includeInherited=true&pageSize=500`, {
            headers: {
              Authorization: `Bearer ${bearerToken}`,
              Accept: 'application/json'
            }
          }));
          if (groupsError) {
            ChangePassword_container.logError('[accessTokenApi] user groups request failed', groupsError);
          } else if (!(groupsResponse !== null && groupsResponse !== void 0 && groupsResponse.ok)) {
            console.warn(`[accessTokenApi] user groups request responded ${groupsResponse.status}`);
          } else {
            const [parseGroupsError, groupsResult] = await to.to(groupsResponse.json());
            if (parseGroupsError) {
              ChangePassword_container.logError('[accessTokenApi] user groups response parse error', parseGroupsError);
            } else if (groupsResult !== null && groupsResult !== void 0 && groupsResult.items) {
              user.groups = groupsResult.items;
            }
          }
        }
        return user;
      }
    }
  }

  // No user from the bearer token. Only the refresh token can still
  // authenticate this request.
  if (refreshToken) {
    const client = await ChangePassword_container.getManagementApiClient({
      refreshToken
    });
    const [error, user] = resolveGroups ? await ChangePassword_container.LoginHelper.GetUserDetails(client) : await to.to(client.security.users.getCurrent());
    if (error || !user) {
      // Both credentials failed to authenticate - report both so the failure
      // is diagnosable.
      if (bearerError) ChangePassword_container.logError('[accessTokenApi] bearer token authentication failed', bearerError);
      ChangePassword_container.logError('[accessTokenApi] refresh token authentication failed', error != null ? error : 'no user returned');
      return null;
    }

    // The refresh token authenticated the request; an earlier bearer failure
    // was the normal stale-bearer case, so it is deliberately not logged.
    return user;
  }

  // No refresh token to fall back to - a bearer failure here is the terminal
  // failure for this request.
  if (bearerError) ChangePassword_container.logError('[accessTokenApi] bearer token authentication failed', bearerError);
  return null;
};

/** Release uri for any protected token  preview and live are the same node, and the request decides which token
 *  the caller gets, so nothing needs supplying by the caller. */
const ACCESS_TOKEN_URI = '/crb-api/auth/access-token';

/** The outcome of resolving a request against the `accessTokens` config.
 *  `undefined` means no config is in play and the startup defaults stand -
 *  anything else is authoritative over them, including an empty result. */

/** The token configured for a scope in a project, falling back to the
 *  top-level entry for that scope. */
const getAccessToken = (config, project, scope) => {
  var _config$projects$proj, _config$projects;
  return (_config$projects$proj = config === null || config === void 0 || (_config$projects = config.projects) === null || _config$projects === void 0 || (_config$projects = _config$projects[project]) === null || _config$projects === void 0 ? void 0 : _config$projects[scope]) != null ? _config$projects$proj : config === null || config === void 0 ? void 0 : config[scope];
};

/**
 * Release the access token in SSR, or provide a release URI if the resolved
 * config has `requireLogin` set (a `true`/array means any authenticated
 * caller, or only the listed user groups, may fetch it).
 */
const resolveAccessToken = (config, project, versionStatus) => {
  // Unconfigured. Existing consumers keep the token from the environment startup defaults
  if (!config) return undefined;
  const accessToken = getAccessToken(config, project, versionStatus);

  // Nothing configured for the scope this request resolved to. Neither a
  // token nor somewhere to fetch one, so the request will fail where it is
  // made rather than being hidden behind a blank shell.
  // REVIEW: misconfiguration - worth validating at startup instead.
  if (!(accessToken !== null && accessToken !== void 0 && accessToken.token)) {
    console.warn(`[accessToken] project "${project}" resolved to versionStatus ${versionStatus} with no token configured`);
    return {};
  }

  // Not protected: the token goes into the page and SSR renders normally
  if (!accessToken.requireLogin) return {
    accessToken: accessToken.token
  };

  // Protected: skip SSR (render dynamic) and the client must authenticate,
  // then request the access token from the release URI.
  return {
    releaseUri: `${ACCESS_TOKEN_URI}?versionStatus=${versionStatus}`
  };
};

/** Serialise the resolved token into the script tag written into the SSR page response */
const accessTokenScript = resolved => {
  // Nothing configured - leave the startup defaults alone
  if (!resolved) return '';
  const {
    accessToken,
    releaseUri
  } = resolved;
  const values = [
  // Always written, including as null. Omitting it would leave a token from
  // the startup defaults in place, which the client would use in good faith.
  `accessToken: ${JSON.stringify(accessToken != null ? accessToken : null)}`, releaseUri && `releaseUri: ${JSON.stringify(releaseUri)}`].filter(Boolean);

  // Merged over anything already on the context. startup.js applies its own
  // values as defaults beneath this, so it cannot overwrite them whichever
  // order the two scripts run in.
  return `window.DELIVERY_API_CONFIG = Object.assign(window.DELIVERY_API_CONFIG || {}, { ${values.join(', ')} });`;
};

/**
 * Release a protected access token to an authenticated caller.
 *
 * Preview and live sites are served by the same deployment, so the token a
 * caller receives is decided by the request, not by the uri they post to.
 *
 * This route is only registered when a scope is configured with `requireLogin`.
 */
const makeAccessTokenApi = (app, accessTokens) => {
  // This route serves the default project, set at container start.
  const isProtected = ['published', 'latest'].some(scope => {
    const accessToken = getAccessToken(accessTokens, PROJECT, scope);
    return !!(accessToken !== null && accessToken !== void 0 && accessToken.token) && !!accessToken.requireLogin;
  });
  if (!isProtected) return;
  console.warn(`[accessTokenApi] accessTokens configured for project "${PROJECT}" require auth, registering ${ACCESS_TOKEN_URI}`);
  // POST prevents the response from being cached
  app.post(ACCESS_TOKEN_URI, makeAccessTokenMiddleware(accessTokens));
};

/** Produces the request handler for the access token api */
const makeAccessTokenMiddleware = accessTokens => async (req, res) => {
  res.setHeader('Cache-Control', 'no-store, private');
  res.setHeader('Surrogate-Control', 'no-store');

  // Resolve latest/published scope from the request
  const scope = ContensisDeliveryApi.deliveryApi.getServerSideVersionStatus(req);
  const accessToken = getAccessToken(accessTokens, PROJECT, scope);

  // No token for this scope, or it isn't protected and is already in the page
  // (app is likely misconfigured if we're here - should never need it)
  if (!(accessToken !== null && accessToken !== void 0 && accessToken.token) || !accessToken.requireLogin) return res.status(404).json({
    message: 'Not found'
  });

  // Only resolve the caller's groups when this scope actually restricts the
  // token to user groups; a plain `requireLogin: true` needs only a valid user
  const requireGroups = Array.isArray(accessToken.requireLogin) && accessToken.requireLogin.length > 0;
  const {
    bearerToken,
    refreshToken
  } = getRequestCredentials(req);
  const [err, user] = await to__default.default(authenticateRequest(bearerToken, refreshToken, requireGroups));
  if (err) ChangePassword_container.logError('[accessTokenApi] authenticateRequest error', err);
  if (!user) return res.status(401).json({
    message: 'Not authenticated'
  });

  // Group-restricted token: only release it to a caller who is a member of
  // at least one of the configured groups. `matchUserGroup` passes booleans
  // and empty arrays through, so `requireLogin: true` behaves as before.
  // A user with no resolvable groups fails closed.
  if (!selectors$1.matchUserGroup(user.groups, accessToken.requireLogin)) return res.status(403).json({
    message: 'Not a member of a required user group'
  });
  return res.json({
    accessToken: accessToken.token
  });
};

const servers$1 = SERVERS; /* global SERVERS */
const project = PROJECT; /* global PROJECT */
const alias$1 = ALIAS; /* global ALIAS */
const deliveryApiHostname = urls.urls(alias$1, project).api;
const idpHostname = urls.urls(alias$1, project).previewWeb;
const proxyTimeoutMs = 45_000;
const assetProxy = httpProxy__default.default.createProxyServer();
const deliveryProxy = httpProxy__default.default.createProxyServer();
const idpProxy = httpProxy__default.default.createProxyServer();
const reverseProxies = (app, reverseProxyPaths = []) => {
  deliveryApiProxy(deliveryProxy, app);
  // Opt-in sites only: a flag-off site must not forward `/idp/*`. Reading the
  // setting here is safe because `start()` has already applied it to the global.
  if (selectors.isIdpEnabled()) contensisIdpProxy(idpProxy, app);
  app.all(reverseProxyPaths.map(proxyPath =>
  // Patch to update paths for express v5
  proxyPath.endsWith('/*') ? `${proxyPath.slice(0, -2)}/{*splat}` : proxyPath.endsWith('/**') ? `${proxyPath.slice(0, -3)}/{*splat}` : proxyPath), (req, res) => {
    const target = req.hostname.includes('preview-') || req.hostname.includes('preview.') || req.hostname === 'localhost' ? servers$1.previewIis || servers$1.iis : servers$1.iis;
    assetProxy.web(req, res, {
      target,
      changeOrigin: true,
      proxyTimeout: proxyTimeoutMs,
      timeout: proxyTimeoutMs
    });
  });
  assetProxy.on('error', (e, req) => {
    console.log(`[assetProxy] "${req.method} ${req.url}" host: ${req.headers.host} failed with ${e}`);
  });
};
const deliveryApiProxy = (apiProxy, app) => {
  // This is just here to stop cors requests on localhost. In Production this is mapped using varnish.
  app.all(['/api/delivery/{*splat}', '/api/image/{*splat}', '/api/forms/{*splat}', '/api/management/projects/:projectId/forms/:formId/files',
  // forms file upload API, e.g. /api/management/projects/website/forms/myForm/files
  '/authenticate/{*splat}'], (req, res) => {
    console.log(`[apiProxy] "${req.method} ${ChangePassword_container.shorten(req.url)}" target: ${servers$1.alias}`);
    apiProxy.web(req, res, {
      target: deliveryApiHostname,
      changeOrigin: true,
      proxyTimeout: proxyTimeoutMs,
      timeout: proxyTimeoutMs
    });
  });
  apiProxy.on('error', (e, req) => {
    console.log(`[apiProxy] "${req.method} ${req.url}" host: ${req.headers.host} failed with ${e}`);
  });
};

/** The `/idp/*` paths a browser actually visits. Exact routes rather than a
 *  wildcard: express matches the pathname, so a traversal attempt
 *  (`/idp/../../anything`) never reaches the relay at all, while the query
 *  each path carries (`returnPath`, `code`) passes through untouched. */
const IDP_PROXY_ROUTES = ['/idp/check', '/idp/login', '/idp/callback', '/idp/logout', '/idp/refresh', '/idp/error'];
const contensisIdpProxy = (idpProxy, app) => {
  // This is just here to stop cors requests on localhost. In Production this is mapped using varnish.
  app.all(IDP_PROXY_ROUTES, (req, res) => {
    // `xfwd` rebuilds X-Forwarded-Host from the real Host header, which is
    // how identity-client builds the callback back to localhost. It honours
    // an inbound header first, though, so drop whatever the client sent —
    // only this server's view of the request may decide the host.
    delete req.headers['x-forwarded-host'];
    delete req.headers['x-forwarded-proto'];

    // The path only: the callback query carries an authorization code.
    console.log(`[idpProxy] "${req.method} ${req.url.split('?')[0]}" target: ${servers$1.alias}`);
    idpProxy.web(req, res, {
      target: idpHostname,
      changeOrigin: true,
      cookieDomainRewrite: false,
      xfwd: true,
      proxyTimeout: proxyTimeoutMs,
      timeout: proxyTimeoutMs
    });
  });
  idpProxy.on('error', (e, req) => {
    var _req$url$split$, _req$url;
    console.log(`[idpProxy] "${req.method} ${(_req$url$split$ = (_req$url = req.url) === null || _req$url === void 0 ? void 0 : _req$url.split('?')[0]) != null ? _req$url$split$ : req.url}" host: ${req.headers.host} failed with ${e}`);
  });
};

const CacheDuration = {
  200: '3600',
  404: '5',
  static: '31536000',
  // Believe it or not these two max ages are the same in runtime
  expressStatic: '31557600h' // Believe it or not these two max ages are the same in runtime
};
const getCacheDuration = (status = 200) => {
  if (status >= 400) return CacheDuration[404];
  return CacheDuration[200];
};
const alias = ALIAS; /* global ALIAS */

const anyUpdateHeader = `${alias}_any-update`;

const replaceStaticPath = (str, staticFolderPath = 'static') => str.replace(/static\//g, `${staticFolderPath}/`);

const bundleManipulationMiddleware = ({
  appRootPath,
  maxage,
  staticFolderPath,
  staticRoutePath
}) => (req, res, next) => {
  const filename = path__default.default.basename(encodeURI(req.path));
  const modernBundle = filename.endsWith('.mjs');
  const legacyBundle = filename.endsWith('.js');
  if ((legacyBundle || modernBundle) && filename.startsWith('runtime.')) {
    const jsRuntimeLocation = path__default.default.resolve(appRootPath, `dist/${staticFolderPath}/${modernBundle ? 'modern/js' : 'legacy/js'}/${filename}`);
    try {
      const jsRuntimeBundle = fs__default.default.readFileSync(jsRuntimeLocation, 'utf8');
      const modifiedBundle = replaceStaticPath(jsRuntimeBundle, staticRoutePath);
      if (maxage) res.set('Cache-Control', `public, max-age=${maxage}`);
      res.type('.js').send(modifiedBundle);
      return;
    } catch (readError) {
      console.log(`Unable to find js runtime bundle at '${jsRuntimeLocation}'`, readError);
      next();
    }
  } else {
    next();
  }
};

/**
 *
 * @param { appRootPath: string; maxage: number; staticFolderPath: string, startupScriptFilename: string } args
 * @returns Response | next()
 * A middleware function to resolve /dist/static/startup.js under a supplied startupScriptFilename variable
 */
const resolveStartupMiddleware = ({
  appRootPath,
  maxage,
  staticFolderPath,
  startupScriptFilename
}) => async (req, res, next) => {
  if (startupScriptFilename !== 'startup.js' && req.path === `/${startupScriptFilename}`) {
    let startupFileLocation = '';
    try {
      const startupFilePaths = [`dist/static/startup.js`, `dist/${staticFolderPath}/startup.js`];
      let startupFilePath = '';
      startupFilePaths.forEach(async testPath => {
        try {
          fs__default.default.accessSync(testPath);
          startupFilePath = testPath;
        } catch (ex) {
          // Do nothing
        }
      });
      startupFileLocation = path__default.default.resolve(appRootPath, startupFilePath);
      if (maxage) res.set('Cache-Control', `public, max-age=${maxage}`);
      res.sendFile(startupFileLocation);
    } catch (sendFileError) {
      console.log(`Unable to send file startup.js at '${startupFileLocation}'`, sendFileError);
      res.status(404).send();
    }
  } else {
    next();
  }
};

// Serving static assets
const {
  path: appPath
} = appRootPath__default.default;
const staticAssets = (app, {
  appRootPath = appPath,
  scripts = {},
  startupScriptFilename = 'startup.js',
  staticFolderPath = 'static',
  staticRoutePath = 'static',
  staticRoutePaths = []
}) => {
  app.use([`/${staticRoutePath}`, ...staticRoutePaths.map(p => `/${p}`), `/${staticFolderPath}`], bundleManipulationMiddleware({
    appRootPath,
    // these maxage values are different in config but the same in runtime,
    // this one is the true value in seconds
    maxage: CacheDuration.static,
    staticFolderPath,
    staticRoutePath
  }), resolveStartupMiddleware({
    appRootPath,
    maxage: CacheDuration.static,
    startupScriptFilename: scripts.startup || startupScriptFilename,
    staticFolderPath
  }), express__default.default.static(`dist/${staticFolderPath}`, {
    // these maxage values are different in config but the same in runtime,
    // this one is somehow converted and should end up being the same as CacheDuration.static
    maxAge: CacheDuration.expressStatic
  }));
};

const servers = SERVERS; /* global SERVERS */
const projects = PROJECTS; /* global PROJECTS */

const loginMethodLabels = {
  idp: 'IDP (/idp/* session auth)',
  wsfed: 'WSFED',
  classic: 'Classic Contensis login'
};
const DisplayStartupConfiguration = config => {
  /* eslint-disable no-console */
  console.log();
  console.log(`Configured servers:
`, JSON.stringify(servers, null, 2));
  console.log();
  console.log(`Configured projects:
`, JSON.stringify(projects, null, 2));
  console.log();
  console.log(`Active login method: ${loginMethodLabels[selectors.activeLoginMethod()]}`);
  console.log();
  console.log('Reverse proxy paths: ', JSON.stringify(config.reverseProxyPaths, null, 2));
  console.log();
  if (config.staticFolderPath) console.log(`Serving static assets from: "/dist/${config.staticFolderPath}/"`);
  /* eslint-enable no-console */
};

var stringifyAttributes = (attributes = {}) => Object.entries(attributes).map(([key, value], idx) => `${idx !== 0 ? ' ' : ''}${key}${value ? `="${value}"` : ''}`).join(' ');

/* eslint-disable no-console */

/**
 * Web Application Response handler, sends a prepared express js response
 * with the supplied content sending in the specified manner
 * @param {response} request express js request object
 * @param {response} response express js response object
 * @param {string | object} content the content to send in the response body
 * @param {"send" | "json" | "end"} send the response function to call e.g res.send() res.json() res.end()
 */
const handleResponse = (request, response, content, send = 'send') => {
  // console.log('---', response.statusCode, '---');
  response[send](content);
};

/**
 * Render React JSX (and surrounding HTML document) via React's
 * renderToPipeableStream method
 * @param getContextHtml a function to produce the correct HTML template that surrounds the JSX "App" with all available document assets injected
 * @param jsx the JSX to render via a streamed response
 * @param response the express Response object
 * @param stream all chunks are piped to this stream to add additional style elements to each streamed chunk
 */
const renderStream = (getContextHtml, jsx, request, response, stream) => {
  // Store timeout reference for cleanup on normal or abnormal termination
  let timeoutId = null;
  const disposeTimeout = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
  };

  // Only used for abnormal termination
  const abortCleanup = err => {
    disposeTimeout();
    stream.destroy(err instanceof Error ? err : undefined);
    abort();
  };

  // Guard against client disconnect
  request.on('close', () => abortCleanup());

  // Guard against transform errors
  stream.on('error', err => {
    abortCleanup(err);
    if (!response.headersSent) response.destroy(err);
  });
  const {
    abort,
    pipe
  } = server$1.renderToPipeableStream(jsx, {
    onShellReady() {
      const html = getContextHtml(false);
      if (!html) {
        // this means we have finished with the response already
        abortCleanup();
      } else {
        const header = html.split('{{APP}}')[0];
        response.setHeader('content-type', 'text/html; charset=utf-8');
        stream.write(header);
        pipe(stream);
      }
    },
    onAllReady() {
      const footer = getContextHtml(true).split('{{APP}}')[1];
      stream.write(footer);
      disposeTimeout(); // Clear the timeout, let stream end naturally
    },
    onShellError(error) {
      abortCleanup(error); // Abnormal - destroy everything
      if (!response.headersSent) {
        response.statusCode = 500;
        response.setHeader('content-type', 'text/html; charset=utf-8');
        response.send('<h1>Something went wrong</h1>');
      }
      console.error(`[renderToPipeableStream:onShellError]`, error);
    },
    onError(error) {
      console.error(`[renderToPipeableStream:onError]`, error);
    }
  });

  // Abandon and switch to client rendering after 30s.
  // Try lowering this to see the client recover.
  timeoutId = setTimeout(() => {
    timeoutId = null;
    abortCleanup();
  }, 30_000);
  stream.pipe(response);
};

/**
 * Generate and add styled-components CSS to the streamed
 * chunks of rendered HTML via renderToPipeableStream
 *
 * Workaround for Styled Components issue: React 18 Streaming SSR #3658
 * https://github.com/styled-components/styled-components/issues/3658#issuecomment-2480721193
 * credit: https://github.com/rurquia/styled-components-ssr-3658/blob/main/server/render.js
 * @param sheet styled-components ServerStyleSheet
 * @returns Transform Stream
 */
const styledComponentsStream = sheet => {
  const readerWriter = new stream.Transform({
    objectMode: true,
    transform(chunk, /* encoding */
    _, callback) {
      // Get the chunk and retrieve the sheet's CSS as an HTML chunk,
      // then reset its rules so we get only new ones for the next chunk
      const renderedHtml = typeof chunk === 'string' ? chunk : new TextDecoder().decode(chunk);
      const styledCSS = sheet._emitSheetCSS();
      const CLOSING_TAG_R = /<\/[a-z]*>/i;
      sheet.instance.clearTag();

      // prepend style html to chunk, unless the start of the chunk is a
      // closing tag in which case append right after that
      if (/<\/head>/.test(renderedHtml)) {
        const replacedHtml = renderedHtml.replace('</head>', `${styledCSS}</head>`);
        this.push(replacedHtml);
      } else if (CLOSING_TAG_R.test(renderedHtml)) {
        const execResult = CLOSING_TAG_R.exec(renderedHtml);
        const endOfClosingTag = execResult.index + execResult.flat().length - 1;
        const before = renderedHtml.slice(0, endOfClosingTag);
        const after = renderedHtml.slice(endOfClosingTag);
        this.push(before + styledCSS + after);
      } else {
        this.push(styledCSS + renderedHtml);
      }
      callback();
    },
    destroy(err, callback) {
      // Called on both stream.destroy() and natural end
      // Stops the sheet intercepting styles & releases its references

      // try/catch is required if sheet.seal() throws for any reason,
      // callback(err) must still be called, as Node.js stream internals depend
      // on it to complete teardown. Omitting it causes the stream to hang.
      try {
        sheet.seal();
      } catch (sealErr) {
        // Catch any errors from sealing the sheet, we MUST always call the
        // callback to prevent hanging the stream

        console.error('[styledComponentsStream] sheet.seal() failed - styles may leak:', sealErr);
      }
      callback(err);
    }
  });
  return readerWriter;
};

const readFileSync = path => fs__default.default.readFileSync(path, 'utf8');
const loadableBundleData = ({
  stats,
  templates
}, staticRoutePath, build) => {
  const bundle = {};
  try {
    bundle.stats = stats ? JSON.parse(readFileSync(stats.replace('/target', build ? `/${build}` : ''))) : null;
  } catch (ex) {
    // console.info(ex);
    bundle.stats = null;
  }
  try {
    bundle.templates = {
      templateHTML: replaceStaticPath(readFileSync(templates.html.replace('/target', build ? `/${build}` : '')), staticRoutePath),
      templateHTMLStatic: replaceStaticPath(readFileSync(templates.static.replace('/target', build ? `/${build}` : '')), staticRoutePath),
      templateHTMLFragment: replaceStaticPath(readFileSync(templates.fragment.replace('/target', build ? `/${build}` : '')), staticRoutePath)
    };
  } catch (ex) {
    // console.info(ex);
    bundle.templates = null;
  }
  return bundle;
};
const loadableChunkExtractors = () => {
  const commonLoadableExtractor = new server$2.ChunkExtractor({
    stats: {}
  });
  try {
    let modern;
    let legacy;
    try {
      modern = new server$2.ChunkExtractor({
        entrypoints: ['app'],
        namespace: 'modern',
        statsFile: path__default.default.resolve('dist/modern/loadable-stats.json')
      });
    } catch (e) {
      console.info('@loadable/server modern ChunkExtractor not available');
    }
    try {
      legacy = new server$2.ChunkExtractor({
        entrypoints: ['app'],
        namespace: 'legacy',
        statsFile: path__default.default.resolve('dist/legacy/loadable-stats.json')
      });
    } catch (e) {
      // legacy bundling deprecated in v4
      // console.info('@loadable/server legacy ChunkExtractor not available');
    }
    commonLoadableExtractor.addChunk = chunk => {
      var _modern, _legacy, _legacy2;
      (_modern = modern) === null || _modern === void 0 || _modern.addChunk(chunk);
      if (typeof ((_legacy = legacy) === null || _legacy === void 0 ? void 0 : _legacy.stats.assetsByChunkName[chunk]) !== 'undefined') (_legacy2 = legacy) === null || _legacy2 === void 0 || _legacy2.addChunk(chunk);
    };
    return {
      commonLoadableExtractor,
      modern,
      legacy
    };
  } catch (e) {
    console.info('@loadable/server no ChunkExtractor available');
    return {
      commonLoadableExtractor
    };
  }
};
const getBundleData = (config, staticRoutePath) => {
  const bundleData = {
    default: loadableBundleData(config, staticRoutePath),
    legacy: loadableBundleData(config, staticRoutePath, 'legacy'),
    modern: loadableBundleData(config, staticRoutePath, 'modern')
  };
  if (!bundleData.default || Object.keys(bundleData.default || {}).length === 0) bundleData.default = bundleData.legacy || bundleData.modern;
  return bundleData;
};

// export const buildBundleTags = (
//   bundles,
//   differentialBundles = false,
//   staticRoutePath = 'static',
//   attributes = ''
// ) => {
//   // Take the bundles returned from Loadable.Capture
//   const bundleTags = bundles
//     .filter(b => b)
//     .map(bundle => {
//       if (bundle.publicPath.includes('/modern/'))
//         return differentialBundles
//           ? `<script ${attributes} type="module" src="${replaceStaticPath(
//               bundle.publicPath,
//               staticRoutePath
//             )}"></script>`
//           : null;
//       return `<script ${attributes}${
//         differentialBundles ? ' nomodule' : ''
//       } src="${replaceStaticPath(
//         bundle.publicPath,
//         staticRoutePath
//       )}"></script>`;
//     })
//     .filter(f => f);

//   return bundleTags;
// };

const getBundleTags = (loadableExtractor, scripts, staticRoutePath = 'static') => {
  let startupTag = '';
  // Add the static startup script to the bundleTags
  if (scripts !== null && scripts !== void 0 && scripts.startup) startupTag = `<script ${stringifyAttributes(scripts.attributes)} src="/${staticRoutePath}/${scripts.startup}"></script>`;

  // Get the script tags from their respective extractor instances
  if (loadableExtractor) {
    var _loadableExtractor$le, _loadableExtractor$mo;
    const legacyScriptTags = (_loadableExtractor$le = loadableExtractor.legacy) === null || _loadableExtractor$le === void 0 ? void 0 : _loadableExtractor$le.getScriptTags({
      nomodule: 'nomodule'
    });
    const modernScriptTags = (_loadableExtractor$mo = loadableExtractor.modern) === null || _loadableExtractor$mo === void 0 ? void 0 : _loadableExtractor$mo.getScriptTags(asset =>
    // we output script tags with type="module" for modern bundles so legacy browsers can ignore them
    // loadable also outputs raw JSON in a script tag creating duplicate "type" attributes on this tag
    // <script id="modern__LOADABLE_REQUIRED_CHUNKS__" type="application/json" ...
    // `asset` is null when rendering loadable's JSON-only script tag
    asset ? {
      type: 'module'
    } : {});
    const scriptTags = `${startupTag}${legacyScriptTags || ''}${modernScriptTags || ''}`.replace(/"\/static\//g, `"/${staticRoutePath}/`);
    return scriptTags;
  }
  return startupTag;
};

/**
 * Arguably deprecated functionality driven by a version.json file
 * injected into the container from the CI build process.
 * This is used to provide version information for the application
 * such as the commit id and the build number.
 * @param staticFolderPath if the app is not built into the `dist/static` folder, we can provide a different path to the static folder.
 * @returns version.json as a JSON object, or an empty object if the file cannot be read.
 */
const getVersionInfo = staticFolderPath => {
  try {
    const versionData = fs__default.default.readFileSync(`dist/${staticFolderPath}/version.json`, 'utf8');
    const versionInfo = JSON.parse(versionData);
    return versionInfo;
  } catch (ex) {
    // We don't need to log this error as it is just noise in the logs
    // when the version.json file is not constructed and injected into 
    // the build container or a development stub included in the project.
    // console.error(`Unable to read from "version.json"`, ex);
    return {};
  }
};

/* eslint-disable no-console */

// Default exception types to add event listeners for
const handleDefaultEvents = ['uncaughtException', 'unhandledRejection'];
const unhandledExceptionHandler = (handleExceptions = handleDefaultEvents) => {
  const exceptionTypes = Array.isArray(handleExceptions) ? handleExceptions : handleExceptions === false ? [] : handleDefaultEvents;
  for (const type of exceptionTypes) {
    process.on(type, err => {
      if (err && err instanceof Error) {
        // Print a message to inform admins and developers the error should not be ignored
        console.log(`${`[contensis-react-base] ❌ ${chalk__default.default.red.bold(`${type} - ${err.message}`)}`}`);
        console.log(chalk__default.default.gray` - you are seeing this because we have tried to prevent the app from completely crashing - you should not ignore this problem`);
        // Log the error to server console
        console.error(err);
      }
    });
  }
};

const logPrefix = '[addHeaders]';
const addStandardHeaders = (state, response, packagejson, groups) => {
  if (state) {
    try {
      const routingSurrogateKeys = selectors.selectSurrogateKeys(state);
      const apiCalls = selectors.selectSsrApiCalls(state);
      const anyApiError = !!apiCalls.find(call => call.statusCode >= 400);

      // Check length of surrogate keys and prevent potential header overflow errors in prod
      // Check for any error set in the page response
      // And check if we have seen any error in any of the Delivery API calls
      // - add `any-update` header that will indiscriminately
      //   invalidate the SSR page cache when any content is updated
      const addAnyUpdateHeader = routingSurrogateKeys.length >= 2000 || response.statusCode >= 400 || anyApiError;
      console.info(`${logPrefix} ${addAnyUpdateHeader ? anyUpdateHeader : routingSurrogateKeys.length} surrogate keys for ${response.req.url}`);
      const surrogateKeys = addAnyUpdateHeader ? anyUpdateHeader : routingSurrogateKeys.join(' ');
      const surrogateKeyHeader = `${packagejson.name}-app ${surrogateKeys}`;
      response.setHeader('surrogate-key', surrogateKeyHeader);
      addVarnishAuthenticationHeaders(state, response, groups);
      response.setHeader('surrogate-control', `max-age=${getCacheDuration(response.statusCode)}`);
    } catch (e) {
      console.info(`${logPrefix} Error adding headers`, e.message);
    }
  }
};
const addVarnishAuthenticationHeaders = (state, response, groups = {}) => {
  if (state) {
    try {
      const stateEntry = selectors.selectRouteEntry(state);
      const project = selectors.selectCurrentProject(state);
      const {
        globalGroups,
        allowedGroups
      } = groups;
      let allGroups = Array.from(globalGroups && globalGroups[project] || {});
      if (stateEntry && selectors.getImmutableOrJS(stateEntry, ['authentication', 'isLoginRequired']) && allowedGroups && allowedGroups[project]) {
        allGroups = [...allGroups, ...allowedGroups[project]];
      }
      response.header('x-contensis-viewer-groups', allGroups.join('|'));
    } catch (e) {
      console.info(`${logPrefix} Error adding authentication header`, e);
    }
  }
};

/**
 * Add assets to templateHTML in the positions represented
 * by replacing specific keys wrapped in handlebars depending
 * on the accessMethod(s) that have been set (or updated)
 * while processing the request
 */
const replaceHtml = ({
  bundleTags = '',
  html = '',
  htmlAttributes = '',
  metadata = '',
  state = '',
  styleTags = '',
  title = '',
  templateHTML = '',
  templateHTMLFragment = '',
  templateHTMLStatic = ''
}, accessMethod) => {
  let responseHTML = '';
  // Serve a blank HTML page with client scripts to load the app in the browser
  if (accessMethod.DYNAMIC) {
    responseHTML = templateHTML.replace('{{TITLE}}', '').replace('{{SEO_CRITICAL_METADATA}}', '').replace('{{CRITICAL_CSS}}', minifyCssString__default.default(styleTags)).replace('{{APP}}', '')
    // .replace('{{LOADABLE_CHUNKS}}', bundleTags)
    .replace('{{REDUX_DATA}}', state);
  }

  // Page fragment served with client scripts and redux data that hydrate the app client side
  else if (accessMethod.FRAGMENT && !accessMethod.STATIC) {
    responseHTML = templateHTMLFragment.replace('{{TITLE}}', title).replace('{{SEO_CRITICAL_METADATA}}', metadata).replace('{{CRITICAL_CSS}}', minifyCssString__default.default(styleTags))
    //.replace('{{APP}}', html)
    // .replace('{{LOADABLE_CHUNKS}}', bundleTags)
    .replace('{{REDUX_DATA}}', state);
  }

  // Full HTML page served statically
  else if (!accessMethod.FRAGMENT && accessMethod.STATIC) {
    responseHTML = templateHTMLStatic.replace('{{TITLE}}', title).replace('{{SEO_CRITICAL_METADATA}}', metadata).replace('{{CRITICAL_CSS}}', minifyCssString__default.default(styleTags))
    //.replace('{{APP}}', html)
    .replace('{{LOADABLE_CHUNKS}}', '');
  }

  // Full HTML page served with client scripts and redux data that hydrate the app client side
  else if (!accessMethod.FRAGMENT && !accessMethod.STATIC) {
    responseHTML = templateHTML.replace('{{TITLE}}', title).replace('{{SEO_CRITICAL_METADATA}}', metadata).replace('{{CRITICAL_CSS}}', styleTags)
    //.replace('{{APP}}', html)
    // .replace('{{LOADABLE_CHUNKS}}', bundleTags)
    .replace('{{REDUX_DATA}}', state);
  }

  // If react-helmet htmlAttributes are being used,
  // replace the html tag with those attributes sepcified
  // e.g. (lang, dir etc.)
  if (htmlAttributes) {
    responseHTML = responseHTML.replace(/<html?.+?>/, `<html ${htmlAttributes}>`);
  }
  responseHTML = html ? responseHTML.replace('{{APP}}', html) : responseHTML;

  // Only replace bundle tags at the very end when we have rendered and are
  // streaming out the HTML "footer"
  if (bundleTags) responseHTML = responseHTML.replace('{{LOADABLE_CHUNKS}}', bundleTags);
  return responseHTML;
};

/**
 * Produce the JSX wrapped in the necessary Providers
 * to render the app in SSR
 * @param ReactApp the JSX to render
 * @param { providers, props, ssrAssets }
 * @returns the final JSX to render decorated with all Provider and App props
 */
const ssrJsxProducer = (ReactApp, {
  providers,
  props
  // ssrAssets,
}) => {
  var _providers$styledComp;
  // Recast ChunkExtractorManager to avoid TS error `Property 'children' does not exist on type...`
  const ChunkExtractor = server$2.ChunkExtractorManager;
  const jsx = /*#__PURE__*/React__default.default.createElement(reactHelmetAsync.HelmetProvider, {
    context: providers.helmet
  }, /*#__PURE__*/React__default.default.createElement(ChunkExtractor, {
    extractor: providers.loadable.extractor
  }, /*#__PURE__*/React__default.default.createElement(reactCookie.CookiesProvider, {
    cookies: providers.cookies
  }, /*#__PURE__*/React__default.default.createElement(reactRedux.Provider, {
    store: providers.redux
  }, /*#__PURE__*/React__default.default.createElement(RouteLoader.HttpContext.Provider, {
    value: providers.httpContext
  }, /*#__PURE__*/React__default.default.createElement(server$3.StaticRouter, {
    location: providers.router.url,
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true
    }
  }, /*#__PURE__*/React__default.default.createElement(SSRContext.SSRContextProvider, {
    accessMethod: providers.ssrContext.accessMethod,
    config: providers.ssrContext.config,
    request: providers.ssrContext.request,
    response: providers.ssrContext.response
    // ssrAssets={ssrAssets}
  }, /*#__PURE__*/React__default.default.createElement(ReactApp, {
    routes: props.routes,
    withEvents: props.withEvents
  }))))))));

  // Wrap the JSX in a StyleSheetManager if a ServerStyleSheet is provided
  return !((_providers$styledComp = providers.styledComponents) !== null && _providers$styledComp !== void 0 && _providers$styledComp.sheet) ? jsx : providers.styledComponents.sheet.collectStyles(jsx);
};

const webApp = (app, ReactApp, config) => {
  const {
    accessTokens,
    stateType = 'js',
    routes,
    withReducers,
    withSagas,
    withEvents,
    packagejson,
    scripts = {},
    staticFolderPath = 'static',
    startupScriptFilename,
    allowedGroups,
    globalGroups,
    disableSsrRedux,
    enableSsrCookies,
    handleResponses,
    handleExceptions = true,
    i18n
  } = config;

  // process locales in static routes for i18n
  const localeRoutes = App.createLocaleRoutes(routes);
  const staticRoutePath = config.staticRoutePath || staticFolderPath;
  let isRenderingJsxToString = config.renderToString || false;
  const bundleData = getBundleData(config, staticRoutePath);
  const attributes = scripts.attributes ? ` ${stringifyAttributes(scripts.attributes)}` : '';
  scripts.startup =
  // We don't need the startup script with SSR in development
  // as globals are baked into the client-side development bundles
  process.env.NODE_ENV === 'development' ? undefined : scripts.startup || startupScriptFilename;
  let responseHandler = handleResponse;
  if (typeof handleResponses === 'function') {
    responseHandler = handleResponses;
    isRenderingJsxToString = true;
  }
  if (handleExceptions !== false) unhandledExceptionHandler(handleExceptions); // Create `process.on` event handlers for unhandled exceptions (Node v15+)

  const versionInfo = getVersionInfo(staticFolderPath);
  app.get('/{*splat}', cookiesMiddleware__default.default(), async (request, response) => {
    /*
     * Do not inject url directly into HTML as it can lead to XSS attacks
     * CWE-79: Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting')
     * CWE-96: Improper Neutralization of Script-Related HTML Tags in a Web Page (Basic XSS)
     * Removed URL encoding as it causes inconsistencies when routes contain encoded characters in SSR
     * e.g. /search?category=sport%20and%20wellbeing becomes /search?category=sport%2520and%2520wellbeing
     * // const url = encodeURI(request.url);
     */
    const url = request.url;
    const matchedStaticRoute = reactRouterDom.matchRoutes(routes.StaticRoutes, request.path);
    const isStaticRoute = matchedStaticRoute && matchedStaticRoute.length > 0;
    if (isStaticRoute) {
      RouteLoader.mergeStaticRoutes(matchedStaticRoute);
    }
    const staticRoute = isStaticRoute ? matchedStaticRoute.pop() || null : null;

    // Allow certain routes to avoid SSR
    const onlyDynamic = staticRoute && staticRoute.route.ssr === false;
    const onlySSR = staticRoute && staticRoute.route.ssrOnly === true;
    const normaliseQs = q => q && q.toLowerCase() === 'true' ? true : false;

    // In server-side blocks world, the hostname requested by the client resides in the x-orig-host header
    // Because of this, we prioritize x-orig-host when setting our hostname
    const hostname = request.headers['x-orig-host'] || request.hostname;

    // Resolved ahead of accessMethod so the access token this response is
    // allowed to carry can force a client-side render. All three only
    // depend on the request.
    const versionStatus = ContensisDeliveryApi.deliveryApi.getServerSideVersionStatus(request);
    const project = App.pickProject(hostname, request.query);
    const resolvedToken = resolveAccessToken(accessTokens, project, versionStatus);
    const deliveryApiConfig = {
      ...DELIVERY_API_CONFIG,
      accessToken: resolvedToken !== null && resolvedToken !== void 0 && resolvedToken.accessToken ? resolvedToken === null || resolvedToken === void 0 ? void 0 : resolvedToken.accessToken :
      // A release uri means the access token is not available in SSR
      // and user must make an auth request to crb-api/auth/access-token to release it client-side
      resolvedToken !== null && resolvedToken !== void 0 && resolvedToken.releaseUri ? '' : DELIVERY_API_CONFIG.accessToken // Fallback classic access token if no other configured
    };

    // Determine functional params from QueryString and set access methods
    const accessMethod = mapJson__default.default(request.query, {
      DYNAMIC: ({
        dynamic
      }) => normaliseQs(dynamic) || onlyDynamic ||
      // No token available to SSR this request - serve the dynamic shell and let
      // the client obtain its own
      !!(resolvedToken !== null && resolvedToken !== void 0 && resolvedToken.releaseUri) && !resolvedToken.accessToken,
      REDUX: ({
        redux
      }) => normaliseQs(redux),
      FRAGMENT: ({
        fragment
      }) => normaliseQs(fragment),
      STATIC: ({
        static: value
      }) => normaliseQs(value) || onlySSR
    });

    // Create a store (with a memory history) from our current url
    const store$1 = await store.createStore(withReducers, {}, App.history({
      initialEntries: [url]
    }), stateType);
    const subsitePath = SSRContext.getSubsitePath(request);
    const subsitePathScript = subsitePath ? `window.subsitePath = ${serialize__default.default(subsitePath)};` : '';

    // Writes the resolved access token, or where to request one, into the page
    const accessTokenHint = accessTokenScript(resolvedToken);

    // The server's login method, written into the page so the client
    // hydrates with the same answer before its bundles load.
    const useIdpHint = `window.USE_IDP = ${selectors.isIdpEnabled()};`;
    console.info(`[webApp] "${request.method} ${request.path}" hostname: ${hostname} versionStatus: ${versionStatus}`);
    store$1.dispatch(version.setVersionStatus(versionStatus));
    store$1.dispatch(version.setVersion(versionInfo.commitRef, versionInfo.buildNo));
    const groups = allowedGroups && allowedGroups[project];
    store$1.dispatch(selectors.setCurrentProject(project, groups, hostname));
    if (i18n) {
      store$1.dispatch(slice.actions.INIT_LOCALES({
        locales: {},
        routes: localeRoutes,
        ...i18n
      }));
    }
    const loadableExtractor = loadableChunkExtractors();

    // CSS Module tags for the chunks this render used — inline or links per
    // `styles.inline`. Call after rendering the JSX: the extractor collects
    // chunks as it renders.
    const cssModuleStyles = () => {
      var _config$styles, _loadableExtractor$mo, _loadableExtractor$mo2;
      return (_config$styles = config.styles) !== null && _config$styles !== void 0 && _config$styles.inline ? loadableExtractor === null || loadableExtractor === void 0 || (_loadableExtractor$mo = loadableExtractor.modern) === null || _loadableExtractor$mo === void 0 ? void 0 : _loadableExtractor$mo.getInlineStyleTags() : loadableExtractor === null || loadableExtractor === void 0 || (_loadableExtractor$mo2 = loadableExtractor.modern) === null || _loadableExtractor$mo2 === void 0 ? void 0 : _loadableExtractor$mo2.getStyleTags();
    };
    const ssrCookies = enableSsrCookies ?
    // these cookies are managed by the cookiesMiddleware and contain listeners
    // when cookies are read or written in ssr can be added to the `set-cookie` response header
    request.universalCookies :
    // this is a stub cookie collection so cookie methods can be used in code
    new CookieHelper_class.Cookies();

    // Track the current statusCode via the response object
    response.status(200);

    // Create the context we will pass to JSX HttpContext.Provider
    // and read back any context props set by the ReactApp
    const context = {};

    // Per-request helmet context object — populated by HelmetProvider during renderToString
    // Using a fresh object per request ensures thread safety under concurrent SSR requests
    const helmetContext = {};

    // Amalgamate all props for the various Providers we wrap the ReactApp with
    const jsxProviderProps = {
      loadable: {
        extractor: loadableExtractor.commonLoadableExtractor
      },
      cookies: ssrCookies,
      helmet: helmetContext,
      redux: store$1,
      httpContext: context,
      router: {
        url
      },
      ssrContext: {
        accessMethod,
        config: deliveryApiConfig,
        request,
        response
      }
    };
    // These are the props we will pass to the ReactApp itself
    const jsxReactAppProps = {
      routes,
      withEvents
    };

    // Get the configured HTML templates provided by the consumer
    const {
      templateHTML = '',
      templateHTMLFragment = '',
      templateHTMLStatic = ''
    } = bundleData.default.templates || bundleData.legacy.templates || {};

    // Serve a blank HTML page with client scripts to load the app in the browser
    if (accessMethod.DYNAMIC) {
      // Dynamic doesn't need sagas
      // or styles, or any split component bundles
      // nor are we streaming responses
      const isDynamicHints = `<script${attributes}>window.isDynamic = true;${subsitePathScript ? ` ${subsitePathScript}` : ''}${accessTokenHint ? ` ${accessTokenHint}` : ''} ${useIdpHint}</script>`;
      const jsx = ssrJsxProducer(ReactApp, {
        providers: jsxProviderProps,
        props: jsxReactAppProps
      });
      server$1.renderToString(jsx);

      // The shell still needs the global/layout CSS: extracted CSS Modules
      // are not carried by the JS bundles, so without these the hydrated
      // page renders unstyled. Per-route chunks load client-side as normal.
      const dynamicStyleTags = await cssModuleStyles();

      // Dynamic page render has only the necessary bundles to start up the app
      // and does not include any react-loadable code-split bundles
      const bundleTags = getBundleTags(loadableExtractor, scripts, staticRoutePath);
      const responseHtmlDynamic = replaceHtml({
        bundleTags,
        state: isDynamicHints,
        styleTags: dynamicStyleTags || '',
        templateHTML,
        templateHTMLFragment
      }, accessMethod);

      // Dynamic pages always return a 200 so we can run
      // the app and serve up all errors inside the client
      response.setHeader('Surrogate-Control', `max-age=${getCacheDuration(200)}`);
      responseHandler(request, response, responseHtmlDynamic);
    }

    // Render the JSX server side and send response as per access method options
    if (!accessMethod.DYNAMIC) {
      store$1.runSaga(App.rootSaga(withSagas)).toPromise().then(async () => {
        var _selectCurrentSearch;
        const reduxState = store$1.getState();
        let clonedState = lodashClean.buildCleaner({
          isArray: lodash.identity,
          isBoolean: lodash.identity,
          isDate: lodash.identity,
          isFunction: lodash.noop,
          isNull: lodash.identity,
          isPlainObject: lodash.identity,
          isString: lodash.identity,
          isUndefined: lodash.noop
        })(sagas.cloneDeep(reduxState));
        // These keys are used for preparing server-side response headers only
        // and are not required in the client at all except for debugging ssr
        if (!((_selectCurrentSearch = selectors.selectCurrentSearch(reduxState)) !== null && _selectCurrentSearch !== void 0 && _selectCurrentSearch.includes('includeApiCalls'))) {
          if (stateType === 'immutable') clonedState = clonedState.deleteIn(['routing', 'apiCalls']).deleteIn(['routing', 'surrogateKeys']);else {
            delete clonedState.routing.apiCalls;
            delete clonedState.routing.surrogateKeys;
          }
        }
        // Reset user state to prevent user details from being cached in SSR
        if (stateType === 'immutable') {
          clonedState = clonedState.delete('user');
        } else delete clonedState.user;
        let serialisedReduxData = serialize__default.default(clonedState);
        if (context.statusCode !== 404) {
          // For a request that returns a redux state object as a response
          if (accessMethod.REDUX) {
            addStandardHeaders(reduxState, response, packagejson, {
              allowedGroups,
              globalGroups
            });
            responseHandler(request, response, serialisedReduxData, 'json');
            return true;
          }
          if (!disableSsrRedux) {
            serialisedReduxData = `<script${attributes}>${subsitePathScript ? `${subsitePathScript} ` : ''}${accessTokenHint ? `${accessTokenHint} ` : ''}${useIdpHint} window.__USE_HYDRATE__ = true; window.REDUX_DATA = ${serialisedReduxData}</script>`;
          } else {
            // No hydrated state, but the page still gets the hints
            serialisedReduxData = `<script${attributes}>${subsitePathScript ? `${subsitePathScript} ` : ''}${accessTokenHint ? `${accessTokenHint} ` : ''}${useIdpHint}</script>${serialisedReduxData}`;
          }
        }

        // Responses
        addStandardHeaders(reduxState, response, packagejson, {
          allowedGroups,
          globalGroups
        });
        const sheet = new styled.ServerStyleSheet();
        const styledJsx = ssrJsxProducer(ReactApp, {
          providers: {
            ...jsxProviderProps,
            styledComponents: {
              sheet
            }
          },
          props: jsxReactAppProps
        });

        // We have to call renderToString() in order for all components to have
        // had chance to set the helmet metadata
        const html = server$1.renderToString(styledJsx);
        // Helmet.renderStatic() has to be called synchronously immediately after calling renderToString()
        // as it is not thread-safe (or specifically scoped to only this request)
        // TODO: deprecate `react-helmet`
        const helmet = reactHelmet.Helmet.renderStatic();

        // helmetContext is populated synchronously by HelmetProvider during renderToString()
        // It is scoped per-request via the helmetContext object, making this thread-safe
        // under concurrent SSR requests (unlike the previous Helmet.renderStatic() global singleton)
        const {
          helmet: helmetAsync
        } = helmetContext;

        // Because we have had to call renderToString() here to reliably gather all helmet metadata
        // We could potentially call sheet.getStyleTags() here too and avoid piping a react-rendered
        // stream to a second stream to inject styled-components CSS

        const htmlAttributes = helmetAsync.htmlAttributes.toString() || helmet.htmlAttributes.toString();
        let title = helmet.title.toString().includes('><') ? helmetAsync.title.toString() : helmet.title.toString();
        const metadata = helmetAsync.meta.toString().concat(helmetAsync.base.toString()).concat(helmetAsync.priority.toString()).concat(helmetAsync.link.toString()).concat(helmetAsync.script.toString()).concat(helmetAsync.noscript.toString()).concat(helmet.meta.toString()).concat(helmet.base.toString()).concat(helmet.link.toString()).concat(helmet.script.toString()).concat(helmet.noscript.toString());
        try {
          // Style tags for CSS Modules from the loadable stats (the app
          // may be built with CSS plugins outside styled-components)
          const moduleStyles = await cssModuleStyles();

          /**
           * Loads all page assets into the provided templateHTML
           *
           * Is callable after the JSX has been rendered, as
           * JSX components may update the context via the
           * HttpContext.Provider which can influence whether
           * we render the page as STATIC or render nothing
           * if the context has requested a redirect
           * */
          const getContextHtml = (isFinal = false, styleTags, renderedJsxMarkup) => {
            if (context.url) {
              response.redirect(context.statusCode || 302, context.url);
              return '';
            }

            // Make the page render statically if there is an error status code
            if ((context.statusCode || 200) >= 404) {
              accessMethod.STATIC = true;
            }
            if (context.statusCode === 404) title = '<title>404 page not found</title>';

            // Set response.status from React StaticRouter
            if (typeof context.statusCode === 'number') response.status(context.statusCode);
            const bundleTags = isFinal ? getBundleTags(loadableExtractor, scripts, staticRoutePath) : '';
            const html = replaceHtml({
              bundleTags,
              html: renderedJsxMarkup,
              htmlAttributes,
              metadata,
              state: serialisedReduxData,
              styleTags: `${styleTags || ''}${moduleStyles || ''}`,
              title,
              templateHTML,
              templateHTMLFragment,
              templateHTMLStatic
            }, accessMethod);
            return html;
          };
          if (isRenderingJsxToString) {
            // We have already (begrudgingly) rendered the JSX to a string above
            // so we can get all of the Helmet metadata out from any rendered component
            // const html = renderToString(styledJsx);
            const styleTags = sheet.getStyleTags();
            const responseHTML = getContextHtml(true, styleTags, html);
            responseHandler(request, response, responseHTML);
          } else {
            renderStream(getContextHtml, styledJsx, request, response, styledComponentsStream(sheet));
          }
        } catch (err) {
          console.info(err.message);
        }
      }).catch(err => {
        // Handle any error that occurred in any of the previous
        // promises in the chain.
        console.info(err);
        response.status(500);
        responseHandler(request, response, `Error occurred: <br />${err.stack} <br />${JSON.stringify(err)}`);
      });

      // If this is removed we don't get the redux state populated
      // with the result of the actions RouteLoader component has dispatched
      server$1.renderToString(ssrJsxProducer(ReactApp, {
        providers: jsxProviderProps,
        props: jsxReactAppProps
      }));
      store$1.close();
    }
  });
};

const app = express__default.default();
const server = http__default.default.createServer(app);
const start = (ReactApp, config, ServerFeatures) => {
  global.PACKAGE_JSON = config.packagejson;
  global.DISABLE_SSR_REDUX = config.disableSsrRedux;
  global.PROXY_DELIVERY_API = config.proxyDeliveryApi;
  global.REVERSE_PROXY_PATHS = Object(config.reverseProxyPaths);
  // Server-side `USE_IDP` (see ServerConfig.useIdp); undefined leaves the
  // startup script's global in charge.
  if (config.useIdp !== undefined) global.USE_IDP = config.useIdp;
  app.disable('x-powered-by');
  // Output some information about the used build/startup configuration
  DisplayStartupConfiguration(config);
  ServerFeatures(app);
  // Registers only when `accessTokens` is configured with `requireLogin` to release
  makeAccessTokenApi(app, config.accessTokens);
  // Set-up local proxy for images from cms, and delivery api requests
  // to save doing rewrites and extra code
  reverseProxies(app, config.reverseProxyPaths);
  staticAssets(app, config);
  webApp(app, ReactApp, config);
  app.on('ready', async () => {
    server.listen(3001, () => {
      console.info(`HTTP server is listening @ port 3001`);
      setTimeout(function () {
        app.emit('app_started');
      }, 500);
    });
    app.on('stop', () => {
      server.close(function () {
        console.info('GoodBye :(');
        process.exit();
      });
    });
  });
};
var internalServer = {
  app,
  apiProxy: deliveryProxy,
  server,
  start
};

exports.ReactApp = App.AppRoot;
exports.DO_NOT_COMMIT_subsiteDebugMiddleware = subsiteDebugMiddleware;
exports.default = internalServer;
exports.linkDepthApi = makeLinkDepthApi;
//# sourceMappingURL=contensis-react-base.js.map
