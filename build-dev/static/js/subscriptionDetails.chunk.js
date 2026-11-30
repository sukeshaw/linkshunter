(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["subscriptionDetails"],{

/***/ "./node_modules/copy-to-clipboard/index.js":
/*!*************************************************!*\
  !*** ./node_modules/copy-to-clipboard/index.js ***!
  \*************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

"use strict";


var deselectCurrent = __webpack_require__(/*! toggle-selection */ "./node_modules/toggle-selection/index.js");
var clipboardToIE11Formatting = {
  "text/plain": "Text",
  "text/html": "Url",
  "default": "Text"
};
var defaultMessage = "Copy to clipboard: #{key}, Enter";
function format(message) {
  var copyKey = (/mac os x/i.test(navigator.userAgent) ? "⌘" : "Ctrl") + "+C";
  return message.replace(/#{\s*key\s*}/g, copyKey);
}
function copy(text, options) {
  var debug,
    message,
    reselectPrevious,
    range,
    selection,
    mark,
    success = false;
  if (!options) {
    options = {};
  }
  debug = options.debug || false;
  try {
    reselectPrevious = deselectCurrent();
    range = document.createRange();
    selection = document.getSelection();
    mark = document.createElement("span");
    mark.textContent = text;
    // avoid screen readers from reading out loud the text
    mark.ariaHidden = "true";
    // reset user styles for span element
    mark.style.all = "unset";
    // prevents scrolling to the end of the page
    mark.style.position = "fixed";
    mark.style.top = 0;
    mark.style.clip = "rect(0, 0, 0, 0)";
    // used to preserve spaces and line breaks
    mark.style.whiteSpace = "pre";
    // do not inherit user-select (it may be `none`)
    mark.style.webkitUserSelect = "text";
    mark.style.MozUserSelect = "text";
    mark.style.msUserSelect = "text";
    mark.style.userSelect = "text";
    mark.addEventListener("copy", function (e) {
      e.stopPropagation();
      if (options.format) {
        e.preventDefault();
        if (typeof e.clipboardData === "undefined") {
          // IE 11
          debug && console.warn("unable to use e.clipboardData");
          debug && console.warn("trying IE specific stuff");
          window.clipboardData.clearData();
          var format = clipboardToIE11Formatting[options.format] || clipboardToIE11Formatting["default"];
          window.clipboardData.setData(format, text);
        } else {
          // all other browsers
          e.clipboardData.clearData();
          e.clipboardData.setData(options.format, text);
        }
      }
      if (options.onCopy) {
        e.preventDefault();
        options.onCopy(e.clipboardData);
      }
    });
    document.body.appendChild(mark);
    range.selectNodeContents(mark);
    selection.addRange(range);
    var successful = document.execCommand("copy");
    if (!successful) {
      throw new Error("copy command was unsuccessful");
    }
    success = true;
  } catch (err) {
    debug && console.error("unable to copy using execCommand: ", err);
    debug && console.warn("trying IE specific stuff");
    try {
      window.clipboardData.setData(options.format || "text", text);
      options.onCopy && options.onCopy(window.clipboardData);
      success = true;
    } catch (err) {
      debug && console.error("unable to copy using clipboardData: ", err);
      debug && console.error("falling back to prompt");
      message = format("message" in options ? options.message : defaultMessage);
      window.prompt(message, text);
    }
  } finally {
    if (selection) {
      if (typeof selection.removeRange == "function") {
        selection.removeRange(range);
      } else {
        selection.removeAllRanges();
      }
    }
    if (mark) {
      document.body.removeChild(mark);
    }
    reselectPrevious();
  }
  return success;
}
module.exports = copy;

/***/ }),

/***/ "./node_modules/toggle-selection/index.js":
/*!************************************************!*\
  !*** ./node_modules/toggle-selection/index.js ***!
  \************************************************/
