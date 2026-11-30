"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["userbutton"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/sessionTasks.mjs":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/sessionTasks.mjs ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "INTERNAL_SESSION_TASK_ROUTE_BY_KEY": () => (/* binding */ INTERNAL_SESSION_TASK_ROUTE_BY_KEY),
/* harmony export */   "buildTaskUrl": () => (/* binding */ buildTaskUrl),
/* harmony export */   "getTaskEndpoint": () => (/* binding */ getTaskEndpoint),
/* harmony export */   "navigateIfTaskExists": () => (/* binding */ navigateIfTaskExists),
/* harmony export */   "warnMissingPendingTaskHandlers": () => (/* binding */ warnMissingPendingTaskHandlers)
/* harmony export */ });
/* harmony import */ var _logger_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../logger.mjs */ "./node_modules/@clerk/shared/dist/logger.mjs");
/* harmony import */ var _queryParams_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./queryParams.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryParams.mjs");
/* harmony import */ var _url_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./url.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");




//#region src/internal/clerk-js/sessionTasks.ts
/**
* @internal
*/
const INTERNAL_SESSION_TASK_ROUTE_BY_KEY = {
  "choose-organization": "choose-organization",
  "reset-password": "reset-password",
  "setup-mfa": "setup-mfa"
};
/**
* @internal
*/
const getTaskEndpoint = task => `/tasks/${INTERNAL_SESSION_TASK_ROUTE_BY_KEY[task.key]}`;
/**
* @internal
*/
function buildTaskUrl(task, opts) {
  const params = (0,_queryParams_mjs__WEBPACK_IMPORTED_MODULE_1__.forwardClerkQueryParams)();
  return (0,_url_mjs__WEBPACK_IMPORTED_MODULE_2__.buildURL)({
    base: opts.base,
    hashPath: getTaskEndpoint(task),
    searchParams: params
  }, {
    stringify: true
  });
}
/**
* @internal
*/
function navigateIfTaskExists(session, _ref) {
  let {
    navigate,
    baseUrl
  } = _ref;
  const currentTask = session.currentTask;
  if (!currentTask) return;
  return navigate(buildTaskUrl(currentTask, {
    base: baseUrl
  }));
}
function warnMissingPendingTaskHandlers(options) {
  const taskOptions = ["taskUrls", "navigate"];
  if (Object.keys(options).some(option => taskOptions.includes(option))) return;
  _logger_mjs__WEBPACK_IMPORTED_MODULE_0__.logger.warnOnce(`Clerk: Session has pending tasks but no handling is configured. To handle pending tasks, provide either "taskUrls" for navigation to custom URLs or "navigate" for programmatic navigation. Without these options, users may get stuck on incomplete flows.`);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ALLOWED_PROTOCOLS": () => (/* binding */ ALLOWED_PROTOCOLS),
/* harmony export */   "CLERK_BEFORE_UNLOAD_EVENT": () => (/* binding */ CLERK_BEFORE_UNLOAD_EVENT),
/* harmony export */   "windowNavigate": () => (/* binding */ windowNavigate)
/* harmony export */ });
//#region src/internal/clerk-js/windowNavigate.ts
const CLERK_BEFORE_UNLOAD_EVENT = "clerk:beforeunload";
/**
* Additional protocols can be provided using the `allowedRedirectProtocols` Clerk option.
*/
const ALLOWED_PROTOCOLS = ["http:", "https:", "wails:", "chrome-extension:"];
const SCHEME_RELATIVE_PREFIX = /^[/\\][/\\]/;
/**
* Normalizes a string the same way the WHATWG URL parser does before it parses: strip leading C0
* control and space characters, then remove ASCII tab/LF/CR from anywhere. Without this, inputs
* like `/\t/evil.com` or `\x00//evil.com` slip past the scheme-relative check yet still resolve
* scheme-relative (inheriting the base's allowlisted scheme) and redirect cross-origin.
*/
function stripUrlParserIgnoredChars(to) {
  let start = 0;
  while (start < to.length && to.charCodeAt(start) <= 32) start++;
  let result = "";
  for (let i = start; i < to.length; i++) {
    const code = to.charCodeAt(i);
    if (code !== 9 && code !== 10 && code !== 13) result += to[i];
  }
  return result;
}
/**
* Helper utility to navigate via window.location.href. Also dispatches a clerk:beforeunload custom event.
*
* Navigations whose protocol is not in the allowlist (e.g. `javascript:`, `data:`) are aborted.
* Scheme-relative inputs (`//host`, `\\host`) are also rejected: they adopt the base URL's scheme,
* which is always in the allowlist, so they would otherwise pass the protocol check while
* redirecting cross-origin.
*
* Callers that have already validated against an extended allowlist should pass it via
* `options.allowedProtocols` so legitimate custom protocols (Wails, Tauri, etc.) are honored.
*
* @deprecated Use `clerk.__internal_windowNavigate` instead. It honors the customer-supplied
* `allowedRedirectProtocols` option by default, so internal call sites can't accidentally
* bypass it by forgetting to pass `options.allowedProtocols`. The bare export will be removed
* in the next major version.
*/
function windowNavigate(to, options) {
  if (typeof to === "string" && SCHEME_RELATIVE_PREFIX.test(stripUrlParserIgnoredChars(to))) {
    console.warn(`Clerk: scheme-relative navigation to "${to}" is not allowed. Provide a same-origin path or an absolute URL.`);
    return;
  }
  const toURL = new URL(to, window.location.href);
  if (!(options?.allowedProtocols ?? ALLOWED_PROTOCOLS).includes(toURL.protocol)) {
    console.warn(`Clerk: "${toURL.protocol}" is not a valid navigation protocol. Aborting navigation. If you think this is a mistake, please open an issue.`);
    return;
  }
  window.dispatchEvent(new CustomEvent(CLERK_BEFORE_UNLOAD_EVENT));
  window.location.href = toURL.href;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonPopover.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonPopover.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserButtonPopover": () => (/* binding */ UserButtonPopover)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/UserButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserButton.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/PopoverCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js");
