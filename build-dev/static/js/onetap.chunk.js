"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["onetap"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/redirectUrls.mjs":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/redirectUrls.mjs ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RedirectUrls": () => (/* binding */ RedirectUrls)
/* harmony export */ });
/* harmony import */ var _underscore_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../underscore.mjs */ "./node_modules/@clerk/shared/dist/underscore.mjs");
/* harmony import */ var _object_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../object.mjs */ "./node_modules/@clerk/shared/dist/object.mjs");
/* harmony import */ var _url_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./url.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");




//#region src/internal/clerk-js/redirectUrls.ts
var RedirectUrls = class RedirectUrls {
  static keys = ["signInForceRedirectUrl", "signInFallbackRedirectUrl", "signUpForceRedirectUrl", "signUpFallbackRedirectUrl", "redirectUrl"];
  static preserved = ["redirectUrl"];
  options;
  fromOptions;
  fromProps;
  fromSearchParams;
  mode;
  constructor(options) {
    let props = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    let searchParams = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    let mode = arguments.length > 3 ? arguments[3] : undefined;
    this.options = options;
    this.fromOptions = this.#parse(options || {});
    this.fromProps = this.#parse(props || {});
    this.fromSearchParams = this.#parseSearchParams(searchParams || {});
    this.mode = mode;
  }
  getAfterSignInUrl() {
    return this.#getRedirectUrl("signIn");
  }
  getAfterSignUpUrl() {
    return this.#getRedirectUrl("signUp");
  }
  getPreservedSearchParams() {
    return this.#toSearchParams(this.#flattenPreserved());
  }
  toSearchParams() {
    return this.#toSearchParams(this.#flattenAll());
  }
  #toSearchParams(obj) {
    const camelCased = Object.fromEntries(Object.entries(obj).map(_ref => {
      let [key, value] = _ref;
      return [(0,_underscore_mjs__WEBPACK_IMPORTED_MODULE_0__.camelToSnake)(key), value];
    }));
    return new URLSearchParams((0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.removeUndefined)(camelCased));
  }
  #flattenPreserved() {
    return Object.fromEntries(Object.entries({
      ...this.fromSearchParams
    }).filter(_ref2 => {
      let [key] = _ref2;
      return RedirectUrls.preserved.includes(key);
    }));
  }
  #flattenAll() {
    const signUpForceRedirectUrl = this.fromSearchParams.signUpForceRedirectUrl || this.fromProps.signUpForceRedirectUrl || this.fromOptions.signUpForceRedirectUrl;
    const signUpFallbackRedirectUrl = this.fromSearchParams.signUpFallbackRedirectUrl || this.fromProps.signUpFallbackRedirectUrl || this.fromOptions.signUpFallbackRedirectUrl;
    const signInForceRedirectUrl = this.fromSearchParams.signInForceRedirectUrl || this.fromProps.signInForceRedirectUrl || this.fromOptions.signInForceRedirectUrl;
    const res = {
      signUpForceRedirectUrl,
      signUpFallbackRedirectUrl,
      signInFallbackRedirectUrl: this.fromSearchParams.signInFallbackRedirectUrl || this.fromProps.signInFallbackRedirectUrl || this.fromOptions.signInFallbackRedirectUrl,
      signInForceRedirectUrl,
      redirectUrl: this.fromSearchParams.redirectUrl || this.fromProps.redirectUrl
    };
    if (signUpForceRedirectUrl) delete res.signUpFallbackRedirectUrl;
    if (signInForceRedirectUrl) delete res.signInFallbackRedirectUrl;
    return res;
  }
  #getRedirectUrl(prefix) {
    const forceKey = `${prefix}ForceRedirectUrl`;
    const fallbackKey = `${prefix}FallbackRedirectUrl`;
    let result;
    result = this.fromSearchParams[forceKey] || this.fromProps[forceKey] || this.fromOptions[forceKey];
    result ||= this.fromSearchParams.redirectUrl;
    result ||= this.fromSearchParams[fallbackKey] || this.fromProps[fallbackKey] || this.fromOptions[fallbackKey];
    if (!result && this.mode === "modal") return window.location.href;
    return result || "/";
  }
  #parse(obj) {
    const res = {};
    RedirectUrls.keys.forEach(key => {
      res[key] = obj[key];
    });
    return (0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.applyFunctionToObj)(this.#filterRedirects(this.#toAbsoluteUrls((0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.filterProps)(res, Boolean))), val => val.toString());
  }
  #parseSearchParams(obj) {
    const res = {};
    RedirectUrls.keys.forEach(key => {
      if (obj instanceof URLSearchParams) res[key] = obj.get((0,_underscore_mjs__WEBPACK_IMPORTED_MODULE_0__.camelToSnake)(key));else res[key] = obj[(0,_underscore_mjs__WEBPACK_IMPORTED_MODULE_0__.camelToSnake)(key)];
    });
    return (0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.applyFunctionToObj)(this.#filterRedirects(this.#toAbsoluteUrls((0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.filterProps)(res, Boolean))), val => val.toString());
  }
  #toAbsoluteUrls(obj) {
    return (0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.applyFunctionToObj)(obj, url => (0,_url_mjs__WEBPACK_IMPORTED_MODULE_2__.relativeToAbsoluteUrl)(url, window.location.origin));
  }
  #filterRedirects = obj => {
    return (0,_object_mjs__WEBPACK_IMPORTED_MODULE_1__.filterProps)(obj, (0,_url_mjs__WEBPACK_IMPORTED_MODULE_2__.isAllowedRedirect)(this.options?.allowedRedirectOrigins, window.location.origin));
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/object.mjs":
/*!****************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/object.mjs ***!
  \****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "applyFunctionToObj": () => (/* binding */ applyFunctionToObj),
