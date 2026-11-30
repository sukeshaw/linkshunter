(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["payment-attempt-page"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPaymentAttemptPage.js":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPaymentAttemptPage.js ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationPaymentAttemptPage": () => (/* binding */ OrganizationPaymentAttemptPage)
/* harmony export */ });
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _PaymentAttempts_PaymentAttemptPage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../PaymentAttempts/PaymentAttemptPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptPage.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/OrganizationPaymentAttemptPage.tsx
const OrganizationPaymentAttemptPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_1__.SubscriberTypeContext.Provider, {
    value: "organization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_PaymentAttempts_PaymentAttemptPage_js__WEBPACK_IMPORTED_MODULE_2__.PaymentAttemptPage, {})
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptPage.js":
/*!*********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptPage.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PaymentAttemptPage": () => (/* binding */ PaymentAttemptPage)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_copy_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../icons/copy.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js");
/* harmony import */ var _utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/billingPlanSeats.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billingPlanSeats.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/truncateTextWithEndVisible.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js");
/* harmony import */ var _elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/LineItems.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js");
/* harmony import */ var _utils_formatDate_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/formatDate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js");
/* harmony import */ var _utils_billing_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../utils/billing.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billing.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");




















//#region src/components/PaymentAttempts/PaymentAttemptPage.tsx
const PaymentAttemptPage = () => {
  const {
    params,
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const subscriberType = (0,_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__.useSubscriberTypeContext)();
  const localizationRoot = (0,_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__.useSubscriberTypeLocalizationRoot)();
  const {
    t,
    translateError,
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const requesterType = subscriberType === "organization" ? "organization" : "user";
  const {
    data: paymentAttempt,
    isLoading,
    error
  } = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.__internal_usePaymentAttemptQuery)({
    paymentAttemptId: params.paymentAttemptId,
    for: requesterType,
    enabled: Boolean(params.paymentAttemptId)
  });
  if (isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_5__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
      sx: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Spinner, {
        colorScheme: "primary",
        sx: {
          margin: "auto",
          display: "block"
        },
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.spinner
      })
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_5__.ProfileCard.Page, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Root, {
      sx: t => ({
        borderBlockEndWidth: t.borderWidths.$normal,
        borderBlockEndStyle: t.borderStyles.$solid,
        borderBlockEndColor: t.colors.$borderAlpha100,
        marginBlockEnd: t.space.$4,
        paddingBlockEnd: t.space.$4
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.BackLink, {
        onClick: () => void navigate("../../", {
          searchParams: new URLSearchParams("tab=payments")
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.start.headerTitle__payments`),
          textVariant: "h2"
        })
      })
    }), !paymentAttempt ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
      sx: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_10__.Alert, {
        variant: "danger",
        colorScheme: "danger",
        children: error ? translateError(error.errors[0]) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.paymentHistorySection.notFound`))
      })
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptRoot,
      as: "article",
      sx: t => ({
        borderWidth: t.borderWidths.$normal,
        borderStyle: t.borderStyles.$solid,
        borderColor: t.colors.$borderAlpha100,
        borderRadius: t.radii.$lg,
        overflow: "clip"
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptHeader,
        as: "header",
        sx: t => ({
          padding: t.space.$4,
          background: t.colors.$neutralAlpha25,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Span, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptHeaderTitleContainer,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Heading, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptHeaderTitle,
            textVariant: "h2",
            localizationKey: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_11__.formatDate)(paymentAttempt.paidAt || paymentAttempt.failedAt || paymentAttempt.updatedAt, "long")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Span, {
            sx: t => ({
              display: "flex",
              alignItems: "center",
              gap: t.space.$0x25,
              color: t.colors.$colorMutedForeground
            }),
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CopyButton, {
              copyLabel: "Copy payment attempt ID",
              text: paymentAttempt.id
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
              colorScheme: "secondary",
              variant: "subtitle",
              children: (0,_utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_12__.truncateWithEndVisible)(paymentAttempt.id)
            })]
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Badge, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptHeaderBadge,
          colorScheme: paymentAttempt.status === "paid" ? "success" : paymentAttempt.status === "failed" ? "danger" : "primary",
          sx: {
            textTransform: "capitalize"
          },
          children: paymentAttempt.status
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PaymentAttemptBody, {
        paymentAttempt
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptFooter,
        as: "footer",
        sx: t => ({
          paddingInline: t.space.$4,
          paddingBlock: t.space.$3,
          background: t.colors.$neutralAlpha25,
          borderBlockStartWidth: t.borderWidths.$normal,
          borderBlockStartStyle: t.borderStyles.$solid,
          borderBlockStartColor: t.colors.$borderAlpha100,
          display: "flex",
          justifyContent: "space-between"
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
          variant: "h3",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.totalDue"),
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptFooterLabel
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Span, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptFooterValueContainer,
          sx: t => ({
            display: "flex",
            alignItems: "center",
            gap: t.space.$2x5
          }),
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
            variant: "caption",
            colorScheme: "secondary",
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptFooterCurrency,
            sx: {
              textTransform: "uppercase"
            },
            children: paymentAttempt.amount.currency
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
            variant: "h3",
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptFooterValue,
            children: $(paymentAttempt.amount)
          })]
        })]
      })]
    })]
  });
};
function PaymentAttemptBody(_ref) {
  let {
    paymentAttempt
  } = _ref;
  const {
    $,
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  if (!paymentAttempt) return null;
  const {
    subscriptionItem
  } = paymentAttempt;
  const catalogDiscount = paymentAttempt.totals?.discounts?.discount;
  const fee = subscriptionItem.planPeriod === "month" ? subscriptionItem.plan.fee : subscriptionItem.plan.annualMonthlyFee;
  const seatSummary = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_13__.summarizeSeatCharges)(subscriptionItem.seats != null ? (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_13__.getSeatsPerUnitTotal)(paymentAttempt.totals) : void 0);
  const seatsChargeable = seatSummary ? seatSummary.totalSeats - seatSummary.included : 0;
  const planSeatLimit = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_13__.getPlanSeatLimit)(subscriptionItem.plan);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptBody,
    sx: t => ({
      padding: t.space.$4
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: subscriptionItem.plan.name
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          prefix: subscriptionItem.planPeriod === "annual" ? "x12" : void 0,
          text: $(fee)
        })]
      }), seatSummary && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: planSeatLimit != null ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seatsWithLimit", {
            limit: planSeatLimit
          }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seats"),
          description: (() => {
            const rate = $(seatSummary.paidTier.feePerBlock);
            const isSingular = seatsChargeable === 1;
            if (seatSummary.included > 0) return isSingular ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seatBreakdownIncludedSingular", {
              totalSeats: seatSummary.totalSeats,
              included: seatSummary.included,
              rate
            }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seatBreakdownIncludedPlural", {
              totalSeats: seatSummary.totalSeats,
              included: seatSummary.included,
              chargeable: seatsChargeable,
              rate
            });
            return isSingular ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seatBreakdownSingular", {
              rate
            }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.seatBreakdownPlural", {
              chargeable: seatsChargeable,
              rate
            });
          })()
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          prefix: subscriptionItem.planPeriod === "annual" ? "x12" : void 0,
          text: $(seatSummary.paidTier.total)
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        borderTop: true,
        variant: "tertiary",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.subtotal")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          text: paymentAttempt.totals?.subtotal ? $(paymentAttempt.totals.subtotal) : ""
        })]
      }), paymentAttempt.totals?.discounts?.proration && paymentAttempt.totals.discounts.proration.amount.amount > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        variant: "tertiary",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.proratedDiscount")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          text: $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_15__.toNegativeAmount)(paymentAttempt.totals.discounts.proration.amount))
        })]
      }), catalogDiscount && catalogDiscount.amount.amount > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        variant: "tertiary",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: catalogDiscount.name,
          description: (0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_15__.getDiscountDescription)(catalogDiscount, catalogDiscount.durationInCycles, subscriptionItem.planPeriod, {
            $,
            t
          }),
          badge: catalogDiscount.promoCode ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Badge, {
            children: catalogDiscount.promoCode
          }) : null
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          text: $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_15__.toNegativeAmount)(catalogDiscount.amount))
        })]
      }), subscriptionItem.credits && subscriptionItem.credits.proration && subscriptionItem.credits.proration.amount.amount > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        variant: "tertiary",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.prorationCredit")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          text: $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_15__.toNegativeAmount)(subscriptionItem.credits.proration.amount))
        })]
      }), subscriptionItem.credits && subscriptionItem.credits.payer && subscriptionItem.credits.payer.appliedAmount.amount > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Group, {
        variant: "tertiary",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Title, {
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.accountCredit")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_14__.LineItems.Description, {
          text: $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_15__.toNegativeAmount)(subscriptionItem.credits.payer.appliedAmount))
        })]
      })]
    })
  });
}
function CopyButton(_ref2) {
  let {
    text,
    copyLabel = "Copy"
  } = _ref2;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_16__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.paymentAttemptCopyButton,
    variant: "unstyled",
    onClick: () => onCopy(),
    sx: t => ({
      color: "inherit",
      width: t.sizes.$4,
      height: t.sizes.$4,
      padding: 0,
      borderRadius: t.radii.$sm,
      "&:focus-visible": {
        outline: "2px solid",
        outlineColor: t.colors.$colorRing
      }
    }),
    focusRing: false,
    "aria-label": hasCopied ? "Copied" : copyLabel,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Icon, {
      size: "sm",
      icon: hasCopied ? _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_17__["default"] : _icons_copy_js__WEBPACK_IMPORTED_MODULE_18__["default"],
      "aria-hidden": true
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/index.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/index.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PaymentAttemptPage": () => (/* reexport safe */ _PaymentAttemptPage_js__WEBPACK_IMPORTED_MODULE_0__.PaymentAttemptPage)
/* harmony export */ });
/* harmony import */ var _PaymentAttemptPage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./PaymentAttemptPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptPage.js");