/***/ ((module) => {

module.exports = function () {
  var selection = document.getSelection();
  if (!selection.rangeCount) {
    return function () {};
  }
  var active = document.activeElement;
  var ranges = [];
  for (var i = 0; i < selection.rangeCount; i++) {
    ranges.push(selection.getRangeAt(i));
  }
  switch (active.tagName.toUpperCase()) {
    // .toUpperCase handles XHTML
    case 'INPUT':
    case 'TEXTAREA':
      active.blur();
      break;
    default:
      active = null;
      break;
  }
  selection.removeAllRanges();
  return function () {
    selection.type === 'Caret' && selection.removeAllRanges();
    if (!selection.rangeCount) {
      ranges.forEach(function (range) {
        selection.addRange(range);
      });
    }
    active && active.focus();
  };
};

/***/ }),

/***/ "./node_modules/@clerk/shared/dist/inert.mjs":
/*!***************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/inert.mjs ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "inertProps": () => (/* binding */ inertProps)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/inert.ts
const major = parseInt(react__WEBPACK_IMPORTED_MODULE_0__.version, 10);
const isModernReact = major >= 19 || major === 0;
/**
* Returns props to spread onto an element to apply (or omit) the `inert` attribute
* correctly across React 18 and 19.
*
* Typed as `Record<string, unknown>` on purpose: React 18's types reject `inert` and
* React 19's type it as `boolean`, so an untyped spread sidesteps both type-level shapes
* regardless of which `@types/react` a consumer compiles against.
*
* @param active - Whether the element should be inert.
*/
function inertProps(active) {
  if (!active) return {};
  return {
    inert: isModernReact ? true : ""
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SubscriptionDetails/index.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SubscriptionDetails/index.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SubscriptionDetails": () => (/* binding */ SubscriptionDetails)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_users_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../icons/users.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/users.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../utils/billingPlanSeats.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billingPlanSeats.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/Plans.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Plans.js");
/* harmony import */ var _contexts_components_SubscriptionDetails_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/SubscriptionDetails.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriptionDetails.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_CardAlert_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Card/CardAlert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/CardAlert.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/LineItems.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js");
/* harmony import */ var _utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/formatDate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js");
/* harmony import */ var _Subscriptions_badge_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../Subscriptions/badge.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/badge.js");
/* harmony import */ var _elements_Avatar_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../elements/Avatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js");
/* harmony import */ var _utils_billingSubscription_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../utils/billingSubscription.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billingSubscription.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


























//#region src/components/SubscriptionDetails/index.tsx
const SubscriptionForCancellationContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext({
  confirmationOpen: false,
  setConfirmationOpen: () => {},
  subscription: null,
  setSubscription: () => {}
});
const SubscriptionDetails = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Root, {
    flow: "subscriptionDetails",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_SubscriptionDetails_js__WEBPACK_IMPORTED_MODULE_5__.SubscriptionDetailsContext.Provider, {
          value: {
            componentName: "SubscriptionDetails",
            ...props
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__.SubscriberTypeContext.Provider, {
            value: props.for,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SubscriptionDetailsInternal, {
              ...props
            })
          })
        })
      })
    })
  });
};
function useGuessableSubscription(options) {
  const {
    subscriptionItems,
    isLoading
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__.useSubscription)();
  const activeSubscription = subscriptionItems?.find(sub => sub.status === "active");
  const upcomingSubscription = subscriptionItems?.find(sub => sub.status === "upcoming");
  const pastDueSubscription = subscriptionItems?.find(sub => sub.status === "past_due");
  if (options?.or === "throw" && !activeSubscription && !pastDueSubscription) throw new Error("No active or past due subscription found");
  return {
    upcomingSubscription,
    pastDueSubscription,
    activeSubscription,
    anySubscription: upcomingSubscription || activeSubscription || pastDueSubscription,
    isLoading
  };
}
const SubscriptionDetailsInternal = props => {
  const [subscriptionForCancellation, setSubscriptionForCancellation] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [confirmationOpen, setConfirmationOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const {
    subscriptionItems,
    isLoading
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__.useSubscription)();
  const {
    activeSubscription,
    pastDueSubscription
  } = useGuessableSubscription();
  if (isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Spinner, {
    sx: {
      margin: "auto"
    }
  });
  if (!activeSubscription && !pastDueSubscription) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(SubscriptionForCancellationContext.Provider, {
    value: {
      subscription: subscriptionForCancellation,
      setSubscription: setSubscriptionForCancellation,
      confirmationOpen,
      setConfirmationOpen
    },
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Header, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.title")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Body, {
      sx: t => ({
        display: "flex",
        flexDirection: "column",
        flex: 1,
        overflowY: "auto",
        padding: t.space.$4,
        gap: t.space.$4
      }),
      children: subscriptionItems?.map(subscriptionItem => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SubscriptionCard, {
        subscription: subscriptionItem,
        ...props
      }, subscriptionItem.id))
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SubscriptionDetailsFooter, {})]
  });
};
const SubscriptionDetailsFooter = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.withCardStateProvider)(() => {
  const subscriberType = (0,_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__.useSubscriberTypeContext)();
  const {
    isLoading,
    error,
    setError,
    setLoading,
    setIdle
  } = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.useCardState)();
  const {
    subscription: selectedSubscription,
    confirmationOpen,
    setConfirmationOpen
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(SubscriptionForCancellationContext);
  const {
    data: subscription
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__.useSubscription)();
  const {
    setIsOpen
  } = (0,_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.useDrawerContext)();
  const {
    onSubscriptionCancel
  } = (0,_contexts_components_SubscriptionDetails_js__WEBPACK_IMPORTED_MODULE_5__.useSubscriptionDetailsContext)();
  const organization = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationBase)();
  const onOpenChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(open => setConfirmationOpen(open), [setConfirmationOpen]);
  const cancelSubscription = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async () => {
    if (!selectedSubscription) return;
    setError(void 0);
    setLoading();
    await selectedSubscription.cancel({
      orgId: subscriberType === "organization" ? organization?.id : void 0
    }).then(() => {
      onSubscriptionCancel?.();
      if (setIsOpen) setIsOpen(false);
    }).catch(error => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_11__.handleError)(error, [], setError);
    }).finally(() => {
      setIdle();
    });
  }, [selectedSubscription, setError, setLoading, subscriberType, organization?.id, onSubscriptionCancel, setIsOpen, setIdle]);
  if (!subscription?.nextPayment) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Footer, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SubscriptionDetailsSummary, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Confirmation, {
      open: confirmationOpen,
      onOpenChange,
      actionsSlot: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
        children: [!isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
          variant: "ghost",
          size: "sm",
          textVariant: "buttonLarge",
          onClick: () => {
            setIdle();
            setError(void 0);
            onOpenChange(false);
          },
          localizationKey: selectedSubscription?.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.keepFreeTrial") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.keepSubscription")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
          variant: "solid",
          colorScheme: "danger",
          size: "sm",
          textVariant: "buttonLarge",
          isLoading,
          onClick: () => void cancelSubscription(),
          localizationKey: selectedSubscription?.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelFreeTrial", {
            plan: selectedSubscription.plan.name
          }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscription")
        })]
      }),
      children: selectedSubscription ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Heading, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.drawerConfirmationTitle,
          as: "h2",
          textVariant: "h3",
          localizationKey: selectedSubscription?.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelFreeTrialTitle", {
            plan: selectedSubscription.plan.name
          }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscriptionTitle", {
            plan: `${selectedSubscription.status === "upcoming" ? "upcoming " : ""}${selectedSubscription.plan.name}`
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.drawerConfirmationDescription,
          colorScheme: "secondary",
          localizationKey: selectedSubscription?.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelFreeTrialAccessUntil", {
            plan: selectedSubscription.plan.name,
            date: selectedSubscription.periodEnd
          }) : selectedSubscription.status === "upcoming" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscriptionNoCharge") : selectedSubscription.status === "past_due" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscriptionPastDue") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscriptionAccessUntil", {
            plan: selectedSubscription.plan.name,
            date: selectedSubscription.periodEnd
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_CardAlert_js__WEBPACK_IMPORTED_MODULE_13__.CardAlert, {
          children: error
        })]
      }) : null
    })]
  });
});
function SubscriptionDetailsSummary() {
  const {
    activeSubscription
  } = useGuessableSubscription({
    or: "throw"
  });
  const {
    data: subscription
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__.useSubscription)();
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__.useLocalizations)();
  if (!subscription?.nextPayment || !activeSubscription) return null;
  const {
    isFreeTrial
  } = activeSubscription;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Group, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Title, {
        description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.currentBillingCycle")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Description, {
        text: activeSubscription.planPeriod === "month" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.monthly") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.annually")
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Group, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Title, {
        description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`billing.subscriptionDetails.${isFreeTrial ? "firstPaymentOn" : "nextPaymentOn"}`)
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Description, {
        text: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__.formatDate)(subscription.nextPayment.date)
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Group, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Title, {
        description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`billing.subscriptionDetails.${isFreeTrial ? "firstPaymentAmount" : "nextPaymentAmount"}`)
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_15__.LineItems.Description, {
        prefix: subscription.nextPayment.amount.currency,
        text: $(subscription.nextPayment.amount)
      })]
    })]
  });
}
const SubscriptionCardActions = _ref => {
  let {
    subscription
  } = _ref;
  const {
    portalRoot
  } = (0,_contexts_components_SubscriptionDetails_js__WEBPACK_IMPORTED_MODULE_5__.useSubscriptionDetailsContext)();
  const {
    __internal_openCheckout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const subscriberType = (0,_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__.useSubscriberTypeContext)();
  const {
    setIsOpen
  } = (0,_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.useDrawerContext)();
  const {
    revalidateAll
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_7__.usePlansContext)();
  const {
    setSubscription,
    setConfirmationOpen
  } = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(SubscriptionForCancellationContext);
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__.useLocalizations)();
  const canOrgManageBilling = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_17__.useProtect)(has => has({
    permission: "org:sys_billing:manage"
  }));
  const canManageBilling = subscriberType === "user" || canOrgManageBilling;
  const isManageable = (0,_utils_billingSubscription_js__WEBPACK_IMPORTED_MODULE_18__.isManageableSubscriptionItem)(subscription);
  const isSwitchable = (subscription.planPeriod === "month" && Boolean(subscription.plan.annualMonthlyFee) || subscription.planPeriod === "annual" && Boolean(subscription.plan.fee)) && subscription.status !== "past_due" && isManageable;
  const isCancellable = subscription.canceledAt === null && isManageable;
  const isReSubscribable = subscription.canceledAt !== null && isManageable;
  const openCheckout = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(params => {
    if (setIsOpen) setIsOpen(false);
    __internal_openCheckout({
      ...params,
      onSubscriptionComplete: () => {
        revalidateAll();
      },
      portalRoot
    });
  }, [__internal_openCheckout, revalidateAll, portalRoot, setIsOpen]);
  const actions = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => {
    if (!canManageBilling) return [];
    return [isSwitchable ? {
      label: subscription.planPeriod === "month" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.switchToAnnualWithAnnualPrice", {
        price: $(subscription.plan.annualFee, {
          style: "short"
        })
      }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.switchToMonthlyWithPrice", {
        price: $(subscription.plan.fee, {
          style: "short"
        })
      }),
      onClick: () => {
        openCheckout({
          planId: subscription.plan.id,
          planPeriod: subscription.planPeriod === "month" ? "annual" : "month",
          for: subscriberType
        });
      }
    } : null, isCancellable ? {
      isDestructive: true,
      label: subscription.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelFreeTrial", {
        plan: subscription.plan.name
      }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.cancelSubscription"),
      onClick: () => {
        setSubscription(subscription);
        setConfirmationOpen(true);
      }
    } : null, isReSubscribable ? {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.reSubscribe"),
      onClick: () => {
        openCheckout({
          planId: subscription.plan.id,
          planPeriod: subscription.planPeriod,
          for: subscriberType
        });
      }
    } : null].filter(a => a !== null);
  }, [isSwitchable, subscription, isCancellable, openCheckout, subscriberType, setSubscription, canManageBilling, isReSubscribable, setConfirmationOpen, $]);
  if (actions.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCardActions,
    gap: 2,
    sx: t => ({
      paddingInline: t.space.$3,
      paddingBlock: t.space.$3,
      borderBlockStartWidth: t.borderWidths.$normal,
      borderBlockStartStyle: t.borderStyles.$solid,
      borderBlockStartColor: t.colors.$borderAlpha100
    }),
    children: actions.map((action, index) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
      elementDescriptor: action.isDestructive ? _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCancelButton : _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsActionButton,
      variant: action.isDestructive ? "ghost" : "outline",
      colorScheme: action.isDestructive ? "danger" : void 0,
      size: "xs",
      textVariant: "buttonSmall",
      onClick: action.onClick,
      localizationKey: action.label
    }, index))
  });
};
const SubscriptionCard = _ref2 => {
  let {
    subscription
  } = _ref2;
  const {
    t,
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__.useLocalizations)();
  const subItemSeatsQty = subscription.seats?.quantity;
  const firstPaidSeatTier = subscription.seats?.tiers?.find(tier => tier.total.amount > 0);
  const monthLabel = t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.month")).toLowerCase();
  const seatLimitAndIncludedSeatsLocalizationKey = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_19__.getSeatLimitAndIncludedSeatsLocalizationKey)(subscription.plan);
  const fee = subscription.planPeriod === "month" ? subscription.plan.fee : subscription.plan.annualFee;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCard,
    sx: t => ({
      borderRadius: t.radii.$md,
      boxShadow: t.shadows.$tableBodyShadow,
      overflow: "hidden"
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCardBody,
      gap: 3,
      sx: t => ({
        padding: t.space.$3,
        background: _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_20__.common.mutedBackground(t)
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCardHeader,
        justify: "between",
        gap: 2,
        children: [subscription.plan.avatarUrl ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Avatar_js__WEBPACK_IMPORTED_MODULE_21__.Avatar, {
          boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.planDetailAvatar,
          size: _ => 40,
          title: subscription.plan.name,
          rounded: false,
          imageUrl: subscription.plan.avatarUrl
        }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          direction: "col",
          justify: "between",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCardTitle,
            variant: "h2",
            sx: t => ({
              fontSize: t.fontSizes.$lg,
              fontWeight: t.fontWeights.$semibold,
              color: t.colors.$colorForeground
            }),
            children: subscription.plan.name
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
              variant: "body",
              as: "span",
              sx: t => ({
                fontWeight: t.fontWeights.$medium,
                textTransform: "lowercase"
              }),
              children: $(fee)
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
              variant: "body",
              as: "span",
              colorScheme: "secondary",
              sx: t => ({
                fontWeight: t.fontWeights.$medium,
                textTransform: "lowercase",
                whiteSpace: "pre"
              }),
              children: ` / ${t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`billing.${subscription.planPeriod === "month" ? "month" : "year"}`))}`
            })]
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          align: "start",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Subscriptions_badge_js__WEBPACK_IMPORTED_MODULE_22__.SubscriptionBadge, {
            subscription: subscription.isFreeTrial ? {
              status: "free_trial"
            } : subscription,
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsCardBadge
          })
        })]
      })
    }), typeof subItemSeatsQty !== "undefined" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DetailRow, {
      variant: "header",
      labelNode: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
        align: "center",
        gap: 1,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
          icon: _icons_users_js__WEBPACK_IMPORTED_MODULE_23__["default"],
          size: "md",
          colorScheme: "neutral"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seats")
        })]
      }),
      valueNode: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
        gap: 1,
        align: "end",
        children: [seatLimitAndIncludedSeatsLocalizationKey ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
          variant: "subtitle",
          localizationKey: seatLimitAndIncludedSeatsLocalizationKey
        }) : null, firstPaidSeatTier && firstPaidSeatTier.quantity ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
          variant: "subtitle",
          children: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("organizationProfile.billingPage.subscriptionsListSection.paidSeatsUsage", {
            seatsQuantity: firstPaidSeatTier.quantity,
            amount: `${$(firstPaidSeatTier.feePerBlock)} / ${monthLabel}`
          }))
        }) : null]
      })
    }) : null, subscription.pastDueAt ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DetailRow, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.pastDueAt"),
      value: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__.formatDate)(subscription.pastDueAt)
    }) : null, subscription.status === "active" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DetailRow, {
        label: subscription.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.trialStartedOn") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.subscribedOn"),
        value: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__.formatDate)(subscription.createdAt)
      }), subscription.periodEnd && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DetailRow, {
        label: subscription.canceledAt ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.endsOn") : subscription.isFreeTrial ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.trialEndsOn") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.renewsAt"),
        value: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__.formatDate)(subscription.periodEnd)
      })]
    }) : null, subscription.status === "upcoming" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DetailRow, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subscriptionDetails.beginsOn"),
      value: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_16__.formatDate)(subscription.periodStart)
    }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SubscriptionCardActions, {
      subscription
    })]
  });
};
const DetailRow = _ref3 => {
  let {
    label,
    labelNode,
    value,
    valueNode,
    variant
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsDetailRow,
    justify: "between",
    align: valueNode ? "start" : "center",
    sx: t => ({
      paddingInline: t.space.$3,
      paddingBlock: t.space.$3,
      borderBlockStartWidth: t.borderWidths.$normal,
      borderBlockStartStyle: t.borderStyles.$solid,
      borderBlockStartColor: t.colors.$borderAlpha100,
      ...(variant === "header" ? {
        background: _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_20__.common.mutedBackground(t)
      } : {})
    }),
    children: [label ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsDetailRowLabel,
      localizationKey: label
    }) : null, labelNode ? labelNode : null, valueNode ? valueNode : typeof value === "string" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsDetailRowValue,
      colorScheme: "secondary",
      children: value
    }) : value ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
      localizationKey: value,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.subscriptionDetailsDetailRowValue,
      colorScheme: "secondary"
    }) : null]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriptionDetails.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriptionDetails.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SubscriptionDetailsContext": () => (/* binding */ SubscriptionDetailsContext),
