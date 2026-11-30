"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["impersonationfab"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getFullName": () => (/* binding */ getFullName),
/* harmony export */   "getIdentifier": () => (/* binding */ getIdentifier),
/* harmony export */   "getInitials": () => (/* binding */ getInitials)
/* harmony export */ });
//#region src/internal/clerk-js/user.ts
const getFullName = _ref => {
  let {
    firstName,
    lastName,
    name
  } = _ref;
  return name || [firstName, lastName].join(" ").trim() || "";
};
const getInitials = _ref2 => {
  let {
    firstName,
    lastName,
    name
  } = _ref2;
  return [(firstName || "")[0], (lastName || "")[0]].join("").trim() || (name || "")[0];
};
const getIdentifier = user => {
  if (user.username) return user.username;
  if (user.primaryEmailAddress) return user.primaryEmailAddress.emailAddress;
  if (user.primaryPhoneNumber) return user.primaryPhoneNumber.phoneNumber;
  if (user.primaryWeb3Wallet) return user.primaryWeb3Wallet.web3Wallet;
  return "";
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ImpersonationFab/index.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ImpersonationFab/index.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ImpersonationFab": () => (/* binding */ ImpersonationFab)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../hooks/usePrefersReducedMotion.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js");
/* harmony import */ var _icons_eye_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../icons/eye.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/eye.js");
/* harmony import */ var _contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/SignOut.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _hooks_useSignOutWithRedirect_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/useSignOutWithRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSignOutWithRedirect.js");
/* harmony import */ var _elements_Portal_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Portal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js");
/* harmony import */ var _hooks_useDragGesture_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../hooks/useDragGesture.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js");
/* harmony import */ var _hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useMultipleSessions.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useMultipleSessions.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/user */ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs");




















