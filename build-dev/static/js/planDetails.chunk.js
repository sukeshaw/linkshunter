"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["planDetails"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Plans/PlanDetails.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Plans/PlanDetails.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PlanDetails": () => (/* binding */ PlanDetails)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _elements_Switch_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Switch.js");
/* harmony import */ var _elements_Avatar_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Avatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");















//#region src/components/Plans/PlanDetails.tsx
const PlanDetails = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Root, {
    flow: "planDetails",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(PlanDetailsInternal, {
          ...props
        })
      })
    })
  });
};
const BodyFiller = _ref => {
  let {
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Body, {
    sx: t => ({
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      flex: 1,
      overflowY: "auto",
      padding: t.space.$4,
      gap: t.space.$4
    }),
    children
  });
};
const PlanDetailsError = _ref2 => {
  let {
    error
  } = _ref2;
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(BodyFiller, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_6__.Alert, {
      variant: "danger",
      colorScheme: "danger",
      children: translateError(error.errors[0])
    })
  });
};
const PlanDetailsInternal = _ref3 => {
  let {
    planId,
    plan: initialPlan,
    initialPlanPeriod = "month"
  } = _ref3;
  const [planPeriod, setPlanPeriod] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialPlanPeriod);
  const {
    data: plan,
    isLoading,
    error
  } = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_1__.__internal_usePlanDetailsQuery)({
    planId,
    initialPlan,
    enabled: Boolean(planId || initialPlan?.id)
  });
  if (isLoading && !initialPlan) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(BodyFiller, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Spinner, {})
  });
  if (!plan && error) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(PlanDetailsError, {
    error
  });
  if (!plan) return null;
  const features = plan.features;
  const hasFeatures = features.length > 0;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_8__.SubscriberTypeContext.Provider, {
    value: plan.forPayerType === "org" ? "organization" : "user",
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Header, {
      sx: t => !hasFeatures ? {
        flex: 1,
        borderBottomWidth: 0,
        background: t.colors.$colorBackground
      } : null,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Header, {
        plan,
        planPeriod,
        setPlanPeriod,
        closeSlot: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Close, {})
      })
    }), hasFeatures ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Body, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailCaption,
        variant: "caption",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.availableFeatures"),
        colorScheme: "secondary",
        sx: t => ({
          padding: t.space.$4,
          paddingBottom: 0
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeaturesList,
        as: "ul",
        role: "list",
        sx: t => ({
          display: "grid",
          rowGap: t.space.$6,
          padding: t.space.$4,
          margin: 0
        }),
        children: features.map(feature => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeaturesListItem,
          as: "li",
          sx: t => ({
            display: "flex",
            alignItems: "baseline",
            gap: t.space.$3
          }),
          children: [feature.avatarUrl ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Avatar_js__WEBPACK_IMPORTED_MODULE_11__.Avatar, {
            size: _ => 24,
            title: feature.name,
            initials: feature.name[0],
            rounded: false,
            imageUrl: feature.avatarUrl
          }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Span, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeaturesListItemContent,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeaturesListItemTitle,
              colorScheme: "body",
              sx: t => ({
                fontWeight: t.fontWeights.$medium
              }),
              children: feature.name
            }), feature.description ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeaturesListItemDescription,
              colorScheme: "secondary",
              sx: t => ({
                marginBlockStart: t.space.$0x25
              }),
              children: feature.description
            }) : null]
          })]
        }, feature.id))
      })]
    }) : null]
  });
};
const Header = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    plan,
    closeSlot,
    planPeriod,
    setPlanPeriod
  } = props;
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__.useLocalizations)();
  const fee = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!plan.annualMonthlyFee) return plan.fee;
    return planPeriod === "annual" ? plan.annualMonthlyFee : plan.fee;
  }, [plan, planPeriod]);
  const feeFormatted = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => {
    if (!fee) return "";
    return $(fee, {
      style: "short"
    });
  }, [fee, $]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
    ref,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailHeader,
    sx: t => ({
      width: "100%",
      padding: t.space.$4,
      position: "relative"
    }),
    children: [closeSlot ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
      sx: t => ({
        position: "absolute",
        top: t.space.$2,
        insetInlineEnd: t.space.$2
      }),
      children: closeSlot
    }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Col, {
      gap: 3,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailBadgeAvatarTitleDescriptionContainer,
      children: [plan.avatarUrl ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Avatar_js__WEBPACK_IMPORTED_MODULE_11__.Avatar, {
        boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailAvatar,
        size: _ => 40,
        title: plan.name,
        initials: plan.name[0],
        rounded: false,
        imageUrl: plan.avatarUrl,
        sx: t => ({
          marginBlockEnd: t.space.$3
        })
      }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Col, {
        gap: 1,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailTitleDescriptionContainer,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Heading, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailTitle,
          as: "h2",
          textVariant: "h2",
          children: plan.name
        }), plan.description ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailDescription,
          variant: "subtitle",
          colorScheme: "secondary",
          children: plan.description
        }) : null]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeeContainer,
      align: "center",
      wrap: "wrap",
      sx: t => ({
        marginTop: t.space.$3,
        columnGap: t.space.$1x5
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFee,
          variant: "h1",
          colorScheme: "body",
          children: feeFormatted
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailFeePeriod,
          variant: "caption",
          colorScheme: "secondary",
          sx: t => ({
            textTransform: "lowercase",
            ":before": {
              content: "\"/\"",
              marginInlineEnd: t.space.$1
            }
          }),
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.month")
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(PeriodToggle, {
      plan,
      planPeriod,
      setPlanPeriod
    })]
  });
});
const PeriodToggle = _ref4 => {
  let {
    plan,
    planPeriod,
    setPlanPeriod
  } = _ref4;
  if (plan.fee && plan.annualMonthlyFee) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.planDetailPeriodToggle,
    sx: t => ({
      display: "flex",
      marginTop: t.space.$3
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Switch_js__WEBPACK_IMPORTED_MODULE_12__.Switch, {
      isChecked: planPeriod === "annual",
      onChange: checked => setPlanPeriod(checked ? "annual" : "month"),
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.billedAnnually")
    })
  });
  if (plan.annualMonthlyFee) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.pricingTableCardFeePeriodNotice,
    variant: "caption",
    colorScheme: "secondary",
    localizationKey: plan.isDefault ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.alwaysFree") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.billedAnnuallyOnly"),
    sx: t => ({
      justifySelf: "flex-start",
      alignSelf: "center",
      marginTop: t.space.$3
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.pricingTableCardFeePeriodNotice,
    variant: "caption",
    colorScheme: "secondary",
    localizationKey: plan.isDefault ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.alwaysFree") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("billing.billedMonthlyOnly"),
    sx: t => ({
      justifySelf: "flex-start",
      alignSelf: "center",
      marginTop: t.space.$3
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SubscriberTypeContext": () => (/* binding */ SubscriberTypeContext),
/* harmony export */   "useSubscriberTypeContext": () => (/* binding */ useSubscriberTypeContext),
/* harmony export */   "useSubscriberTypeLocalizationRoot": () => (/* binding */ useSubscriberTypeLocalizationRoot)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/contexts/components/SubscriberType.ts
const DEFAUlT = "user";
const SubscriberTypeContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(DEFAUlT);
const useSubscriberTypeContext = () => (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(SubscriberTypeContext) || DEFAUlT;
const useSubscriberTypeLocalizationRoot = () => {
  return useSubscriberTypeContext() === "user" ? "userProfile" : "organizationProfile";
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Switch.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Switch.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Switch": () => (/* binding */ Switch)
/* harmony export */ });
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/Switch.tsx
const Switch = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_ref, ref) => {
  let {
    id,
    isChecked: controlledChecked,
    defaultChecked,
    onChange,
    isDisabled = false,
    label,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy
  } = _ref;
  const [internalChecked, setInternalChecked] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!!defaultChecked);
  const isControlled = controlledChecked !== void 0;
  const checked = isControlled ? controlledChecked : internalChecked;
  const handleChange = e => {
    if (isDisabled) return;
    if (!isControlled) setInternalChecked(e.target.checked);
    onChange?.(e.target.checked);
  };
  const hasInternalLabel = label !== void 0;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    ref,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.switchRoot,
    direction: "row",
    align: "center",
    as: "label",
    sx: t => ({
      position: "relative",
      isolation: "isolate",
      width: "fit-content",
      "&:has(input:focus-visible) > input + span": {
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.focusRingStyles(t)
      }
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("input", {
      id,
      type: "checkbox",
      role: "switch",
      disabled: isDisabled,
      defaultChecked,
      checked,
      onChange: handleChange,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      style: {
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.visuallyHidden(),
        inset: 0
      }
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.switchIndicator,
      as: "span",
      "data-checked": checked,
      sx: t => ({
        width: t.sizes.$6,
        height: t.sizes.$4,
        alignItems: "center",
        position: "relative",
        backgroundColor: checked ? t.colors.$primary500 : t.colors.$neutralAlpha150,
        borderRadius: 999,
        transition: "background-color 0.2s",
        opacity: isDisabled ? .6 : 1,
        cursor: isDisabled ? "not-allowed" : "pointer",
        outline: "none",
        boxSizing: "border-box",
        boxShadow: "0px 0px 0px 1px rgba(0, 0, 0, 0.06) inset"
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
        as: "span",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.switchThumb,
        sx: t => ({
          position: "absolute",
          left: t.sizes.$0x5,
          width: t.sizes.$3,
          height: t.sizes.$3,
          borderRadius: "50%",
          backgroundColor: t.colors.$colorBackground,
          boxShadow: t.shadows.$switchControl,
          transform: `translateX(${checked ? t.sizes.$2 : 0})`,
          transition: "transform 0.2s",
          zIndex: 1
        })
      })
    }), hasInternalLabel ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
      as: "span",
      variant: "caption",
      colorScheme: "secondary",
      localizationKey: label,
      sx: t => ({
        paddingInlineStart: t.sizes.$2,
        cursor: isDisabled ? "not-allowed" : "pointer",
        userSelect: "none"
      })
    }) : null]
  });
});
Switch.displayName = "Switch";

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
//# sourceMappingURL=planDetails.chunk.js.map