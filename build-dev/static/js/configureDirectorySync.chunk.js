"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["configureDirectorySync"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/ConfigureDirectorySync.js":
/*!********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/ConfigureDirectorySync.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConfigureDirectorySync": () => (/* binding */ ConfigureDirectorySync)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _ConfigureSSO_ConfigureSSO_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../ConfigureSSO/ConfigureSSO.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/ConfigureSSO.js");
/* harmony import */ var _ConfigureDirectorySyncWizard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./ConfigureDirectorySyncWizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/ConfigureDirectorySyncWizard.js");
/* harmony import */ var _DirectorySyncNavbar_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./DirectorySyncNavbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/DirectorySyncNavbar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/ConfigureDirectorySync/ConfigureDirectorySync.tsx
/**
* Standalone host for the Directory Sync onboarding wizard, mirroring
* ConfigureSSO's shell.
*/
const ConfigureDirectorySyncInternal = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Root, {
    flow: "configureDirectorySync",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_3__.Switch, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_4__.Route, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AuthenticatedContent, {})
      })
    })
  });
};
const AuthenticatedContent = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_5__.withCoreUserGuard)(() => {
  const contentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_6__.ProfileCard.Root, {
    sx: t => ({
      display: "grid",
      gridTemplateColumns: "1fr 3fr",
      height: t.sizes.$176,
      overflow: "hidden"
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_DirectorySyncNavbar_js__WEBPACK_IMPORTED_MODULE_7__.DirectorySyncNavbar, {
      contentRef,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ConfigureSSO_ConfigureSSO_js__WEBPACK_IMPORTED_MODULE_8__.ConfigureSSOProtect, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ConfigureDirectorySyncWizard_js__WEBPACK_IMPORTED_MODULE_9__.ConfigureDirectorySyncWizard, {
          contentRef
        })
      })
    })
  });
});
const ConfigureDirectorySync = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.withCardStateProvider)(ConfigureDirectorySyncInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/DirectorySyncNavbar.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/DirectorySyncNavbar.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DirectorySyncNavbar": () => (/* binding */ DirectorySyncNavbar)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _ConfigureSSO_ConfigureSSONavbar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ConfigureSSO/ConfigureSSONavbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/ConfigureSSONavbar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/ConfigureDirectorySync/DirectorySyncNavbar.tsx
const DirectorySyncNavbar = _ref => {
  let {
    children,
    contentRef
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ConfigureSSO_ConfigureSSONavbar_js__WEBPACK_IMPORTED_MODULE_2__.ConfigureSSONavbar, {
    contentRef,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("configureDirectorySync.navbar.title"),
    children
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js":
/*!**************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useFetch": () => (/* binding */ useFetch)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/useFetch.ts
/**
* Global cache for storing status of fetched resources
*/
let requestCache = /* @__PURE__ */new Map();
/**
* A set to store subscribers in order to notify when the value of a key of `requestCache` changes
*/
const subscribers = /* @__PURE__ */new Set();
const serialize = key => typeof key === "string" ? key : JSON.stringify(key);
const useCache = function (key) {
  let serializer = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : serialize;
  const serializedKey = serializer(key);
  const get = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => requestCache.get(serializedKey), [serializedKey]);
  const set = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(data => {
    requestCache.set(serializedKey, typeof data === "function" ? data(get()) : data);
    subscribers.forEach(callback => callback());
  }, [serializedKey]);
  const clear = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    set({
      isLoading: false,
      isValidating: false,
      data: null,
      error: null,
      cachedAt: void 0
    });
  }, [set]);
  return {
    getCache: get,
    setCache: set,
    subscribeCache: (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(callback => {
      subscribers.add(callback);
      return () => subscribers.delete(callback);
    }, []),
    clearCache: clear
  };
};
/**
* A simple data fetching hook with caching support.
* @param fetcher If fetcher is undefined no action will be performed
* @param params
* @param options
* @param resourceId
*/
const useFetch = (fetcher, params, options, resourceId) => {
  const cacheKey = {
    resourceId,
    params
  };
  const {
    subscribeCache,
    getCache,
    setCache,
    clearCache
  } = useCache(cacheKey);
  const {
    subscribeCache: subscribeRevalidationCounter,
    getCache: getRevalidationCounter,
    setCache: setRevalidationCounter
  } = useCache({
    ...cacheKey,
    rv: true
  });
  const staleTime = options?.staleTime ?? 1e3 * 60 * 2;
  const throttleTime = options?.throttleTime || 0;
  const fetcherRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(fetcher);
  if (throttleTime < 0) throw new Error("ClerkJS: A negative value for `throttleTime` is not allowed ");
  const cached = (0,react__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(subscribeCache, getCache);
  const revalidateCache = (0,react__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(subscribeRevalidationCounter, getRevalidationCounter);
  const revalidate = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    setCache(d => ({
      ...d,
      cachedAt: 0
    }));
    setRevalidationCounter(d => ({
      isLoading: false,
      isValidating: false,
      error: null,
      data: (d?.data || 0) + 1
    }));
  }, [setCache, setRevalidationCounter]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    fetcherRef.current = fetcher;
    const fetcherMissing = !fetcherRef.current;
    const isCacheStale = typeof getCache()?.cachedAt === "undefined" ? true : Date.now() - (getCache()?.cachedAt || 0) >= staleTime;
    const isRequestOnGoing = getCache()?.isValidating ?? false;
    if (fetcherMissing || !isCacheStale || isRequestOnGoing) return;
    const d = performance.now();
    setCache({
      data: getCache()?.data ?? null,
      isLoading: !getCache()?.data,
      isValidating: true,
      error: null
    });
    fetcherRef.current(params).then(result => {
      if (typeof result !== "undefined") {
        const data = Array.isArray(result) ? result : typeof result === "object" ? {
          ...result
        } : result;
        const waitTime = throttleTime - (performance.now() - d);
        setTimeout(() => {
          setCache({
            data,
            isLoading: false,
            isValidating: false,
            error: null,
            cachedAt: Date.now()
          });
          options?.onSuccess?.(data);
        }, waitTime);
      }
    }).catch(e => {
      setCache({
        data: getCache()?.data ?? null,
        isLoading: false,
        isValidating: false,
        error: e,
        cachedAt: Date.now()
      });
      if (e) options?.onError?.(e);
    });
  }, [serialize(params), setCache, getCache, revalidateCache]);
  return {
    ...cached,
    setCache,
    invalidate: clearCache,
    revalidate
  };
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=configureDirectorySync.chunk.js.map