/* harmony export */   "useSubscriptionDetailsContext": () => (/* binding */ useSubscriptionDetailsContext)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/contexts/components/SubscriptionDetails.ts
const SubscriptionDetailsContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useSubscriptionDetailsContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(SubscriptionDetailsContext);
  if (!context || context.componentName !== "SubscriptionDetails") throw new Error("Clerk: useSubscriptionDetailsContext called outside SubscriptionDetails.");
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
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

"use strict";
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/CardAlert.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Card/CardAlert.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CardAlert": () => (/* binding */ CardAlert)
/* harmony export */ });
/* harmony import */ var _Alert_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _Collapsible_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Collapsible.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Collapsible.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/elements/Card/CardAlert.tsx
const CardAlert = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Collapsible_js__WEBPACK_IMPORTED_MODULE_2__.Collapsible, {
    open: Boolean(props.children),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Alert_js__WEBPACK_IMPORTED_MODULE_3__.Alert, {
      variant: "danger",
      ...props
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Collapsible.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Collapsible.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Collapsible": () => (/* binding */ Collapsible)
/* harmony export */ });
/* harmony import */ var _hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../hooks/usePrefersReducedMotion.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_inert__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/inert */ "./node_modules/@clerk/shared/dist/inert.mjs");








//#region src/elements/Collapsible.tsx
if (typeof CSS !== "undefined" && "registerProperty" in CSS) try {
  CSS.registerProperty({
    name: "--cl-collapsible-mask-size",
    syntax: "<length>",
    initialValue: "0px",
    inherits: false
  });
} catch {}
function Collapsible(_ref) {
  let {
    open,
    children,
    sx
  } = _ref;
  const prefersReducedMotion = (0,_hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_2__.usePrefersReducedMotion)();
  const {
    animations
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_3__.useAppearance)().parsedOptions;
  const isMotionSafe = !prefersReducedMotion && animations;
  const [shouldRender, setShouldRender] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(open);
  const [isExpanded, setIsExpanded] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (open) {
      setShouldRender(true);
      const frame = requestAnimationFrame(() => setIsExpanded(true));
      return () => cancelAnimationFrame(frame);
    }
    setIsExpanded(false);
    if (!isMotionSafe) setShouldRender(false);
  }, [open, isMotionSafe]);
  function handleTransitionEnd(e) {
    if (e.target !== e.currentTarget) return;
    if (!open) setShouldRender(false);
  }
  const isAnimating = shouldRender && !(open && isExpanded);
  if (!shouldRender) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.collapsible,
    onTransitionEnd: handleTransitionEnd,
    sx: [t => ({
      display: "grid",
      gridTemplateRows: isExpanded ? "1fr" : "0fr",
      opacity: isExpanded ? 1 : 0,
      transition: isMotionSafe ? `grid-template-rows ${t.transitionDuration.$fast} ease-out, opacity ${t.transitionDuration.$fast} ease-out` : "none"
    }), sx],
    ...(0,_clerk_shared_inert__WEBPACK_IMPORTED_MODULE_1__.inertProps)(!open),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.collapsibleInner,
      sx: t => ({
        overflow: "hidden",
        minHeight: 0,
        "--cl-collapsible-mask-size": isAnimating ? "0.5rem" : "0px",
        maskImage: "linear-gradient(to bottom, black, black calc(100% - var(--cl-collapsible-mask-size)), transparent)",
        transition: isMotionSafe ? `--cl-collapsible-mask-size ${t.transitionDuration.$slow}` : "none"
      }),
      children
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useClipboard": () => (/* binding */ useClipboard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var copy_to_clipboard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! copy-to-clipboard */ "./node_modules/copy-to-clipboard/index.js");