/* harmony import */ var _elements_RootBox_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/RootBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js");
/* harmony import */ var _SessionActions_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./SessionActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/SessionActions.js");
/* harmony import */ var _useMultisessionActions_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./useMultisessionActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/useMultisessionActions.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/UserButton/UserButtonPopover.tsx
const UserButtonPopover = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    close: unsafeClose,
    ...rest
  } = props;
  const close = () => unsafeClose?.(false);
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const userButtonContext = (0,_contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_2__.useUserButtonContext)();
  const {
    __experimental_asStandalone
  } = userButtonContext;
  const {
    authConfig
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const {
    handleAddAccountClicked,
    handleManageAccountClicked,
    handleSessionClicked,
    handleSignOutAllClicked,
    handleSignOutSessionClicked,
    handleUserProfileActionClicked,
    otherSessions
  } = (0,_useMultisessionActions_js__WEBPACK_IMPORTED_MODULE_5__.useMultisessionActions)({
    ...userButtonContext,
    actionCompleteCallback: close,
    user
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_RootBox_js__WEBPACK_IMPORTED_MODULE_7__.RootBox, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.userButtonPopoverRootBox,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_9__.PopoverCard.Root, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.userButtonPopoverCard,
      ref,
      role: "dialog",
      "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("userButton.label__userButtonPopover")),
      shouldEntryAnimate: !__experimental_asStandalone,
      ...rest,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_9__.PopoverCard.Content, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.userButtonPopoverMain,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_11__.UserPreview, {
          elementId: "userButton",
          user,
          sx: t => ({
            width: "100%",
            padding: `${t.space.$4} ${t.space.$5}`
          })
        }), authConfig.singleSessionMode ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SessionActions_js__WEBPACK_IMPORTED_MODULE_12__.SingleSessionActions, {
          handleManageAccountClicked,
          handleSignOutSessionClicked,
          handleUserProfileActionClicked,
          session,
          completedCallback: close
        }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SessionActions_js__WEBPACK_IMPORTED_MODULE_12__.MultiSessionActions, {
          session,
          otherSessions,
          handleManageAccountClicked,
          handleSignOutSessionClicked,
          handleSessionClicked,
          handleAddAccountClicked,
          handleUserProfileActionClicked,
          completedCallback: close
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_9__.PopoverCard.Footer, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.userButtonPopoverFooter,
        children: !authConfig.singleSessionMode && otherSessions.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SessionActions_js__WEBPACK_IMPORTED_MODULE_12__.SignOutAllActions, {
          handleSignOutAllClicked
        })
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTopLevelIdentifier.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTopLevelIdentifier.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserButtonTopLevelIdentifier": () => (/* binding */ UserButtonTopLevelIdentifier)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/user */ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs");






//#region src/components/UserButton/UserButtonTopLevelIdentifier.tsx
const UserButtonTopLevelIdentifier = _ref => {
  let {
    showName
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user || !showName) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
    variant: "subtitle",
    as: "span",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.userButtonOuterIdentifier,
    sx: [t => ({
      paddingInlineStart: t.space.$2
    })],
    children: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getFullName)(user) || (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getIdentifier)(user)
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTrigger.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTrigger.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserButtonTrigger": () => (/* binding */ UserButtonTrigger)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/UserButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserButton.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/UserAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js");
/* harmony import */ var _elements_withAvatarShimmer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/withAvatarShimmer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js");
/* harmony import */ var _UserButtonTopLevelIdentifier_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./UserButtonTopLevelIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTopLevelIdentifier.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserButton/UserButtonTrigger.tsx
const UserButtonTrigger = (0,_elements_withAvatarShimmer_js__WEBPACK_IMPORTED_MODULE_2__.withAvatarShimmer)((0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    sx,
    ...rest
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    showName
  } = (0,_contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_3__.useUserButtonContext)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.userButtonTrigger,
    variant: "roundWrapper",
    sx: [t => ({
      borderRadius: showName ? t.radii.$md : t.radii.$circle,
      color: t.colors.$colorForeground
    }), sx],
    ref,
    "aria-label": `${props.isOpen ? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userButton.action__closeUserMenu")) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userButton.action__openUserMenu"))}`,
    "aria-expanded": props.isOpen,
    "aria-haspopup": "dialog",
    ...rest,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.userButtonBox,
      isOpen: props.isOpen,
      align: "center",
      as: "span",
      gap: 2,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UserButtonTopLevelIdentifier_js__WEBPACK_IMPORTED_MODULE_9__.UserButtonTopLevelIdentifier, {
        showName
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_10__.UserAvatar, {
        boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.userButtonAvatarBox,
        imageElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.userButtonAvatarImage,
        ...user,
        size: theme => theme.sizes.$7
      })]
    })
  });
}));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/index.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/index.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserButton": () => (/* binding */ UserButton)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/usePopover.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePopover.js");
/* harmony import */ var _contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/UserButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserButton.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_Popover_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Popover.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Popover.js");
/* harmony import */ var _UserButtonPopover_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./UserButtonPopover.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonPopover.js");
/* harmony import */ var _UserButtonTrigger_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UserButtonTrigger.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/UserButtonTrigger.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/UserButton/index.tsx
const UserButtonWithFloatingTree = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withFloatingTree)(_ref => {
  let {
    children
  } = _ref;
  const {
    defaultOpen
  } = (0,_contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_2__.useUserButtonContext)();
  const {
    floating,
    reference,
    styles,
    toggle,
    isOpen,
    nodeId,
    context,
    getReferenceProps,
    getFloatingProps
  } = (0,_hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_3__.usePopover)({
    defaultOpen,
    placement: "bottom-end",
    offset: 8
  });
  const userButtonMenuId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const popoverRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const floatingRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(node => {
    floating(node);
    popoverRef.current = node;
  }, [floating]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UserButtonTrigger_js__WEBPACK_IMPORTED_MODULE_5__.UserButtonTrigger, {
      ref: reference,
      isOpen,
      ...getReferenceProps({
        "aria-controls": isOpen ? userButtonMenuId : void 0
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Popover_js__WEBPACK_IMPORTED_MODULE_6__.Popover, {
      nodeId,
      context,
      isOpen,
      order: ["content"],
      initialFocus: popoverRef,
      children: (0,react__WEBPACK_IMPORTED_MODULE_0__.cloneElement)(children, {
        ...getFloatingProps({
          id: userButtonMenuId,
          tabIndex: -1,
          ref: floatingRef,
          style: styles
        }),
        close: toggle
      })
    })]
  });
});
const _UserButton = () => {
  const {
    __experimental_asStandalone
  } = (0,_contexts_components_UserButton_js__WEBPACK_IMPORTED_MODULE_2__.useUserButtonContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Root, {
    flow: "userButton",
    sx: {
      display: "inline-flex"
    },
    children: __experimental_asStandalone ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UserButtonPopover_js__WEBPACK_IMPORTED_MODULE_8__.UserButtonPopover, {
      close: typeof __experimental_asStandalone === "function" ? __experimental_asStandalone : void 0
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(UserButtonWithFloatingTree, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UserButtonPopover_js__WEBPACK_IMPORTED_MODULE_8__.UserButtonPopover, {})
    })
  });
};
const UserButton = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_9__.withCoreUserGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(_UserButton));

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PopoverCard": () => (/* binding */ PopoverCard)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _utils_colors_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../utils/colors/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/colors/index.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styledSystem/animations.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/animations.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/elements/PopoverCard.tsx
const PopoverCardRoot = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    elementDescriptor,
    shouldEntryAnimate = true,
    ...rest
  } = props;
  const withAnimation = t => ({
    animation: shouldEntryAnimate ? `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_1__.animations.dropdownSlideInScaleAndFade} ${t.transitionDuration.$fast}` : void 0
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Part, {
    part: "popover",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Root, {
      elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.popoverBox, elementDescriptor],
      ...rest,
      ref,
      elevation: "raised",
      sx: [t => ({
        width: t.sizes.$94,
        maxWidth: `calc(100vw - ${t.sizes.$8})`,
        zIndex: t.zIndices.$modal,
        borderRadius: t.radii.$xl,
        outline: "none"
      }), withAnimation],
      children: props.children
    })
  });
});
const PopoverCardContent = props => {
  const {
    sx,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
    direction: "col",
    sx: [t => ({
      backgroundColor: t.colors.$colorBackground,
      overflow: "hidden",
      borderRadius: t.radii.$lg,
      zIndex: t.zIndices.$card,
      borderWidth: t.borderWidths.$normal,
      borderStyle: t.borderStyles.$solid,
      borderColor: t.colors.$borderAlpha150,
      marginInline: "-1px",
      marginBlockStart: "-1px"
    }), sx],
    ...rest,
    children: props.children
  });
};
const PopoverCardFooter = props => {
  const {
    sx,
    children,
    ...rest
  } = props;
  const {
    branded
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__.useEnvironment)().displayConfig;
  const {
    privacyPageUrl,
    termsPageUrl,
    helpPageUrl
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__.useAppearance)().parsedOptions;
  const shouldShowTagOrLinks = branded || privacyPageUrl || termsPageUrl || helpPageUrl;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
    justify: "between",
    sx: [t => ({
      background: _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_9__.common.mergedColorsBackground(_utils_colors_index_js__WEBPACK_IMPORTED_MODULE_10__.colors.setAlpha(t.colors.$colorBackground, 1), t.colors.$neutralAlpha50),
      marginTop: `calc(${t.space.$2} * -1)`,
      paddingTop: t.space.$2,
      "&:empty": {
        padding: 0,
        marginTop: 0
      },
      ">:not(:first-of-type)": {
        padding: `${t.space.$4} ${t.space.$8}`,
        borderTopWidth: t.borderWidths.$normal,
        borderTopStyle: t.borderStyles.$solid,
        borderTopColor: t.colors.$borderAlpha100
      }
    }), sx],
    ...rest,
    children: [children, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.ClerkAndPagesTag, {
      outerSx: t => ({
        padding: `${t.space.$4} ${t.space.$8}`
      }),
      withFooterPages: !!shouldShowTagOrLinks,
      devModeNoticeSx: t => ({
        padding: t.space.$none
      }),
      withDevOverlay: true
    })]
  });
};
const PopoverCard = {
  Root: PopoverCardRoot,
  Content: PopoverCardContent,
  Footer: PopoverCardFooter
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RootBox": () => (/* binding */ RootBox)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/elements/RootBox.tsx
const RootBox = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Col, {
    ...props,
    sx: t => ({
      boxSizing: "border-box",
      width: "fit-content",
      color: t.colors.$colorForeground,
      fontFamily: t.fonts.$main,
      fontStyle: t.fontStyles.$normal
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withAvatarShimmer": () => (/* binding */ withAvatarShimmer)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/withAvatarShimmer.tsx
/**
* This HOC is used to add the hover selector for the avatar shimmer effect to its immediate child.
* It is used since we might want to add the selector to a different element than the avatar itself,
* for example in the <OrganizationSwitcher/>
*/
const withAvatarShimmer = Component => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
    const {
      parsedOptions
    } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)();
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Component, {
      ...props,
      ref,
      sx: [parsedOptions.shimmer ? {
        ":hover": {
          "--cl-shimmer-hover-transform": "skew(-45deg) translateX(600%)",
          "--cl-shimmer-hover-after-transform": "skewX(45deg) translateX(-150%)"
        }
      } : {}, props.sx]
    });
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useLoadingStatus": () => (/* binding */ useLoadingStatus)
/* harmony export */ });
/* harmony import */ var _useSafeState_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./useSafeState.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js");