/* harmony export */   "filterProps": () => (/* binding */ filterProps),
/* harmony export */   "removeUndefined": () => (/* binding */ removeUndefined),
/* harmony export */   "without": () => (/* binding */ without)
/* harmony export */ });
//#region src/object.ts
const without = function (obj) {
  const copy = {
    ...obj
  };
  for (var _len = arguments.length, props = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    props[_key - 1] = arguments[_key];
  }
  for (const prop of props) delete copy[prop];
  return copy;
};
const removeUndefined = obj => {
  return Object.entries(obj).reduce((acc, _ref) => {
    let [key, value] = _ref;
    if (value !== void 0 && value !== null) acc[key] = value;
    return acc;
  }, {});
};
const applyFunctionToObj = (obj, fn) => {
  const result = {};
  for (const key in obj) result[key] = fn(obj[key], key);
  return result;
};
const filterProps = (obj, filter) => {
  const result = {};
  for (const key in obj) if (obj[key] && filter(obj[key])) result[key] = obj[key];
  return result;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/GoogleOneTap/index.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/GoogleOneTap/index.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OneTap": () => (/* binding */ OneTap)
/* harmony export */ });
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/CoreSessionContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _one_tap_start_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./one-tap-start.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/GoogleOneTap/one-tap-start.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/components/GoogleOneTap/index.tsx
function OneTapRoutes() {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_2__.Route, {
    path: "one-tap",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Root, {
      flow: "oneTap",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_4__.Switch, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_2__.Route, {
          index: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_one_tap_start_js__WEBPACK_IMPORTED_MODULE_5__.OneTapStart, {})
        })
      })
    })
  });
}
OneTapRoutes.displayName = "OneTap";
const OneTap = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_6__.withCoreSessionSwitchGuard)(OneTapRoutes);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/GoogleOneTap/one-tap-start.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/GoogleOneTap/one-tap-start.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OneTapStart": () => (/* binding */ OneTapStart)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _contexts_components_GoogleOneTap_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/GoogleOneTap.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/GoogleOneTap.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");









