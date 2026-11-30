"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["protectcheck"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheckModal/index.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheckModal/index.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProtectCheckModal": () => (/* binding */ ProtectCheckModal)
/* harmony export */ });
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useProtectCheckRunner.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useProtectCheckRunner.js");
/* harmony import */ var _ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../ProtectCheck/ProtectCheckCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheck/ProtectCheckCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/ProtectCheckModal/index.tsx
const flowOf = resource => resource.pathRoot.endsWith("sign_ups") ? "signUp" : "signIn";
const ProtectCheckModalCard = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(_ref => {
  let {
    resource,
    onResolved,
    onFailed
  } = _ref;
  const runner = (0,_hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_2__.useProtectCheckRunner)({
    getProtectCheck: () => resource.protectCheck,
    getResource: () => resource,
    reload: () => resource.reload(),
    submitProtectCheck: params => resource.submitProtectCheck(params),
    onResolved: (updated, isCancelled) => {
      if (!isCancelled() && !updated.protectCheck) onResolved();
      return Promise.resolve();
    },
    onError: onFailed
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_4__.ProtectCheckCard, {
    flow: flowOf(resource),
    runner
  });
});
function ProtectCheckModal(props) {
  const {
    resource,
    onResolved
  } = props;
  const isClearOnMount = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!resource.protectCheck).current;
  const didReportClearRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isClearOnMount && !didReportClearRef.current) {
      didReportClearRef.current = true;
      onResolved();
    }
  }, [isClearOnMount, onResolved]);
  if (isClearOnMount) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
    path: "protect-check",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)("div", {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Root, {
        flow: "protectCheck",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ProtectCheckModalCard, {
              ...props
            })
          })
        })
      })
    })
  });
}
ProtectCheckModal.displayName = "ProtectCheckModal";

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheck/ProtectCheckCard.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheck/ProtectCheckCard.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProtectCheckCard": () => (/* binding */ ProtectCheckCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _hooks_useSpinDelay_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useSpinDelay.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSpinDelay.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/ProtectCheck/ProtectCheckCard.tsx
const localizationKeysByFlow = {
  signIn: {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signIn.protectCheck.title"),
    subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signIn.protectCheck.subtitle"),
    loading: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signIn.protectCheck.loading"),
    retryButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signIn.protectCheck.retryButton")
  },
  signUp: {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signUp.protectCheck.title"),
    subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signUp.protectCheck.subtitle"),
    loading: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signUp.protectCheck.loading"),
    retryButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("signUp.protectCheck.retryButton")
  }
};
const ProtectCheckCard = _ref => {
  let {
    flow,
    runner
  } = _ref;
  const {
    containerRef,
    isRunning,
    isWidgetVisible,
    error,
    retry
  } = runner;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const keys = localizationKeysByFlow[flow];
  const showSpinner = (0,_hooks_useSpinDelay_js__WEBPACK_IMPORTED_MODULE_2__.useSpinDelay)(isRunning, {
    delay: 300
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__.Flow.Part, {
    part: "protectCheck",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
            localizationKey: keys.title
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Subtitle, {
            localizationKey: keys.subtitle
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Alert, {
          children: error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.main,
          gap: 6,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
            ref: containerRef,
            id: "clerk-protect-check",
            "aria-busy": isRunning,
            style: {
              display: "block",
              alignSelf: "center",
              position: isWidgetVisible ? "static" : "absolute"
            }
          }), showSpinner && !error && !isWidgetVisible ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Flex, {
            center: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Spinner, {
              size: "lg",
              colorScheme: "primary",
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.spinner,
              "aria-label": t(keys.loading)
            })
          }) : null, error ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Button, {
            onClick: retry,
            localizationKey: keys.retryButton
          }) : null]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Footer, {})]
    })
  });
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Divider.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Divider.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Divider": () => (/* binding */ Divider),
/* harmony export */   "VerticalDivider": () => (/* binding */ VerticalDivider)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/elements/Divider.tsx
const Divider = props => {
  const {
    dividerText,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    center: true,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.dividerRow,
    ...rest,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DividerLine, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      localizationKey: !dividerText ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("dividerText") : dividerText,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.dividerText,
      variant: "body",
      colorScheme: "secondary",
      sx: t => ({
        margin: `0 ${t.space.$4}`
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DividerLine, {})]
  });
};
const VerticalDivider = props => {
  const {
    sx,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    center: true,
    direction: "col",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.dividerColumn,
    sx: [t => ({
      height: t.space.$6
    }), sx],
    ...rest,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(DividerLine, {
      vertical: true
    })
  });
};
const DividerLine = props => {
  const styles = props?.vertical ? {
    width: "1px"
  } : {
    height: "1px"
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.dividerLine,
    sx: t => ({
      flex: "1",
      backgroundColor: t.colors.$borderAlpha100,
      ...styles
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Header": () => (/* binding */ Header)
/* harmony export */ });
/* harmony import */ var _icons_arrow_left_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/arrow-left.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-left.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ApplicationLogo.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ApplicationLogo.js");
/* harmony import */ var _Divider_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Divider.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Divider.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/elements/Header.tsx
const Root = react__WEBPACK_IMPORTED_MODULE_0__.memo(react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    sx,
    children,
    contentSx,
    gap = 4,
    showLogo = false,
    showDivider = false,
    badgeText,
    ...rest
  } = props;
  const logoIsVisible = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)().parsedOptions.logoPlacement === "inside" && showLogo;
  const verticalDividerIsVisible = showDivider && logoIsVisible;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
    ref,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.header,
    gap,
    sx,
    ...rest,
    children: [logoIsVisible && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_5__.ApplicationLogo, {}), verticalDividerIsVisible && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Divider_js__WEBPACK_IMPORTED_MODULE_6__.VerticalDivider, {}), badgeText && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      justify: "center",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Badge, {
        localizationKey: badgeText
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
      gap: 1,
      sx: contentSx,
      ...rest,
      children
    })]
  });
}));
const Title = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const {
    sx,
    textVariant = "h2",
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Heading, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.headerTitle,
    textVariant,
    sx,
    ...rest
  });
});
const Subtitle = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const {
    sx,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.headerSubtitle,
    variant: "body",
    colorScheme: "secondary",
    sx: [{
      wordWrap: "break-word"
    }, sx],
    ...rest
  });
});
const BackLink = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const {
    sx,
    children,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Link, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.headerBackLink,
    sx: t => [{
      display: "inline-flex",
      alignItems: "center",
      gap: t.space.$2,
      width: "fit-content",
      "&:hover": {
        textDecoration: "none"
      }
    }, sx],
    ...rest,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Icon, {
      icon: _icons_arrow_left_js__WEBPACK_IMPORTED_MODULE_7__["default"],
      sx: t => ({
        color: t.colors.$colorForeground,
        "[dir=\"rtl\"] &": {
          transform: "scaleX(-1)"
        }
      })
    }), children]
  });
});
const Header = {
  Root,
  Title,
  Subtitle,
  BackLink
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useProtectCheckRunner.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useProtectCheckRunner.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useProtectCheckRunner": () => (/* binding */ useProtectCheckRunner)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");