/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LineItems": () => (/* binding */ LineItems)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_copy_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../icons/copy.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/truncateTextWithEndVisible.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/elements/LineItems.tsx
function Root(_ref) {
  let {
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dl, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsRoot,
    sx: t => ({
      display: "grid",
      gridRowGap: t.space.$2
    }),
    children
  });
}
const GroupContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(void 0);
function Group(_ref2) {
  let {
    children,
    borderTop = false,
    variant = "primary"
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(GroupContext.Provider, {
    value: {
      variant
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsGroup,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsGroup.setId(variant),
      sx: t => ({
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        ...(borderTop ? {
          borderTopWidth: t.borderWidths.$normal,
          borderTopStyle: t.borderStyles.$solid,
          borderTopColor: t.colors.$borderAlpha100,
          paddingTop: t.space.$2
        } : {})
      }),
      children
    })
  });
}
const Title = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((_ref3, ref) => {
  let {
    title,
    description,
    icon,
    badge = null
  } = _ref3;
  const context = react__WEBPACK_IMPORTED_MODULE_0__.useContext(GroupContext);
  if (!context) throw new Error("LineItems.Title must be used within LineItems.Group");
  const {
    variant
  } = context;
  const textVariant = variant === "primary" ? "subtitle" : "caption";
  const descriptionElements = description ? Array.isArray(description) ? description : [description] : [];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dt, {
    ref,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitle,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitle.setId(variant),
    sx: t => ({
      display: "grid",
      color: variant === "primary" ? t.colors.$colorForeground : t.colors.$colorMutedForeground,
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t)[textVariant]
    }),
    children: [title || badge ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      sx: t => ({
        display: "inline-flex",
        alignItems: "center",
        gap: t.space.$2
      }),
      children: [icon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        size: "md",
        icon,
        "aria-hidden": true
      }) : null, title ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: title
      }) : null, badge ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
        children: badge
      }) : null]
    }) : null, descriptionElements.length > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
      children: descriptionElements.map((el, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: el,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitleDescription,
        sx: t => ({
          fontSize: t.fontSizes.$sm,
          color: t.colors.$colorMutedForeground
        })
      }, i))
    }) : null]
  });
});
function Description(_ref4) {
  let {
    text,
    prefix,
    suffix,
    truncateText = false,
    copyText = false,
    copyLabel,
    descriptionInnerAlignment = "end"
  } = _ref4;
  const context = react__WEBPACK_IMPORTED_MODULE_0__.useContext(GroupContext);
  if (!context) throw new Error("LineItems.Description must be used within LineItems.Group");
  const {
    variant
  } = context;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dd, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescription,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescription.setId(variant),
    sx: t => ({
      display: "grid",
      justifyContent: "end",
      color: variant === "tertiary" ? t.colors.$colorMutedForeground : t.colors.$colorForeground
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionInner,
      sx: t => ({
        display: "inline-flex",
        justifyContent: "flex-end",
        alignItems: descriptionInnerAlignment,
        gap: t.space.$1,
        minWidth: "0"
      }),
      children: [prefix ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: prefix,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionPrefix,
        sx: t => ({
          color: t.colors.$colorMutedForeground,
          ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).caption
        })
      }) : null, typeof text === "string" && truncateText ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(TruncatedText, {
        text
      }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: text,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionText,
        sx: t => ({
          ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).body,
          minWidth: "0",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        })
      }), typeof text === "string" && copyText ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CopyButton, {
        text,
        copyLabel
      }) : null]
    }), suffix ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      localizationKey: suffix,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionSuffix,
      sx: t => ({
        color: t.colors.$colorMutedForeground,
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).caption,
        justifySelf: "flex-end"
      })
    }) : null]
  });
}
function TruncatedText(_ref5) {
  let {
    text
  } = _ref5;
  const {
    onCopy
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionText,
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).body,
      display: "flex",
      minWidth: "0"
    }),
    onCopy: async e => {
      e.preventDefault();
      await onCopy();
    },
    children: (0,_utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_6__.truncateWithEndVisible)(text, 15)
  });
}
function CopyButton(_ref6) {
  let {
    text,
    copyLabel = "Copy"
  } = _ref6;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Button, {
    variant: "unstyled",
    onClick: () => onCopy(),
    sx: t => ({
      color: "inherit",
      width: t.sizes.$4,
      height: t.sizes.$4,
      padding: 0,
      borderRadius: t.radii.$sm,
      "&:focus-visible": {
        outline: "2px solid",
        outlineColor: t.colors.$colorRing
      }
    }),
    focusRing: false,
    "aria-label": hasCopied ? "Copied" : copyLabel,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
      size: "sm",
      icon: hasCopied ? _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__["default"] : _icons_copy_js__WEBPACK_IMPORTED_MODULE_8__["default"],
      "aria-hidden": true
    })
  });
}
const LineItems = {
  Root,
  Group,
  Title,
  Description
};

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/billing.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/billing.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getBillingPeriodLabel": () => (/* binding */ getBillingPeriodLabel),
/* harmony export */   "getDiscountDescription": () => (/* binding */ getDiscountDescription),
/* harmony export */   "toNegativeAmount": () => (/* binding */ toNegativeAmount)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");