//#region src/components/GoogleOneTap/one-tap-start.tsx
function OneTapStartInternal() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const environment = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const isPromptedRef = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  (0,_contexts_components_GoogleOneTap_js__WEBPACK_IMPORTED_MODULE_5__.useGoogleOneTapContext)();
  const environmentClientID = environment.displayConfig.googleOneTapClientId;
  const shouldLoadGIS = !user?.id && !!environmentClientID;
  async function initializeGIS() {
    (0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkUnsupportedEnvironmentWarning)("Google Identity Services");
  }
  /**
  * Prevent GIS from initializing multiple times
  */
  const {
    data: initializedGoogle
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_6__.useFetch)(shouldLoadGIS ? initializeGIS : void 0, "google-identity-services-script");
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (initializedGoogle && !user?.id && !isPromptedRef.current) {
      initializedGoogle.accounts.id.prompt(notification => {
        if (notification.getMomentType() === "skipped") clerk.closeGoogleOneTap();
      });
      isPromptedRef.current = true;
    }
  }, [clerk, initializedGoogle, user?.id]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    return () => {
      if (initializedGoogle && isPromptedRef.current) {
        isPromptedRef.current = false;
        initializedGoogle.accounts.id.cancel();
      }
    };
  }, [initializedGoogle]);
  return null;
}
const OneTapStart = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.withCardStateProvider)(OneTapStartInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withCoreSessionSwitchGuard": () => (/* binding */ withCoreSessionSwitchGuard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/contexts/CoreSessionContext.tsx
function withCoreSessionSwitchGuard(Component) {
  const Hoc = props => {
    /**
    * Avoid simply checking if session is falsy, checking against undefined is preferable as it means that clerk has not loaded yet
    */
    if (typeof (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useSessionBase)() === "undefined") return null;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Component, {
      ...props
    });
  };
  const displayName = Component.displayName || Component.name || "Component";
  Component.displayName = displayName;
  Hoc.displayName = displayName;
  return Hoc;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/GoogleOneTap.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/GoogleOneTap.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "GoogleOneTapContext": () => (/* binding */ GoogleOneTapContext),
/* harmony export */   "useGoogleOneTapContext": () => (/* binding */ useGoogleOneTapContext)
/* harmony export */ });
/* harmony import */ var _OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../OptionsContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/OptionsContext.js");
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/url */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_redirectUrls__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/redirectUrls */ "./node_modules/@clerk/shared/dist/internal/clerk-js/redirectUrls.mjs");







