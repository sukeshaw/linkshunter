"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["sessionTasks"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/index.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/index.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SessionTasks": () => (/* binding */ SessionTasks)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/SessionTasks.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SessionTasks.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _tasks_TaskChooseOrganization_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./tasks/TaskChooseOrganization/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/TaskChooseOrganization/index.js");
/* harmony import */ var _tasks_TaskResetPassword_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./tasks/TaskResetPassword/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/TaskResetPassword/index.js");
/* harmony import */ var _tasks_TaskSetupMfa_index_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./tasks/TaskSetupMfa/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SessionTasks/tasks/TaskSetupMfa/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_sessionTasks__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/sessionTasks */ "./node_modules/@clerk/shared/dist/internal/clerk-js/sessionTasks.mjs");
/* harmony import */ var _clerk_shared_telemetry__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/telemetry */ "./node_modules/@clerk/shared/dist/telemetry.mjs");

















//#region src/components/SessionTasks/index.tsx
const SessionTasksStart = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const {
    redirectUrlComplete
  } = (0,_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.useSessionTasksContext)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const timeoutId = setTimeout(() => {
      const currentTaskKey = clerk.session?.currentTask?.key;
      if (!currentTaskKey) return;
      navigate(`./${_clerk_shared_internal_clerk_js_sessionTasks__WEBPACK_IMPORTED_MODULE_2__.INTERNAL_SESSION_TASK_ROUTE_BY_KEY[currentTaskKey]}`);
    }, 500);
    return () => clearTimeout(timeoutId);
  }, [navigate, clerk, redirectUrlComplete]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Part, {
    part: "start",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCardContainer, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {})]
    })
  });
};
function SessionTasksRoutes() {
  const ctx = (0,_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.useSessionTasksContext)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    navigate,
    currentPath
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const task = clerk.session?.currentTask;
    if (!task || clerk.session?.status === "active") {
      if (ctx.redirectOnActiveSessionRef?.current) navigate(ctx.redirectUrlComplete);
      return;
    }
    clerk.telemetry?.record((0,_clerk_shared_telemetry__WEBPACK_IMPORTED_MODULE_3__.eventComponentMounted)("SessionTask", {
      task: task.key
    }));
  }, [clerk, currentPath, navigate, ctx.redirectUrlComplete, ctx.redirectOnActiveSessionRef]);
  if (!clerk.session?.currentTask && ctx.redirectOnActiveSessionRef?.current) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
      sx: () => ({
        flex: 1
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCardContainer, {})
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {})]
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Root, {
    flow: "tasks",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_10__.Switch, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_11__.Route, {
        path: _clerk_shared_internal_clerk_js_sessionTasks__WEBPACK_IMPORTED_MODULE_2__.INTERNAL_SESSION_TASK_ROUTE_BY_KEY["choose-organization"],
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.TaskChooseOrganizationContext.Provider, {
          value: {
            componentName: "TaskChooseOrganization",
            redirectUrlComplete: ctx.redirectUrlComplete
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tasks_TaskChooseOrganization_index_js__WEBPACK_IMPORTED_MODULE_12__.TaskChooseOrganization, {})
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_11__.Route, {
        path: _clerk_shared_internal_clerk_js_sessionTasks__WEBPACK_IMPORTED_MODULE_2__.INTERNAL_SESSION_TASK_ROUTE_BY_KEY["reset-password"],
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.TaskResetPasswordContext.Provider, {
          value: {
            componentName: "TaskResetPassword",
            redirectUrlComplete: ctx.redirectUrlComplete
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tasks_TaskResetPassword_index_js__WEBPACK_IMPORTED_MODULE_13__.TaskResetPassword, {})
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_11__.Route, {
        path: _clerk_shared_internal_clerk_js_sessionTasks__WEBPACK_IMPORTED_MODULE_2__.INTERNAL_SESSION_TASK_ROUTE_BY_KEY["setup-mfa"],
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.TaskSetupMFAContext.Provider, {
          value: {
            componentName: "TaskSetupMFA",
            redirectUrlComplete: ctx.redirectUrlComplete
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_tasks_TaskSetupMfa_index_js__WEBPACK_IMPORTED_MODULE_14__.TaskSetupMFA, {})
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_11__.Route, {
        index: true,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(SessionTasksStart, {})
      })]
    })
  });
}
/**
* @internal
*/
const SessionTasks = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__.withCardStateProvider)(_ref => {
  let {
    redirectUrlComplete
  } = _ref;
  const redirectOnActiveSessionRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_contexts_components_SessionTasks_js__WEBPACK_IMPORTED_MODULE_5__.SessionTasksContext.Provider, {
    value: {
      redirectUrlComplete,
      redirectOnActiveSessionRef
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(SessionTasksRoutes, {})
  });
});

