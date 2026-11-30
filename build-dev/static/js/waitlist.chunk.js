"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["waitlist"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Wizard": () => (/* binding */ Wizard),
/* harmony export */   "useWizard": () => (/* binding */ useWizard)
/* harmony export */ });
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/common/Wizard.tsx
const useWizard = function () {
  let params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const {
    defaultStep = 0,
    onNextStep
  } = params;
  const [step, setStep] = react__WEBPACK_IMPORTED_MODULE_0__.useState(defaultStep);
  return {
    nextStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
      onNextStep?.();
      setStep(s => s + 1);
    }, []),
    prevStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setStep(s => s - 1), []),
    goToStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(i => setStep(i), []),
    props: {
      step
    }
  };
};
const Wizard = props => {
  const {
    step,
    children,
    animate = true
  } = props;
  if (!animate) return react__WEBPACK_IMPORTED_MODULE_0__.Children.toArray(children)[step];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_2__.Animated, {
    children: react__WEBPACK_IMPORTED_MODULE_0__.Children.toArray(children)[step]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Waitlist/WaitlistForm.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Waitlist/WaitlistForm.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WaitlistForm": () => (/* binding */ WaitlistForm)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useLoadingStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_spinner_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../icons/spinner.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/spinner.js");
/* harmony import */ var _contexts_components_Waitlist_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/Waitlist.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Waitlist.js");
/* harmony import */ var _styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../styledSystem/animations.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/animations.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/Waitlist/WaitlistForm.tsx
const WaitlistForm = props => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const status = (0,_hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_2__.useLoadingStatus)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const ctx = (0,_contexts_components_Waitlist_js__WEBPACK_IMPORTED_MODULE_4__.useWaitlistContext)();
  const {
    formState
  } = props;
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_5__.useWizard)({
    onNextStep: () => card.setError(void 0)
  });
  const handleSubmit = async e => {
    e.preventDefault();
    status.setLoading();
    card.setLoading();
    card.setError(void 0);
    const joinWaitlistParams = {
      emailAddress: formState.emailAddress.value
    };
    await clerk.joinWaitlist(joinWaitlistParams).then(() => {
      wizard.nextStep();
      setTimeout(() => {
        if (ctx.afterJoinWaitlistUrl) navigate(ctx.afterJoinWaitlistUrl);
      }, 2e3);
    }).catch(error => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(error, [formState.emailAddress], card.setError);
    }).finally(() => {
      status.setIdle();
      card.setIdle();
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_5__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
      gap: 6,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Root, {
        showLogo: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.start.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.start.subtitle")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
        direction: "col",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.main,
        gap: 6,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.Root, {
          onSubmit: handleSubmit,
          gap: 8,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
            gap: 6,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ControlRow, {
              elementId: "emailAddress",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.PlainInput, {
                ...formState.emailAddress.props,
                isRequired: true
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
            center: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.SubmitButton, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.start.formButton")
            })
          })]
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
      gap: 6,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Root, {
        showLogo: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.success.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.success.subtitle")
        })]
      }), ctx.afterJoinWaitlistUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
        direction: "col",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.main,
        gap: 6,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
          center: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
            gap: 2,
            align: "center",
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
              icon: _icons_spinner_js__WEBPACK_IMPORTED_MODULE_14__["default"],
              sx: t => ({
                margin: "auto",
                width: t.sizes.$6,
                height: t.sizes.$6,
                animation: `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_15__.animations.spinning} 1s linear infinite`
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
              colorScheme: "secondary",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("waitlist.success.message")
            })]
          })
        })
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Waitlist/index.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Waitlist/index.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Waitlist": () => (/* binding */ Waitlist),
/* harmony export */   "WaitlistModal": () => (/* binding */ WaitlistModal)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../router/VirtualRouter.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");
/* harmony import */ var _contexts_components_Waitlist_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/Waitlist.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Waitlist.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _WaitlistForm_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./WaitlistForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Waitlist/WaitlistForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/Waitlist/index.tsx
const _Waitlist = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const ctx = (0,_contexts_components_Waitlist_js__WEBPACK_IMPORTED_MODULE_1__.useWaitlistContext)();
  const {
    signInUrl
  } = ctx;
  const formState = {
    emailAddress: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_2__.useFormControl)("emailAddress", (ctx.initialValues || {}).emailAddress || "", {
      type: "email",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldLabel__emailAddress"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldInputPlaceholder__emailAddress")
    })
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__.Flow.Root, {
    flow: "waitlist",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_WaitlistForm_js__WEBPACK_IMPORTED_MODULE_7__.WaitlistForm, {
          formState
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Action, {
          elementId: "waitlist",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("waitlist.start.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("waitlist.start.actionLink"),
            to: clerk.buildUrlWithAuth(signInUrl)
          })]
        })
      })]
    })
  });
};
const Waitlist = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_8__.withCardStateProvider)(_Waitlist);
const WaitlistModal = props => {
  const waitlistProps = {
    signInUrl: `/${_router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_9__.VIRTUAL_ROUTER_BASE_PATH}/sign-in`,
    ...props,
    routing: "virtual"
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_10__.Route, {
    path: "waitlist",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_components_Waitlist_js__WEBPACK_IMPORTED_MODULE_1__.WaitlistContext.Provider, {
      value: {
        ...waitlistProps,
        componentName: "Waitlist",
        mode: "modal"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Waitlist, {})
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Waitlist.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Waitlist.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WaitlistContext": () => (/* binding */ WaitlistContext),
/* harmony export */   "useWaitlistContext": () => (/* binding */ useWaitlistContext)
/* harmony export */ });
/* harmony import */ var _OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../OptionsContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/OptionsContext.js");
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/utils.js");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/url */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");







//#region src/contexts/components/Waitlist.ts
const WAITLIST_INITIAL_VALUE_KEYS = ["email_address"];
const WaitlistContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useWaitlistContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(WaitlistContext);
  const {
    displayConfig
  } = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const options = (0,_OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__.useOptions)();
  const {
    queryString
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const initialValuesFromQueryParams = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.getInitialValuesFromQueryParams)(queryString, WAITLIST_INITIAL_VALUE_KEYS), []);
  if (!context || context.componentName !== "Waitlist") throw new Error("Clerk: useWaitlistContext called outside Waitlist.");
  const {
    componentName,
    ...ctx
  } = context;
  let signInUrl = ctx.signInUrl || options.signInUrl || displayConfig.signInUrl;
  signInUrl = (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_1__.buildURL)({
    base: signInUrl
  }, {
    stringify: true
  });
  return {
    ...ctx,
    componentName,
    signInUrl,
    initialValues: {
      ...initialValuesFromQueryParams
    }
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/spinner.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/spinner.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgSpinner)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/spinner.svg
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
var SvgSpinner = function SvgSpinner(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "currentColor",
    d: "M8 3.5A.75.75 0 1 0 8 2a.75.75 0 0 0 0 1.5M13.25 8.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M2.75 8.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M4.3 5.04a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M11.7 5.04a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M4.3 12.47a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M11.7 12.47a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5M8 14a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeWidth: 1.5,
    d: "M12.107 11.378A5.25 5.25 0 0 0 11.27 4"
  })));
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
//# sourceMappingURL=waitlist.chunk.js.map