//#region src/contexts/components/GoogleOneTap.ts
const GoogleOneTapContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useGoogleOneTapContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(GoogleOneTapContext);
  const options = (0,_OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__.useOptions)();
  const {
    displayConfig
  } = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)();
  const {
    queryParams
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
  if (!context || context.componentName !== "GoogleOneTap") throw new Error("Clerk: useGoogleOneTapContext called outside GoogleOneTap.");
  const {
    componentName,
    ...ctx
  } = context;
  const generateCallbackUrls = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(returnBackUrl => {
    const redirectUrls = new _clerk_shared_internal_clerk_js_redirectUrls__WEBPACK_IMPORTED_MODULE_2__.RedirectUrls(options, {
      ...ctx,
      signInFallbackRedirectUrl: returnBackUrl,
      signUpFallbackRedirectUrl: returnBackUrl
    }, queryParams);
    let signUpUrl = options.signUpUrl || displayConfig.signUpUrl;
    let signInUrl = options.signInUrl || displayConfig.signInUrl;
    const preservedParams = redirectUrls.getPreservedSearchParams();
    signInUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signInUrl,
      hashSearchParams: [queryParams, preservedParams]
    }, {
      stringify: true
    });
    signUpUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signUpUrl,
      hashSearchParams: [queryParams, preservedParams]
    }, {
      stringify: true
    });
    const signInForceRedirectUrl = redirectUrls.getAfterSignInUrl();
    const signUpForceRedirectUrl = redirectUrls.getAfterSignUpUrl();
    const signUpContinueUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signUpUrl,
      hashPath: "/continue",
      hashSearch: new URLSearchParams({
        sign_up_force_redirect_url: signUpForceRedirectUrl
      }).toString()
    }, {
      stringify: true
    });
    const firstFactorUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signInUrl,
      hashPath: "/factor-one",
      hashSearch: new URLSearchParams({
        sign_in_force_redirect_url: signInForceRedirectUrl
      }).toString()
    }, {
      stringify: true
    });
    const secondFactorUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signInUrl,
      hashPath: "/factor-two",
      hashSearch: new URLSearchParams({
        sign_in_force_redirect_url: signInForceRedirectUrl
      }).toString()
    }, {
      stringify: true
    });
    const signInProtectCheckUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signInUrl,
      hashPath: "/protect-check"
    }, {
      stringify: true
    });
    const signUpProtectCheckUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
      base: signUpUrl,
      hashPath: "/protect-check"
    }, {
      stringify: true
    });
    return {
      signInUrl,
      signUpUrl,
      firstFactorUrl,
      secondFactorUrl,
      continueSignUpUrl: signUpContinueUrl,
      signInProtectCheckUrl,
      signUpProtectCheckUrl,
      signInForceRedirectUrl,
      signUpForceRedirectUrl
    };
  }, [ctx, displayConfig.signInUrl, displayConfig.signUpUrl, options, queryParams]);
  return {
    ...ctx,
    componentName,
    generateCallbackUrls
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Flow": () => (/* binding */ Flow)
/* harmony export */ });
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _classGeneration_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./classGeneration.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/classGeneration.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../elements/InvisibleRootBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/customizables/Flow.tsx
const Root = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow: props.flow,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__.InvisibleRootBox, {
        elementDescriptor: _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.rootBox,
        className: (0,_classGeneration_js__WEBPACK_IMPORTED_MODULE_6__.generateFlowClassname)(props),
        ...props
      })
    })
  });
};
const Part = props => {
  const {
    flow
  } = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useFlowMetadata)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow,
    part: props.part,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: props.children
    })
  });
};
const Flow = {
  Root,
  Part
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InvisibleRootBox": () => (/* binding */ InvisibleRootBox)
/* harmony export */ });
/* harmony import */ var _customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/makeCustomizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/makeCustomizable.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/InvisibleRootBox.tsx
const _InvisibleRootBox = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const [showSpan, setShowSpan] = react__WEBPACK_IMPORTED_MODULE_0__.useState(true);
  const parentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    if (showSpan) setShowSpan(false);
    parent.setAttribute("class", props.className);
    if ("isFlowReady" in props) parent.setAttribute("data-component-status", props.isFlowReady ? "ready" : "awaiting-data");
  }, [props.className, props.isFlowReady]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [props.children, showSpan && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      ref: el => parentRef.current = el ? el.parentElement : parentRef.current,
      "aria-hidden": true,
      style: {
        display: "none"
      }
    })]
  });
});
const InvisibleRootBox = (0,_customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__.makeCustomizable)(_InvisibleRootBox, {
  defaultStyles: t => ({
    boxSizing: "border-box",
    width: "fit-content",
    fontFamily: t.fonts.$main,
    fontStyle: t.fontStyles.$normal
  })
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CardStateProvider": () => (/* binding */ CardStateProvider),
/* harmony export */   "FlowMetadataProvider": () => (/* binding */ FlowMetadataProvider),
/* harmony export */   "useCardState": () => (/* binding */ useCardState),
/* harmony export */   "useFlowMetadata": () => (/* binding */ useFlowMetadata),
/* harmony export */   "withCardStateProvider": () => (/* binding */ withCardStateProvider),
/* harmony export */   "withFloatingTree": () => (/* binding */ withFloatingTree)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");







//#region src/elements/contexts/index.tsx
const [CardStateCtx, _useCardState] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("CardState");
const CardStateProvider = props => {
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const [state, setState] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => {
    const lastError = window?.Clerk?.__internal_last_error || void 0;
    return {
      status: "idle",
      metadata: void 0,
      error: translateError(lastError),
      rawError: lastError
    };
  });
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    const error = window?.Clerk?.__internal_last_error;
    if (error) setState(s => ({
      ...s,
      error: translateError(error),
      rawError: error
    }));
  }, [translateError, setState, router.currentPath]);
  const value = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: {
      state,
      setState
    }
  }), [state, setState]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CardStateCtx.Provider, {
    value,
    children: props.children
  });
};
const useCardState = () => {
  const {
    state,
    setState
  } = _useCardState();
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const setIdle = metadata => setState(s => ({
    ...s,
    status: "idle",
    metadata
  }));
  const setError = metadata => setState(s => ({
    ...s,
    error: translateError(metadata),
    rawError: metadata || void 0
  }));
  const setLoading = metadata => setState(s => ({
    ...s,
    status: "loading",
    metadata
  }));
  const runAsync = async (cb, metadata) => {
    setLoading(metadata);
    return (typeof cb === "function" ? cb() : cb).then(res => {
      return res;
    }).finally(() => setIdle(metadata));
  };
  return {
    setIdle,
    setError,
    setLoading,
    runAsync,
    loadingMetadata: state.status === "loading" ? state.metadata : void 0,
    error: state.error ? state.error : void 0,
    rawError: state.rawError,
    isLoading: state.status === "loading",
    isIdle: state.status === "idle",
    state
  };
};
const withCardStateProvider = Component => {
  return props => {
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CardStateProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
        ...props
      })
    });
  };
};
const [FlowMetadataCtx, useFlowMetadata] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("FlowMetadata");
const FlowMetadataProvider = props => {
  const {
    flow,
    part
  } = props;
  const value = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: props
  }), [flow, part]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(FlowMetadataCtx.Provider, {
    value,
    children: props.children
  });
};
const withFloatingTree = Component => {
  return props => {
    if ((0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_5__.useFloatingParentNodeId)() == null) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_5__.FloatingTree, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
        ...props
      })
    });
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
      ...props
    });
  };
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RouteContext": () => (/* binding */ RouteContext),
/* harmony export */   "useRouter": () => (/* binding */ useRouter)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/router/RouteContext.tsx
const RouteContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
RouteContext.displayName = "RouteContext";
const useRouter = () => {
  const ctx = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  if (!ctx) throw new Error("useRouter called while Router is null");
  return ctx;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Switch": () => (/* binding */ Switch)
/* harmony export */ });
/* harmony import */ var _RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _Route_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/router/Switch.tsx
function assertRoute(v) {
  return !!v && react__WEBPACK_IMPORTED_MODULE_0__.isValidElement(v) && typeof v === "object" && v.type === _Route_js__WEBPACK_IMPORTED_MODULE_1__.Route;
}
function Switch(_ref) {
  let {
    children
  } = _ref;
  const router = (0,_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  let node = null;
  react__WEBPACK_IMPORTED_MODULE_0__.Children.forEach(children, child => {
    if (node || !assertRoute(child)) return;
    const {
      index,
      path
    } = child.props;
    if (!index && !path || router.matches(path, index)) node = child;
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
    children: node
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InternalThemeProvider": () => (/* binding */ InternalThemeProvider)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-element-c39617d8.browser.esm.js");





//#region src/styledSystem/InternalThemeProvider.tsx
const InternalThemeProvider = props => {
  const {
    parsedInternalTheme
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.a, {
    theme: parsedInternalTheme,
    children: props.children
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=onetap.chunk.js.map