//#region src/hooks/useProtectCheckRunner.ts
/**
* Shared driver for the `<SignInProtectCheck />` and `<SignUpProtectCheck />` cards. The challenge
* lifecycle itself lives in `runProtectCheck` from `@clerk/shared`. This hook binds it to the
* card's spinner, error, and continuation.
*
* Must be called from within a `CardStateProvider`.
*/
function useProtectCheckRunner(params) {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)().__internal_protectChallengeLoadTimeoutMs;
  (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__.useEnvironment)().protectConfig?.challenge_load_timeout_ms;
  const paramsRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(params);
  paramsRef.current = params;
  const reportError = err => {
    const {
      onError
    } = paramsRef.current;
    if (onError) {
      onError(err);
      return;
    }
    try {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(err, [], card.setError);
    } catch {
      card.setError("Unable to complete action at this time. If the problem persists please contact support.");
    }
  };
  const containerRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(null);
  const isRunningRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(false);
  const runIdRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(0);
  const [isRunning, setIsRunning] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const [isWidgetVisible, setIsWidgetVisibleState] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const [retryNonce, setRetryNonce] = react__WEBPACK_IMPORTED_MODULE_1__.useState(0);
  const mountedRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(true);
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const reloadCountRef = react__WEBPACK_IMPORTED_MODULE_1__.useRef(0);
  const token = params.getProtectCheck()?.token;
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    const {
      getProtectCheck,
      onResolved
    } = paramsRef.current;
    if (!getProtectCheck() || isRunningRef.current) return;
    new AbortController();
    isRunningRef.current = false;
    setIsRunning(false);
    (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError("Protect verification is not supported in this environment", {
      code: _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.PROTECT_CHECK_UNSUPPORTED_ENVIRONMENT
    }), [], card.setError);
  }, [token, retryNonce]);
  const retry = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(() => {
    card.setError("");
    isRunningRef.current = false;
    reloadCountRef.current = 0;
    const {
      getProtectCheck,
      getResource,
      onResolved
    } = paramsRef.current;
    if (!getProtectCheck()) {
      const runId = ++runIdRef.current;
      const ownsOutcome = () => mountedRef.current && runIdRef.current === runId;
      isRunningRef.current = true;
      setIsRunning(true);
      onResolved(getResource(), () => !mountedRef.current).catch(err => {
        if (ownsOutcome()) reportError(err);
      }).finally(() => {
        if (ownsOutcome()) {
          isRunningRef.current = false;
          setIsRunning(false);
        }
      });
      return;
    }
    setRetryNonce(n => n + 1);
  }, []);
  return {
    containerRef,
    isRunning,
    isWidgetVisible,
    error: card.error,
    retry
  };
}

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSpinDelay.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useSpinDelay.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSpinDelay": () => (/* binding */ useSpinDelay)
/* harmony export */ });
/* harmony import */ var _useSafeState_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useSafeState.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");