//#region src/hooks/useLoadingStatus.ts
const useLoadingStatus = initialState => {
  const [state, setState] = (0,_useSafeState_js__WEBPACK_IMPORTED_MODULE_0__.useSafeState)({
    status: "idle",
    metadata: void 0,
    ...initialState
  });
  return {
    status: state.status,
    setIdle: metadata => setState({
      status: "idle",
      metadata
    }),
    setError: metadata => setState({
      status: "error",
      metadata
    }),
    setLoading: metadata => setState({
      status: "loading",
      metadata
    }),
    loadingMetadata: state.status === "loading" ? state.metadata : void 0,
    isLoading: state.status === "loading",
    isIdle: state.status === "idle"
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSafeState": () => (/* binding */ useSafeState)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/useSafeState.ts
function useSafeState(initialState) {
  const [state, _setState] = react__WEBPACK_IMPORTED_MODULE_0__.useState(initialState);
  const isMountedRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(true);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  return [state, react__WEBPACK_IMPORTED_MODULE_0__.useCallback(currentState => {
    if (!isMountedRef.current) return;
    _setState(currentState);
  }, [])];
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/sleep.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/sleep.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "sleep": () => (/* binding */ sleep)
/* harmony export */ });
//#region src/utils/sleep.ts
const sleep = ms => new Promise(r => setTimeout(r, ms));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "clerkWindowNavigate": () => (/* binding */ clerkWindowNavigate)
/* harmony export */ });
/* harmony import */ var _clerk_shared_internal_clerk_js_windowNavigate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/windowNavigate */ "./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs");


//#region src/utils/windowNavigate.ts
function clerkWindowNavigate(clerk, to, opts) {
  const clerkWindowNavigate = clerk.__internal_windowNavigate;
  if (typeof clerkWindowNavigate === "function") return clerkWindowNavigate.call(clerk, to, opts);
  return (0,_clerk_shared_internal_clerk_js_windowNavigate__WEBPACK_IMPORTED_MODULE_0__.windowNavigate)(to);
}

//#endregion


/***/ })

}]);
//# sourceMappingURL=userbutton.chunk.js.map