//#region src/components/ImpersonationFab/index.tsx
const EyeCircle = _ref => {
  let {
    width,
    height,
    ...props
  } = _ref;
  const {
    sx,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.impersonationFabIconContainer,
    center: true,
    sx: [t => ({
      width,
      height,
      backgroundColor: t.colors.$danger500,
      borderRadius: t.radii.$circle
    }), sx],
    ...rest,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Icon, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.impersonationFabIcon,
      icon: _icons_eye_js__WEBPACK_IMPORTED_MODULE_6__["default"],
      sx: t => ({
        color: t.colors.$white
      }),
      size: "lg"
    })
  });
};
const FabContent = _ref2 => {
  let {
    title,
    signOutText
  } = _ref2;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    signOut
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    otherSessions
  } = (0,_hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_7__.useMultipleSessions)({
    user
  });
  const {
    afterSignOutUrl,
    navigateAfterSignOut,
    navigateAfterMultiSessionSingleSignOutUrl
  } = (0,_contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_8__.useSignOutContext)();
  const signOutWithRedirect = (0,_hooks_useSignOutWithRedirect_js__WEBPACK_IMPORTED_MODULE_9__.useSignOutWithRedirect)();
  const handleSignOutSessionClicked = session => () => {
    if (otherSessions.length === 0) return signOutWithRedirect(navigateAfterSignOut, afterSignOutUrl);
    return signOut(navigateAfterMultiSessionSingleSignOutUrl, {
      sessionId: session.id
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
    sx: t => ({
      width: "100%",
      paddingInlineStart: t.sizes.$4,
      paddingInlineEnd: t.sizes.$6,
      whiteSpace: "nowrap"
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
      colorScheme: "secondary",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.impersonationFabTitle,
      variant: "buttonLarge",
      truncate: true,
      localizationKey: title
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Link, {
      variant: "buttonLarge",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.impersonationFabActionLink,
      sx: t => ({
        alignSelf: "flex-start",
        color: t.colors.$primary500,
        ":hover": {
          cursor: "pointer"
        }
      }),
      localizationKey: signOutText,
      onClick: handleSignOutSessionClicked(session)
    })]
  });
};
const ImpersonationFabInternal = () => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_10__.useLocalizations)();
  const {
    parsedInternalTheme
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_11__.useAppearance)();
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const prefersReducedMotion = (0,_hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_12__.usePrefersReducedMotion)();
  const actor = session?.actor;
  const agent = session?.agent;
  const isImpersonating = !!actor && !agent;
  const eyeWidth = parsedInternalTheme.sizes.$16;
  const eyeHeight = eyeWidth;
  const topProperty = "--cl-impersonation-fab-top";
  const rightProperty = "--cl-impersonation-fab-right";
  const defaultTop = 109;
  const defaultRight = 23;
  const viewportInset = 20;
  const handleResize = () => {
    const current = containerRef.current;
    if (!current) return;
    const offsetRight = window.innerWidth - current.offsetLeft - current.offsetWidth;
    const offsetBottom = window.innerHeight - current.offsetTop - current.offsetHeight;
    if ([current.offsetLeft, offsetRight, current.offsetTop, offsetBottom].some(o => o < 0)) {
      document.documentElement.style.setProperty(rightProperty, `${defaultRight}px`);
      document.documentElement.style.setProperty(topProperty, `${defaultTop}px`);
    }
  };
  const settleIntoViewport = () => {
    const current = containerRef.current;
    if (!current) return;
    const bounds = current.getBoundingClientRect();
    const from = {
      top: bounds.top,
      offsetRight: window.innerWidth - bounds.right
    };
    const to = {
      top: Math.min(Math.max(from.top, viewportInset), window.innerHeight - bounds.height - viewportInset),
      offsetRight: Math.min(Math.max(from.offsetRight, viewportInset), window.innerWidth - bounds.width - viewportInset)
    };
    if (from.top === to.top && from.offsetRight === to.offsetRight) return;
    document.documentElement.style.setProperty(rightProperty, `${to.offsetRight}px`);
    document.documentElement.style.setProperty(topProperty, `${to.top}px`);
    if (!prefersReducedMotion) current.animate([{
      top: `${from.top}px`,
      right: `${from.offsetRight}px`
    }, {
      top: `${to.top}px`,
      right: `${to.offsetRight}px`
    }], {
      duration: 350,
      easing: "cubic-bezier(0.34, 1.2, 0.64, 1)"
    });
  };
  const dragStart = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const onPointerDown = (0,_hooks_useDragGesture_js__WEBPACK_IMPORTED_MODULE_13__.useDragGesture)({
    onDragStart: () => {
      const bounds = containerRef.current?.getBoundingClientRect();
      dragStart.current = bounds ? {
        top: bounds.top,
        offsetRight: window.innerWidth - bounds.right
      } : null;
    },
    onDrag: _ref3 => {
      let {
        x,
        y
      } = _ref3;
      if (!dragStart.current) return;
      document.documentElement.style.setProperty(rightProperty, `${dragStart.current.offsetRight - x}px`);
      document.documentElement.style.setProperty(topProperty, `${dragStart.current.top + y}px`);
    },
    onDragEnd: settleIntoViewport
  });
  const repositionFabOnResize = () => {
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(repositionFabOnResize, []);
  if (!isImpersonating || !session.user) return null;
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("impersonationFab.title", {
    identifier: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_2__.getFullName)(session.user) || (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_2__.getIdentifier)(session.user)
  });
  const titleLength = t(title).length;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Portal_js__WEBPACK_IMPORTED_MODULE_15__.Portal, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      ref: containerRef,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.impersonationFab,
      onPointerDown,
      align: "center",
      sx: t => ({
        touchAction: "none",
        position: "fixed",
        overflow: "hidden",
        top: `var(${topProperty}, ${defaultTop}px)`,
        right: `var(${rightProperty}, ${defaultRight}px)`,
        zIndex: t.zIndices.$fab,
        boxShadow: t.shadows.$fabShadow,
        borderRadius: t.radii.$halfHeight,
        backgroundColor: t.colors.$colorBackground,
        fontFamily: t.fonts.$main,
        ":hover": {
          cursor: "grab"
        },
        ":hover #cl-impersonationText": {
          transition: `max-width ${t.transitionDuration.$slowest} ease, opacity ${t.transitionDuration.$slower} ease ${t.transitionDuration.$slowest}`,
          maxWidth: `min(calc(50vw - ${eyeWidth} - 2 * ${defaultRight}px), ${titleLength}ch)`,
          [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_16__.mqu.md]: {
            maxWidth: `min(calc(100vw - ${eyeWidth} - 2 * ${defaultRight}px), ${titleLength}ch)`
          },
          opacity: 1
        },
        ":hover #cl-impersonationEye": {
          transform: "rotate(-180deg)"
        }
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EyeCircle, {
        id: "cl-impersonationEye",
        width: eyeWidth,
        height: eyeHeight,
        sx: t => ({
          transition: `transform ${t.transitionDuration.$slowest} ease`
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
        id: "cl-impersonationText",
        sx: t => ({
          transition: `max-width ${t.transitionDuration.$slowest} ease, opacity ${t.transitionDuration.$fast} ease`,
          maxWidth: "0px",
          opacity: 0
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(FabContent, {
          title,
          signOutText: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("impersonationFab.action__signOut")
        })
      })]
    })
  });
};
const ImpersonationFab = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_17__.withCoreUserGuard)(() => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_18__.InternalThemeProvider, {
  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ImpersonationFabInternal, {})
}));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withCoreUserGuard": () => (/* binding */ withCoreUserGuard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/contexts/CoreUserContext.tsx
function withCoreUserGuard(Component) {
  const Hoc = props => {
    if (!(0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useUserBase)()) return null;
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Portal": () => (/* binding */ Portal)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");



//#region src/elements/Portal.tsx
const Portal = props => {
  const elRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(document.createElement("div"));
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    document.body.appendChild(elRef.current);
    return () => {
      document.body.removeChild(elRef.current);
    };
  }, []);
  return (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(props.children, elRef.current);
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useDragGesture": () => (/* binding */ useDragGesture)
/* harmony export */ });
/* harmony import */ var _clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/utils */ "./node_modules/@clerk/shared/dist/utils/index.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");