//#region src/hooks/useSpinDelay.ts
const DEFAULT_DELAY = 0;
const DEFAULT_MIN_DURATION_MS = 425;
/**
* Smooths a transient boolean flag (typically a loading/fetching state) so the consumer never
* shows a spinner that flickers on and off within a single frame.
*
* @example
*   const isFetching = useSomeQuery();
*   const showSpinner = useSpinDelay(isFetching, { delay: 0, minDuration: 425 });
*   return showSpinner ? <Spinner /> : <Icon />;
*/
function useSpinDelay(value) {
  let {
    delay = DEFAULT_DELAY,
    minDuration = DEFAULT_MIN_DURATION_MS
  } = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const [displayed, setDisplayed] = (0,_useSafeState_js__WEBPACK_IMPORTED_MODULE_1__.useSafeState)(false);
  const shownAtRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (value && !displayed) {
      const timeout = setTimeout(() => {
        shownAtRef.current = Date.now();
        setDisplayed(true);
      }, delay);
      return () => clearTimeout(timeout);
    }
    if (!value && displayed) {
      const elapsed = shownAtRef.current != null ? Date.now() - shownAtRef.current : minDuration;
      const remaining = Math.max(0, minDuration - elapsed);
      const timeout = setTimeout(() => {
        shownAtRef.current = null;
        setDisplayed(false);
      }, remaining);
      return () => clearTimeout(timeout);
    }
  }, [value, displayed, delay, minDuration, setDisplayed]);
  return displayed;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-left.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-left.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgArrowLeft)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/arrow-left.svg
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
var SvgArrowLeft = function SvgArrowLeft(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M7.333 5 4 8m0 0 3.333 3M4 8h8"
  })));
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getAPIErrorMessage": () => (/* binding */ getAPIErrorMessage),
/* harmony export */   "getFieldError": () => (/* binding */ getFieldError),
/* harmony export */   "getGlobalError": () => (/* binding */ getGlobalError),
/* harmony export */   "handleError": () => (/* binding */ handleError)
/* harmony export */ });
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_underscore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/underscore */ "./node_modules/@clerk/shared/dist/underscore.mjs");



//#region src/utils/errorHandler.ts
const getFirstError = err => err[0];
function setFieldErrors(fieldStates, errors) {
  if (!errors || errors.length < 1) return;
  fieldStates.forEach(field => {
    let buildErrorMessage = field?.buildErrorMessage;
    if (!buildErrorMessage) buildErrorMessage = getFirstError;
    const errorsArray = errors.filter(err => {
      return err.meta?.paramName === field.id || (0,_clerk_shared_underscore__WEBPACK_IMPORTED_MODULE_1__.snakeToCamel)(err.meta?.paramName) === field.id;
    });
    const errorMessage = buildErrorMessage(errorsArray);
    if (errorsArray.length && errorMessage) field.setError(errorMessage);else field.clearFeedback();
  });
}
function parseErrors(errors) {
  return (errors || []).reduce((memo, err) => {
    if (err.meta?.paramName) memo.fieldErrors.push(err);else memo.globalErrors.push(err);
    return memo;
  }, {
    fieldErrors: Array(0),
    globalErrors: Array(0)
  });
}
const handleError = (err, fieldStates, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isKnownError)(err)) throw err;
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isMetamaskError)(err)) return handleMetamaskError(err, fieldStates, setGlobalError);
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return handleClerkApiError(err, fieldStates, setGlobalError);
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err) && err.code === "reverification_cancelled") return;
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err)) return handleClerkRuntimeError(err, fieldStates, setGlobalError);
};
function getGlobalError(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    globalErrors
  } = parseErrors(err.errors);
  if (!globalErrors.length) return;
  return globalErrors[0];
}
function getFieldError(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    fieldErrors
  } = parseErrors(err.errors);
  if (!fieldErrors.length) return;
  return fieldErrors[0];
}
function getClerkAPIErrorMessage(err) {
  return err.longMessage || err.message;
}
function getAPIErrorMessage(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err) || !err.errors.length) return;
  return getClerkAPIErrorMessage(err.errors[0]);
}
const handleMetamaskError = (err, _, setGlobalError) => {
  return setGlobalError?.(err.message);
};
const handleClerkApiError = (err, fieldStates, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    fieldErrors,
    globalErrors
  } = parseErrors(err.errors);
  setFieldErrors(fieldStates, fieldErrors);
  if (setGlobalError) {
    setGlobalError(void 0);
    const firstGlobalError = globalErrors[0];
    if (firstGlobalError) setGlobalError(firstGlobalError);
  }
};
const handleClerkRuntimeError = (err, _, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err)) return;
  if (setGlobalError) {
    setGlobalError(void 0);
    const firstGlobalError = err;
    if (firstGlobalError) setGlobalError(firstGlobalError);
  }
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=protectcheck.chunk.js.map