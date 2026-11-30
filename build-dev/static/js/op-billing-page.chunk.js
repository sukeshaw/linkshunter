(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["op-billing-page"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationBillingPage.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationBillingPage.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationBillingPage": () => (/* binding */ OrganizationBillingPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _AccountCredits_AccountCredits_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../AccountCredits/AccountCredits.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/AccountCredits/AccountCredits.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Tabs.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tabs.js");
/* harmony import */ var _hooks_useTabState_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useTabState.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useTabState.js");
/* harmony import */ var _PaymentAttempts_PaymentAttemptsList_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../PaymentAttempts/PaymentAttemptsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptsList.js");
/* harmony import */ var _PaymentMethods_PaymentMethods_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../PaymentMethods/PaymentMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentMethods/PaymentMethods.js");
/* harmony import */ var _Statements_StatementsList_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../Statements/StatementsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementsList.js");
/* harmony import */ var _Subscriptions_SubscriptionsList_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../Subscriptions/SubscriptionsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/SubscriptionsList.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/OrganizationProfile/OrganizationBillingPage.tsx
const orgTabMap = {
  0: "subscriptions",
  1: "statements",
  2: "payments"
};
const OrganizationBillingPageInternal = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  const {
    selectedTab,
    handleTabChange
  } = (0,_hooks_useTabState_js__WEBPACK_IMPORTED_MODULE_1__.useTabState)(orgTabMap);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_3__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.page,
      sx: t => ({
        gap: t.space.$8,
        color: t.colors.$colorForeground,
        isolation: "isolate"
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.profilePage,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.profilePage.setId("billing"),
        gap: 4,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.title"),
            textVariant: "h2"
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tabs, {
          value: selectedTab,
          onChange: handleTabChange,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabsList, {
            sx: t => ({
              gap: t.space.$6
            }),
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tab, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.start.headerTitle__subscriptions")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tab, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.start.headerTitle__statements")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tab, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.start.headerTitle__payments")
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanels, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: {
                width: "100%",
                flexDirection: "column"
              },
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Subscriptions_SubscriptionsList_js__WEBPACK_IMPORTED_MODULE_10__.SubscriptionsList, {
                title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.subscriptionsListSection.title"),
                switchPlansLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.subscriptionsListSection.actionLabel__switchPlan"),
                newSubscriptionLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.subscriptionsListSection.actionLabel__newSubscription"),
                manageSubscriptionLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.billingPage.subscriptionsListSection.actionLabel__manageSubscription")
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_11__.Protect, {
                condition: has => has({
                  permission: "org:sys_billing:manage"
                }),
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PaymentMethods_PaymentMethods_js__WEBPACK_IMPORTED_MODULE_12__.PaymentMethods, {})
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_AccountCredits_AccountCredits_js__WEBPACK_IMPORTED_MODULE_13__.AccountCredits, {})]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: {
                width: "100%"
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Statements_StatementsList_js__WEBPACK_IMPORTED_MODULE_14__.StatementsList, {})
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: {
                width: "100%"
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PaymentAttempts_PaymentAttemptsList_js__WEBPACK_IMPORTED_MODULE_15__.PaymentAttemptsList, {})
            })]
          })]
        })]
      })
    })
  });
});
const OrganizationBillingPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_16__.SubscriberTypeContext.Provider, {
    value: "organization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationBillingPageInternal, {})
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FullHeightLoader.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FullHeightLoader.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FullHeightLoader": () => (/* binding */ FullHeightLoader)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/FullHeightLoader.tsx
const FullHeightLoader = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    center: true,
    sx: {
      height: "100%"
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Spinner, {
      colorScheme: "primary",
      size: "lg",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.spinner
    })
  });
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


/***/ })

}]);
//# sourceMappingURL=op-billing-page.chunk.js.map