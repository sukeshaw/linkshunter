"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["taskChooseOrganization"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSignOutContext": () => (/* binding */ useSignOutContext)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");



//#region src/contexts/components/SignOut.ts
const useSignOutContext = () => {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const navigateAfterSignOut = () => navigate(clerk.buildAfterSignOutUrl());
  const navigateAfterMultiSessionSingleSignOutUrl = () => navigate(clerk.buildAfterMultiSessionSingleSignOutUrl());
  return {
    navigateAfterSignOut,
    navigateAfterMultiSessionSingleSignOutUrl,
    afterSignOutUrl: clerk.buildAfterSignOutUrl(),
    afterMultiSessionSingleSignOutUrl: clerk.buildAfterMultiSessionSingleSignOutUrl()
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useMultipleSessions.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useMultipleSessions.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useMultipleSessions": () => (/* binding */ useMultipleSessions)
/* harmony export */ });
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");


//#region src/hooks/useMultipleSessions.ts
const useMultipleSessions = params => {
  const signedInSessions = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)().client.signedInSessions;
  return {
    signedInSessions,
    otherSessions: signedInSessions.filter(s => s.user?.id !== params.user?.id)
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSignOutWithRedirect.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useSignOutWithRedirect.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSignOutWithRedirect": () => (/* binding */ useSignOutWithRedirect)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _router_BaseRouter_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../router/BaseRouter.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/BaseRouter.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/url */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");






//#region src/hooks/useSignOutWithRedirect.ts
const useSignOutWithRedirect = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const {
    resolve,
    basePath
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  return (callback, redirectUrl) => {
    let repairRedirectUrl;
    if (callback && redirectUrl && clerk.isSatellite && typeof window !== "undefined" && window.location) try {
      const target = resolve(redirectUrl);
      if (target.protocol === "https:" && !(0,_router_BaseRouter_js__WEBPACK_IMPORTED_MODULE_3__.isInternalRoute)(target, basePath) && !(0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.isVirtualRouterPath)(target.pathname) && !target.pathname.startsWith("/" + "CLERK-ROUTER/HASH")) repairRedirectUrl = target.href;
    } catch {
      repairRedirectUrl = void 0;
    }
    return repairRedirectUrl ? clerk.signOut(callback, {
      __internal_satelliteSignOutRedirectUrl: repairRedirectUrl
    }) : clerk.signOut(callback);
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-up-tray.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-up-tray.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgArrowUpTray)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/arrow-up-tray.svg
var _path;
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var SvgArrowUpTray = function SvgArrowUpTray(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M2.75 10.75v.5a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2v-.5M8 9.25v-6.5m0 0L4.75 5.964M8 2.75l3.25 3.214"
  })));
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=taskChooseOrganization.chunk.js.map