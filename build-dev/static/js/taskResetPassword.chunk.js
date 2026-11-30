"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["taskResetPassword"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/TaskResetPassword/index.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/TaskResetPassword/index.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "TaskResetPassword": () => (/* binding */ TaskResetPassword)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../hooks/usePassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePassword.js");
/* harmony import */ var _contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../contexts/components/SignOut.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js");
/* harmony import */ var _contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../contexts/components/SessionTasks.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SessionTasks.js");
/* harmony import */ var _contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../../../contexts/CoreSessionContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _hooks_useSignOutWithRedirect_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../hooks/useSignOutWithRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSignOutWithRedirect.js");
/* harmony import */ var _hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../hooks/useMultipleSessions.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useMultipleSessions.js");
/* harmony import */ var _shared_withTaskGuard_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../shared/withTaskGuard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/shared/withTaskGuard.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");























//#region src/components/SessionTasks/tasks/TaskResetPassword/index.tsx
const TaskResetPasswordInternal = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    userSettings: {
      passwordSettings
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    redirectUrlComplete
  } = (0,_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_4__.useTaskResetPasswordContext)();
  const {
    otherSessions
  } = (0,_hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_5__.useMultipleSessions)({
    user: clerk.user
  });
  const {
    afterSignOutUrl,
    navigateAfterSignOut,
    navigateAfterMultiSessionSingleSignOutUrl
  } = (0,_contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_6__.useSignOutContext)();
  const signOutWithRedirect = (0,_hooks_useSignOutWithRedirect_js__WEBPACK_IMPORTED_MODULE_7__.useSignOutWithRedirect)();
  const updatePasswordWithReverification = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useReverification)((user, opts) => user.updatePassword(...opts));
  const {
    navigateOnSetActive
  } = (0,_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_4__.useSessionTasksContext)();
  const handleSignOut = () => {
    if (otherSessions.length === 0) return signOutWithRedirect(navigateAfterSignOut, afterSignOutUrl);
    return clerk?.signOut(navigateAfterMultiSessionSingleSignOutUrl, {
      sessionId: clerk.session?.id
    });
  };
  const passwordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_8__.useFormControl)("newPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("formFieldLabel__newPassword"),
    isRequired: true,
    validatePassword: true,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_10__.createPasswordError)(errors, {
      t,
      locale,
      passwordSettings
    })
  });
  const confirmField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_8__.useFormControl)("confirmPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("formFieldLabel__confirmPassword"),
    isRequired: true
  });
  const sessionsField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_8__.useFormControl)("signOutOfOtherSessions", "", {
    type: "checkbox",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("formFieldLabel__signOutOfOtherSessions"),
    defaultChecked: true
  });
  const {
    setConfirmPasswordFeedback,
    isPasswordMatch
  } = (0,_hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_11__.useConfirmPassword)({
    passwordField,
    confirmPasswordField: confirmField
  });
  const canSubmit = isPasswordMatch;
  const validateForm = () => {
    if (passwordField.value) setConfirmPasswordFeedback(confirmField.value);
  };
  const resetPassword = () => {
    return card.runAsync(async () => {
      if (!canSubmit || !clerk.user) return;
      passwordField.clearFeedback();
      confirmField.clearFeedback();
      try {
        await updatePasswordWithReverification(clerk.user, [{
          newPassword: passwordField.value,
          signOutOfOtherSessions: sessionsField.checked
        }]);
        await clerk.setActive({
          session: clerk.session,
          navigate: async _ref => {
            let {
              session,
              decorateUrl
            } = _ref;
            await navigateOnSetActive?.({
              session,
              redirectUrlComplete,
              decorateUrl
            });
          }
        });
      } catch (e) {
        return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_12__.handleError)(e, [passwordField, confirmField], card.setError);
      }
    });
  };
  const identifier = clerk.user?.primaryEmailAddress?.emailAddress ?? clerk.user?.username;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_14__.Flow.Root, {
    flow: "taskResetPassword",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_14__.Flow.Part, {
      part: "resetPassword",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Content, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Root, {
            showLogo: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Title, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("taskResetPassword.title")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Subtitle, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("taskResetPassword.subtitle")
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Alert, {
            children: card.error
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__.descriptors.main,
            gap: 8,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.Root, {
              onSubmit: () => {
                resetPassword();
              },
              onBlur: validateForm,
              gap: 8,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
                gap: 6,
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)("input", {
                  readOnly: true,
                  "data-testid": "hidden-identifier",
                  id: "identifier-field",
                  name: "identifier",
                  value: clerk.user?.primaryEmailAddress?.emailAddress || clerk.user?.username || "",
                  style: {
                    display: "none"
                  }
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
                  elementId: passwordField.id,
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.PasswordInput, {
                    ...passwordField.props,
                    isRequired: true,
                    minLength: 6
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
                  elementId: confirmField.id,
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.PasswordInput, {
                    ...confirmField.props,
                    onChange: e => {
                      if (e.target.value) setConfirmPasswordFeedback(e.target.value);
                      return confirmField.props.onChange(e);
                    },
                    autoComplete: "new-password"
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
                  elementId: sessionsField.id,
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.Checkbox, {
                    ...sessionsField.props
                  })
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
                gap: 3,
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.SubmitButton, {
                  isLoading: card.isLoading,
                  isDisabled: !canSubmit,
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("taskResetPassword.formButtonPrimary")
                })
              })]
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Footer, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Action, {
            elementId: "signOut",
            gap: 2,
            justify: "center",
            sx: () => ({
              width: "100%"
            }),
            children: [identifier && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.ActionText, {
              truncate: true,
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("taskResetPassword.signOut.actionText", {
                identifier
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.ActionLink, {
              sx: () => ({
                flexShrink: 0
              }),
              onClick: () => {
                handleSignOut();
              },
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("taskResetPassword.signOut.actionLink")
            })]
          })
        })]
      })
    })
  });
};
const TaskResetPassword = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_20__.withCoreSessionSwitchGuard)((0,_shared_withTaskGuard_js__WEBPACK_IMPORTED_MODULE_21__.withTaskGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(TaskResetPasswordInternal), "reset-password"));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/shared/withTaskGuard.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/shared/withTaskGuard.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withTaskGuard": () => (/* binding */ withTaskGuard)
/* harmony export */ });
/* harmony import */ var _contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../contexts/components/SessionTasks.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SessionTasks.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_warnings__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/warnings */ "./node_modules/@clerk/shared/dist/internal/clerk-js/warnings.mjs");




//#region src/components/SessionTasks/tasks/shared/withTaskGuard.ts
/**
* Triggers a redirect if current task is not the given task key.
*
* If there's a current session, it will redirect to the `redirectUrlComplete` prop.
* If there's no current session, it will redirect to the sign in URL.
*
* @internal
*/
const withTaskGuard = (Component, taskKey) => {
  const displayName = Component.displayName || Component.name || "Component";
  Component.displayName = displayName;
  const HOC = props => {
    const ctx = (0,_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_1__.useSessionTasksContext)();
    return (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_2__.withRedirect)(Component, clerk => !clerk.session?.currentTask || clerk.session.currentTask.key !== taskKey && !clerk.__internal_setActiveInProgress, _ref => {
      let {
        clerk
      } = _ref;
      return !clerk.session ? clerk.buildSignInUrl() : ctx.redirectUrlComplete ?? clerk.buildAfterSignInUrl();
    }, _clerk_shared_internal_clerk_js_warnings__WEBPACK_IMPORTED_MODULE_0__.warnings.cannotRenderComponentWhenTaskDoesNotExist)(props);
  };
  HOC.displayName = `withTaskGuard(${displayName})`;
  return HOC;
};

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
//# sourceMappingURL=taskResetPassword.chunk.js.map