//#endregion


/***/ }),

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CaptchaElement": () => (/* binding */ CaptchaElement)
/* harmony export */ });
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/CaptchaElement.tsx
/**
* This component uses a MutationObserver to listen for DOM changes made by our Turnstile logic,
* which operates outside the React lifecycle. It stores the observed state in refs to ensure that
* any external style changes, such as updates to max-height, min-height, or margin-bottom persist across re-renders,
* preventing unwanted layout resets.
*
* When Turnstile escalates to an interactive "Verify you are human" challenge it sets
* `data-cl-interactive="true"` on the element (removed on resolve/error). `onInteractiveChange`
* surfaces that signal so a parent can react (e.g. spotlight the challenge); it never fires on mount.
*/
const CaptchaElement = _ref => {
  let {
    onInteractiveChange,
    gapless
  } = _ref;
  const elementRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const maxHeightValueRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)("0");
  const minHeightValueRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)("unset");
  const marginBottomValueRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)("unset");
  const [isInteractive, setIsInteractive] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const onInteractiveChangeRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(onInteractiveChange);
  onInteractiveChangeRef.current = onInteractiveChange;
  const isInteractiveRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const {
    parsedCaptcha
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_2__.useAppearance)();
  const {
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const captchaTheme = parsedCaptcha?.theme;
  const captchaSize = parsedCaptcha?.size;
  const captchaLanguage = parsedCaptcha?.language || locale?.toLowerCase();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!elementRef.current) return;
    const observer = new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        const target = mutation.target;
        if (mutation.type !== "attributes" || !elementRef.current) return;
        if (mutation.attributeName === "style") {
          maxHeightValueRef.current = target.style.maxHeight || "0";
          minHeightValueRef.current = target.style.minHeight || "unset";
          marginBottomValueRef.current = target.style.marginBottom || "unset";
          if (!("clInteractive" in target.dataset)) {
            const mh = target.style.maxHeight;
            const nowInteractive = mh !== "" && mh !== "0" && mh !== "0px";
            if (nowInteractive !== isInteractiveRef.current) {
              isInteractiveRef.current = nowInteractive;
              setIsInteractive(nowInteractive);
              onInteractiveChangeRef.current?.(nowInteractive);
            }
          }
        }
        if (mutation.attributeName === "data-cl-interactive") {
          const nowInteractive = target.dataset.clInteractive === "true";
          if (nowInteractive !== isInteractiveRef.current) {
            isInteractiveRef.current = nowInteractive;
            setIsInteractive(nowInteractive);
            onInteractiveChangeRef.current?.(nowInteractive);
          }
        }
      });
    });
    observer.observe(elementRef.current, {
      attributes: true,
      attributeFilter: ["style", "data-cl-interactive"]
    });
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Box, {
    ref: elementRef,
    id: _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_1__.CAPTCHA_ELEMENT_ID,
    style: {
      display: "block",
      alignSelf: "center",
      maxHeight: maxHeightValueRef.current,
      minHeight: minHeightValueRef.current,
      marginBottom: marginBottomValueRef.current,
      position: gapless ? isInteractive ? "static" : "absolute" : void 0
    },
    "data-cl-theme": captchaTheme,
    "data-cl-size": captchaSize,
    "data-cl-language": captchaLanguage
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadingCard": () => (/* binding */ LoadingCard),
/* harmony export */   "LoadingCardContainer": () => (/* binding */ LoadingCardContainer)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _CaptchaElement_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CaptchaElement.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/LoadingCard.tsx
const LoadingCardContainer = _ref => {
  let {
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    direction: "col",
    center: true,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.main,
    gap: 8,
    sx: theme => ({
      marginTop: theme.space.$16,
      marginBottom: theme.space.$13
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Spinner, {
      size: "xl",
      colorScheme: "primary",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.spinner
    }), children]
  });
};
const LoadingCard = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(() => {
  const card = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(LoadingCardContainer, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_5__.CaptchaElement, {})]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Footer, {})]
  });
});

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


/***/ })

}]);
//# sourceMappingURL=sessionTasks.chunk.js.map