//#region src/hooks/useClipboard.ts
/**
* React hook to copy content to clipboard
*
* @param text the text or value to copy
* @param {Number} [optionsOrTimeout=1500] optionsOrTimeout - delay (in ms) to switch back to initial state once copied.
* @param {Object} optionsOrTimeout
* @param {string} optionsOrTimeout.format - set the desired MIME type
* @param {number} optionsOrTimeout.timeout - delay (in ms) to switch back to initial state once copied.
*/
function useClipboard(text) {
  let optionsOrTimeout = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const [hasCopied, setHasCopied] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const {
    timeout = 1500,
    ...copyOptions
  } = typeof optionsOrTimeout === "number" ? {
    timeout: optionsOrTimeout
  } : optionsOrTimeout;
  const onCopy = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(overrideText => {
    setHasCopied(copy_to_clipboard__WEBPACK_IMPORTED_MODULE_1__(overrideText ?? text, copyOptions));
  }, [text, copyOptions]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    let timeoutId = null;
    if (hasCopied) timeoutId = window.setTimeout(() => {
      setHasCopied(false);
    }, timeout);
    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [timeout, hasCopied]);
  return {
    value: text,
    onCopy,
    hasCopied
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgCheckmark)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/checkmark.svg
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
var SvgCheckmark = function SvgCheckmark(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "m4.25 8.75 3 3 4.5-7.5"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js":
/*!**********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgCopy)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/copy.svg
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
var SvgCopy = function SvgCopy(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeWidth: 1.5,
    d: "M5.614 5.614h-.955A1.91 1.91 0 0 0 2.75 7.523v3.818a1.91 1.91 0 0 0 1.91 1.909h3.817a1.91 1.91 0 0 0 1.91-1.91v-.954M5.613 5.614v2.863a1.91 1.91 0 0 0 1.909 1.91h2.863M5.614 5.613v-.955A1.91 1.91 0 0 1 7.523 2.75h3.818a1.91 1.91 0 0 1 1.909 1.91v3.817a1.91 1.91 0 0 1-1.91 1.91h-.954"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/users.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/users.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgUsers)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/users.svg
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
var SvgUsers = function SvgUsers(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M10.402 6a1.75 1.75 0 0 0 0-3M9.5 13.25h2.949c.512 0 .893-.45.782-.926l-.208-.89a3.4 3.4 0 0 0-1.27-1.934m-3.503-5a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0m-5.48 7.824.208-.89C3.344 9.867 4.808 8.75 6.5 8.75s3.156 1.116 3.523 2.685l.208.89c.11.474-.27.925-.782.925H3.551c-.512 0-.893-.45-.782-.926"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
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

"use strict";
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
//# sourceMappingURL=subscriptionDetails.chunk.js.map