//#region src/hooks/useDragGesture.ts
const DRAG_THRESHOLD = 5;
let activeDrags = 0;
let originalSelection;
const useDragGesture = _ref => {
  let {
    onDragStart,
    onDrag,
    onDragEnd,
    onDragCancel
  } = _ref;
  const endGesture = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(_clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__.noop);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => () => endGesture.current(), []);
  const onPointerDown = e => {
    if (e.button !== 0 || e.target instanceof Element && e.target.closest("a")) return;
    endGesture.current();
    const element = e.currentTarget;
    const bodyStyle = document.body.style;
    const {
      pointerId
    } = e;
    const originX = e.clientX;
    const originY = e.clientY;
    let dragging = false;
    const onPointerMove = moveEvent => {
      if (moveEvent.pointerId !== pointerId) return;
      const x = moveEvent.clientX - originX;
      const y = moveEvent.clientY - originY;
      if (!dragging) {
        if (x * x + y * y < DRAG_THRESHOLD * DRAG_THRESHOLD) return;
        element.setPointerCapture(pointerId);
        dragging = true;
        if (++activeDrags === 1) {
          originalSelection = {
            userSelect: bodyStyle.userSelect,
            webkitUserSelect: bodyStyle.webkitUserSelect
          };
          bodyStyle.userSelect = bodyStyle.webkitUserSelect = "none";
        }
        onDragStart?.();
      }
      onDrag({
        x,
        y
      });
    };
    const end = endEvent => {
      if (endEvent && endEvent.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      endGesture.current = _clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__.noop;
      if (!dragging) return;
      dragging = false;
      if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
      if (--activeDrags === 0) Object.assign(bodyStyle, originalSelection);
      (endEvent && endEvent.type === "pointerup" ? onDragEnd : onDragCancel || onDragEnd)?.();
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    endGesture.current = end;
  };
  return onPointerDown;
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "usePrefersReducedMotion": () => (/* binding */ usePrefersReducedMotion)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/usePrefersReducedMotion.ts
const mediaQueryNoPreference = "(prefers-reduced-motion: no-preference)";
function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => typeof window === "undefined" || !window.matchMedia(mediaQueryNoPreference).matches);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const mediaQueryList = window.matchMedia(mediaQueryNoPreference);
    const listener = () => {
      setPrefersReducedMotion(!mediaQueryList.matches);
    };
    listener();
    if ("addEventListener" in mediaQueryList) {
      mediaQueryList.addEventListener("change", listener);
      return () => mediaQueryList.removeEventListener("change", listener);
    }
    mediaQueryList.addListener(listener);
    return () => mediaQueryList.removeListener(listener);
  }, []);
  return prefersReducedMotion;
}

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/eye.js":
/*!*********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/eye.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgEye)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/eye.svg
var _path, _path2;
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var SvgEye = function SvgEye(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M13.75 8c0 .5-1.55 4.75-5.75 4.75S2.25 8.5 2.25 8 3.8 3.25 8 3.25 13.75 7.5 13.75 8"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M9.25 8a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/router/BaseRouter.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/router/BaseRouter.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BaseRouter": () => (/* binding */ BaseRouter),
/* harmony export */   "isInternalRoute": () => (/* binding */ isInternalRoute)
/* harmony export */ });
/* harmony import */ var _RouteContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _newPaths_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./newPaths.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/newPaths.js");
/* harmony import */ var _pathToRegexp_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./pathToRegexp.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/pathToRegexp.js");
/* harmony import */ var _Route_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/url */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_querystring__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/querystring */ "./node_modules/@clerk/shared/dist/internal/clerk-js/querystring.mjs");
/* harmony import */ var _clerk_shared_url__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @clerk/shared/url */ "./node_modules/@clerk/shared/dist/url.mjs");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");












