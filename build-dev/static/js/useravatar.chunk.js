"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["useravatar"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserAvatar/index.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserAvatar/index.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserAvatar": () => (/* binding */ UserAvatar),
/* harmony export */   "_UserAvatar": () => (/* binding */ _UserAvatar)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _contexts_components_UserAvatar_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/UserAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserAvatar.js");
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/UserAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");








//#region src/components/UserAvatar/index.tsx
const _UserAvatar = props => {
  const ctx = (0,_contexts_components_UserAvatar_js__WEBPACK_IMPORTED_MODULE_1__.useUserAvatarContext)();
  const {
    user
  } = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_4__.UserAvatar, {
      boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userAvatarBox,
      imageElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userAvatarImage,
      ...user,
      rounded: props.rounded ?? ctx.rounded ?? true,
      size: theme => theme.sizes.$7
    })
  });
};
const UserAvatar = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_6__.withCoreUserGuard)(_UserAvatar);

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserAvatar.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserAvatar.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserAvatarContext": () => (/* binding */ UserAvatarContext),
/* harmony export */   "useUserAvatarContext": () => (/* binding */ useUserAvatarContext)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/contexts/components/UserAvatar.ts
const UserAvatarContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useUserAvatarContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(UserAvatarContext);
  if (!context || context.componentName !== "UserAvatar") throw new Error("Clerk: useUserAvatarContext called outside UserAvatar.");
  const {
    componentName,
    ...ctx
  } = context;
  return {
    ...ctx,
    componentName
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Avatar": () => (/* binding */ Avatar)
/* harmony export */ });
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/Avatar.tsx
const SPINNER_DELAY_MS = 150;
const SPINNER_MIN_DURATION_MS = 400;
const Avatar = props => {
  const {
    size = () => 26,
    title,
    initials,
    imageUrl,
    rounded = true,
    imageFetchSize = 80,
    sx,
    boxElementDescriptor,
    imageElementDescriptor,
    showLoadingSpinner = false
  } = props;
  const [error, setError] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [loaded, setLoaded] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [spinnerVisible, setSpinnerVisible] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const spinnerShownAtRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  const loadTimerRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    setLoaded(false);
    setError(false);
    setSpinnerVisible(false);
    spinnerShownAtRef.current = null;
    return () => {
      if (loadTimerRef.current) {
        clearTimeout(loadTimerRef.current);
        loadTimerRef.current = null;
      }
    };
  }, [imageUrl]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (!showLoadingSpinner || !imageUrl || loaded || error) return;
    const timer = setTimeout(() => {
      setSpinnerVisible(true);
      spinnerShownAtRef.current = Date.now();
    }, SPINNER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [showLoadingSpinner, imageUrl, loaded, error]);
  /**
  * Prevents the loading spinner from appearing and disappearing too quickly
  */
  const handleImageLoad = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
    if (spinnerShownAtRef.current) {
      const remaining = SPINNER_MIN_DURATION_MS - (Date.now() - spinnerShownAtRef.current);
      if (remaining > 0) {
        loadTimerRef.current = setTimeout(() => {
          loadTimerRef.current = null;
          setLoaded(true);
        }, remaining);
        return;
      }
    }
    setLoaded(true);
  }, []);
  const isLoading = showLoadingSpinner && spinnerVisible && imageUrl && !loaded && !error;
  const ImgOrFallback = initials && (!imageUrl || error) ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(InitialsAvatarFallback, {
    initials
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Image, {
    elementDescriptor: [imageElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarImage],
    title,
    alt: `${title}'s logo`,
    src: imageUrl || "",
    decoding: "sync",
    sx: {
      objectFit: "cover",
      width: "100%",
      height: "100%",
      opacity: showLoadingSpinner ? loaded ? 1 : 0 : 1,
      transition: "opacity 0.2s ease-in-out"
    },
    onError: () => setError(true),
    onLoad: handleImageLoad,
    size: imageFetchSize
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    as: "span",
    elementDescriptor: [boxElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarBox],
    sx: [t => ({
      flexShrink: 0,
      borderRadius: rounded ? t.radii.$circle : t.radii.$avatar,
      overflow: "hidden",
      width: size(t),
      height: size(t),
      backgroundColor: t.colors.$avatarBackground,
      backgroundClip: "padding-box",
      position: "relative"
    }), sx],
    children: [ImgOrFallback, isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      as: "span",
      sx: t => ({
        position: "absolute",
        inset: 0,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: t.colors.$avatarBackground
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
        size: "sm",
        colorScheme: "neutral"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      as: "span",
      sx: t => ({
        overflow: "hidden",
        background: t.colors.$colorShimmer,
        position: "absolute",
        top: 0,
        left: 0,
        width: "25%",
        height: "100%",
        transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
        transform: "var(--cl-shimmer-hover-transform, skewX(-45deg) translateX(-300%))",
        ":after": {
          display: "block",
          boxSizing: "border-box",
          content: "''",
          position: "absolute",
          top: 0,
          left: 0,
          width: "400%",
          height: "100%",
          transform: "var(--cl-shimmer-hover-after-transform, skewX(45deg) translateX(75%))",
          transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
          borderWidth: t.borderWidths.$heavy,
          borderStyle: t.borderStyles.$solid,
          borderColor: t.colors.$colorShimmer,
          borderRadius: rounded ? t.radii.$circle : t.radii.$avatar
        }
      })
    })]
  });
};
const InitialsAvatarFallback = props => {
  const initials = props.initials;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
    as: "span",
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.centeredFlex("inline-flex"),
      width: "100%",
      color: t.colors.$colorForeground
    }),
    children: initials
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserAvatar": () => (/* binding */ UserAvatar)
/* harmony export */ });
/* harmony import */ var _Avatar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Avatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/user */ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs");




//#region src/elements/UserAvatar.tsx
const UserAvatar = props => {
  const {
    name,
    firstName,
    lastName,
    avatarUrl,
    imageUrl,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Avatar_js__WEBPACK_IMPORTED_MODULE_2__.Avatar, {
    title: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__.getFullName)({
      name,
      firstName,
      lastName
    }),
    initials: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__.getInitials)({
      name,
      firstName,
      lastName
    }),
    imageUrl: avatarUrl ? avatarUrl : imageUrl,
    ...rest
  });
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
//# sourceMappingURL=useravatar.chunk.js.map