//#region src/utils/billing.ts
function getDiscountDescription(discount, cycles, planPeriod, _ref) {
  let {
    $,
    t
  } = _ref;
  const amount = discount.effect === "percentage" && discount.percentOff !== void 0 ? `${discount.percentOff}%` : discount.amountOff ? $(discount.amountOff) : "";
  if (cycles == null) return t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("billing.discountAmount", {
    amount
  }));
  return t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("billing.discountDuration", {
    amount,
    cycles,
    period: getBillingPeriodLabel(planPeriod, cycles, t)
  }));
}
function getBillingPeriodLabel(planPeriod, cycles, t) {
  return t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)(planPeriod === "annual" ? cycles === 1 ? "billing.year" : "billing.years" : cycles === 1 ? "billing.month" : "billing.months")).toLocaleLowerCase();
}
/**
* Given a BillingMoneyAmount, convert positive values to negative. If the amount is already negative, leave it alone.
*/
function toNegativeAmount(amount) {
  if (amount.amount < 0) return amount;
  return {
    ...amount,
    amount: -amount.amount,
    amountFormatted: `-${amount.amountFormatted}`
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "formatDate": () => (/* binding */ formatDate)
/* harmony export */ });
//#region src/utils/formatDate.ts
function formatDate(date) {
  let format = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "long";
  let locale = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "en-US";
  const options = {
    month: format === "short" ? "short" : "long",
    ...(format !== "monthyear" && {
      day: "numeric"
    }),
    ...(format !== "short" && {
      year: "numeric"
    })
  };
  return new Intl.DateTimeFormat(locale, options).format(date);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "truncateWithEndVisible": () => (/* binding */ truncateWithEndVisible)
/* harmony export */ });
//#region src/utils/truncateTextWithEndVisible.ts
/**
* Truncates a string to show the beginning and the last N characters,
* with an ellipsis in the middle.
*
* @param {string} str - The string to truncate
* @param {number} maxLength - Maximum total length of the truncated string (including ellipsis). Default is 20.
* @param {number} endChars - Number of characters to preserve at the end. Default is 5.
* @return {string} - Truncated string with ellipsis in the middle
*
* @example
* truncateWithEndVisible('this is a very long string') // returns 'this is a ve...ring'
* truncateWithEndVisible('test@email.com', 10) // returns 'te...e.com'
*/
function truncateWithEndVisible(str) {
  let maxLength = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 20;
  let endChars = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 5;
  const ELLIPSIS = "...";
  const ELLIPSIS_LENGTH = 3;
  if (!str) return str;
  const chars = Array.from(str);
  if (chars.length <= maxLength) return str;
  if (maxLength <= endChars + ELLIPSIS_LENGTH) return ELLIPSIS + chars.slice(-endChars).join("");
  const beginLength = maxLength - endChars - ELLIPSIS_LENGTH;
  const beginPortion = chars.slice(0, beginLength).join("");
  const endPortion = chars.slice(-endChars).join("");
  return beginPortion + ELLIPSIS + endPortion;
}

//#endregion


/***/ })

}]);
//# sourceMappingURL=payment-attempt-page.chunk.js.map