//#region src/router/BaseRouter.tsx
const isWindowRefreshEvent = event => {
  return event !== "pushstate" && event !== "replacestate";
};
const eventToNavigationType = {
  popstate: "traverse",
  pushstate: "push",
  replacestate: "replace"
};
const pushStateSubscribers = /* @__PURE__ */new Set();
const replaceStateSubscribers = /* @__PURE__ */new Set();
let originalPushState = null;
let originalReplaceState = null;
function ensurePushStatePatched() {
  if (originalPushState) return;
  const original = history.pushState.bind(history);
  originalPushState = original;
  history.pushState = function () {
    original(...arguments);
    pushStateSubscribers.forEach(fn => fn());
  };
}
function ensureReplaceStatePatched() {
  if (originalReplaceState) return;
  const original = history.replaceState.bind(history);
  originalReplaceState = original;
  history.replaceState = function () {
    original(...arguments);
    replaceStateSubscribers.forEach(fn => fn());
  };
}
/**
* Observes history changes so the router's internal state stays in sync
* with the URL. Uses the Navigation API when available, falling back to
* monkey-patching history.pushState/replaceState plus native window events.
*
* Note: `events` should be a stable array reference to avoid
* re-subscribing on every render.
*/
function useHistoryChangeObserver(events, callback) {
  const callbackRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(callback);
  callbackRef.current = callback;
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (!events) return;
    const notify = () => callbackRef.current();
    const windowEvents = events.filter(isWindowRefreshEvent);
    const navigationTypes = events.map(e => eventToNavigationType[e]).filter(type => Boolean(type));
    if (typeof window !== "undefined" && "navigation" in window && typeof window.navigation?.addEventListener === "function") {
      const nav = window.navigation;
      const allowedTypes = new Set(navigationTypes);
      const handler = e => {
        if (allowedTypes.has(e.navigationType)) Promise.resolve().then(notify);
      };
      nav.addEventListener("currententrychange", handler);
      const unmappedEvents = windowEvents.filter(e => !eventToNavigationType[e]);
      unmappedEvents.forEach(e => window.addEventListener(e, notify));
      return () => {
        nav.removeEventListener("currententrychange", handler);
        unmappedEvents.forEach(e => window.removeEventListener(e, notify));
      };
    }
    if (events.includes("pushstate")) {
      ensurePushStatePatched();
      pushStateSubscribers.add(notify);
    }
    if (events.includes("replacestate")) {
      ensureReplaceStatePatched();
      replaceStateSubscribers.add(notify);
    }
    windowEvents.forEach(e => window.addEventListener(e, notify));
    return () => {
      pushStateSubscribers.delete(notify);
      replaceStateSubscribers.delete(notify);
      windowEvents.forEach(e => window.removeEventListener(e, notify));
    };
  }, [events]);
}
const isInternalRoute = (toURL, basePath) => toURL.origin === window.location.origin && toURL.pathname.startsWith((0,_clerk_shared_url__WEBPACK_IMPORTED_MODULE_4__.withLeadingSlash)(basePath));
const BaseRouter = _ref => {
  let {
    basePath,
    startPath,
    getPath,
    getQueryString,
    internalNavigate,
    refreshEvents,
    preservedParams,
    urlStateParam,
    children
  } = _ref;
  const {
    navigate: clerkNavigate
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const normalizedBasePath = (0,_clerk_shared_url__WEBPACK_IMPORTED_MODULE_4__.withLeadingSlash)(basePath);
  const [routeParts, setRouteParts] = react__WEBPACK_IMPORTED_MODULE_0__.useState({
    path: getPath(),
    queryString: getQueryString()
  });
  const currentPath = routeParts.path;
  const currentQueryString = routeParts.queryString;
  const currentQueryParams = (0,_clerk_shared_internal_clerk_js_querystring__WEBPACK_IMPORTED_MODULE_3__.getQueryParams)(routeParts.queryString);
  const resolve = to => {
    return new URL(to, window.location.origin);
  };
  const getMatchData = (path, index) => {
    const [newIndexPath, newFullPath] = (0,_newPaths_js__WEBPACK_IMPORTED_MODULE_6__.newPaths)("", "", path, index);
    const currentPathWithoutSlash = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_2__.trimTrailingSlash)(currentPath);
    const matchResult = path && (0,_pathToRegexp_js__WEBPACK_IMPORTED_MODULE_7__.match)(newFullPath + "/:foo*")(currentPathWithoutSlash) || index && (0,_pathToRegexp_js__WEBPACK_IMPORTED_MODULE_7__.match)(newIndexPath)(currentPathWithoutSlash) || index && (0,_pathToRegexp_js__WEBPACK_IMPORTED_MODULE_7__.match)(newFullPath)(currentPathWithoutSlash) || false;
    if (matchResult !== false) return matchResult.params;else return false;
  };
  const matches = (path, index) => {
    return !!getMatchData(path, index);
  };
  const refresh = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
    const newPath = getPath();
    const newQueryString = getQueryString();
    if (basePath && !newPath.startsWith(normalizedBasePath)) return;
    if (newPath !== currentPath || newQueryString !== currentQueryString) setRouteParts({
      path: newPath,
      queryString: newQueryString
    });
  }, [basePath, normalizedBasePath, currentPath, currentQueryString, getPath, getQueryString]);
  const isNavigatingRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(false);
  useHistoryChangeObserver(refreshEvents, react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
    if (isNavigatingRef.current) return;
    const newPath = getPath();
    if (basePath && !newPath.startsWith(normalizedBasePath)) return;
    refresh();
  }, [basePath, normalizedBasePath, getPath, refresh]));
  const baseNavigate = async toURL => {
    if (!toURL) return;
    if (!isInternalRoute(toURL, basePath)) {
      isNavigatingRef.current = true;
      try {
        return await clerkNavigate(toURL.href);
      } finally {
        isNavigatingRef.current = false;
      }
    }
    if (preservedParams) {
      const toQueryParams = (0,_clerk_shared_internal_clerk_js_querystring__WEBPACK_IMPORTED_MODULE_3__.getQueryParams)(toURL.search);
      preservedParams.forEach(param => {
        if (!toQueryParams[param] && currentQueryParams[param]) toQueryParams[param] = currentQueryParams[param];
      });
      toURL.search = (0,_clerk_shared_internal_clerk_js_querystring__WEBPACK_IMPORTED_MODULE_3__.stringifyQueryParams)(toQueryParams);
    }
    isNavigatingRef.current = true;
    try {
      const internalNavRes = await internalNavigate(toURL, {
        metadata: {
          navigationType: "internal"
        }
      });
      (0,react_dom__WEBPACK_IMPORTED_MODULE_5__.flushSync)(() => {
        setRouteParts({
          path: toURL.pathname,
          queryString: toURL.search
        });
      });
      return internalNavRes;
    } finally {
      isNavigatingRef.current = false;
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_RouteContext_js__WEBPACK_IMPORTED_MODULE_9__.RouteContext.Provider, {
    value: {
      basePath,
      startPath,
      flowStartPath: startPath,
      fullPath: "",
      indexPath: "",
      currentPath,
      queryString: currentQueryString,
      queryParams: currentQueryParams,
      getMatchData: getMatchData.bind(void 0),
      matches: matches.bind(void 0),
      baseNavigate: baseNavigate.bind(void 0),
      navigate: async () => {},
      resolve: resolve.bind(void 0),
      refresh: refresh.bind(void 0),
      params: {},
      urlStateParam
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_Route_js__WEBPACK_IMPORTED_MODULE_10__.Route, {
      path: basePath,
      children
    })
  });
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
//# sourceMappingURL=impersonationfab.chunk.js.map