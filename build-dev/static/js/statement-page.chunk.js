(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["statement-page"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationStatementPage.js":
/*!********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationStatementPage.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationStatementPage": () => (/* binding */ OrganizationStatementPage)
/* harmony export */ });
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _Statements_StatementPage_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../Statements/StatementPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementPage.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/OrganizationStatementPage.tsx
const OrganizationStatementPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_1__.SubscriberTypeContext.Provider, {
    value: "organization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_Statements_StatementPage_js__WEBPACK_IMPORTED_MODULE_2__.StatementPage, {})
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/Statement.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Statements/Statement.js ***!
  \*******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Statement": () => (/* binding */ Statement)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_copy_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../icons/copy.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js");
/* harmony import */ var _icons_files_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../icons/files.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/files.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/truncateTextWithEndVisible.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/Statements/Statement.tsx
function Root(_ref) {
  let {
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementRoot,
    as: "article",
    sx: t => ({
      borderWidth: t.borderWidths.$normal,
      borderStyle: t.borderStyles.$solid,
      borderColor: t.colors.$borderAlpha100,
      borderRadius: t.radii.$lg,
      overflow: "clip"
    }),
    children
  });
}
function Header(_ref2) {
  let {
    title,
    id,
    status
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementHeader,
    as: "header",
    sx: t => ({
      padding: t.space.$4,
      background: t.colors.$neutralAlpha25,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementHeaderTitleContainer,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Heading, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementHeaderTitle,
        textVariant: "h2",
        localizationKey: title
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        sx: t => ({
          display: "flex",
          alignItems: "center",
          gap: t.space.$0x25,
          color: t.colors.$colorMutedForeground
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CopyButton, {
          copyLabel: "Copy statement ID",
          text: id
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
          colorScheme: "secondary",
          variant: "subtitle",
          children: (0,_utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_4__.truncateWithEndVisible)(id)
        })]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Badge, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementHeaderBadge,
      colorScheme: status === "open" ? "secondary" : "primary",
      sx: {
        textTransform: "capitalize"
      },
      children: status
    })]
  });
}
function Body(_ref3) {
  let {
    children
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementBody,
    children
  });
}
function Section(_ref4) {
  let {
    children
  } = _ref4;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSection,
    as: "section",
    children
  });
}
function SectionHeader(_ref5) {
  let {
    text
  } = _ref5;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionHeader,
    sx: t => ({
      paddingInline: t.space.$4,
      paddingBlock: t.space.$1,
      background: t.colors.$neutralAlpha50,
      borderBlockWidth: t.borderWidths.$normal,
      borderBlockStyle: t.borderStyles.$solid,
      borderBlockColor: t.colors.$borderAlpha100
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Heading, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionHeaderTitle,
      textVariant: "h3",
      as: "h2",
      localizationKey: text,
      sx: t => ({
        fontWeight: t.fontWeights.$medium
      })
    })
  });
}
function SectionContent(_ref6) {
  let {
    children
  } = _ref6;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContent,
    children
  });
}
function SectionContentItem(_ref7) {
  let {
    children
  } = _ref7;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentItem,
    sx: t => ({
      paddingInline: t.space.$4,
      paddingBlock: t.space.$3,
      "&:not(:first-child)": {
        borderBlockStartWidth: t.borderWidths.$normal,
        borderBlockStartStyle: t.borderStyles.$solid,
        borderBlockStartColor: t.colors.$borderAlpha100
      }
    }),
    children
  });
}
function SectionContentDetailsHeader(_ref8) {
  let {
    title,
    description,
    secondaryTitle,
    secondaryDescription
  } = _ref8;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeader,
    sx: t => ({
      marginBlockEnd: t.space.$2,
      display: "flex",
      justifyContent: "space-between"
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderItem,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        sx: t => ({
          display: "flex",
          alignItems: "center",
          gap: t.space.$1
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderItemIcon,
          icon: _icons_files_js__WEBPACK_IMPORTED_MODULE_5__["default"],
          colorScheme: "neutral"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Heading, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderTitle,
          as: "h3",
          textVariant: "h3",
          localizationKey: title
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "caption",
        colorScheme: "secondary",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderDescription,
        localizationKey: description,
        sx: {
          textTransform: "lowercase"
        }
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderItem,
      sx: {
        textAlign: "end"
      },
      children: [secondaryTitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "h3",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderSecondaryTitle,
        localizationKey: secondaryTitle
      }), secondaryDescription && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "caption",
        colorScheme: "secondary",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsHeaderSecondaryDescription,
        localizationKey: secondaryDescription
      })]
    })]
  });
}
function SectionContentDetailsList(_ref9) {
  let {
    children
  } = _ref9;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsList,
    as: "ul",
    sx: t => ({
      margin: 0,
      padding: 0,
      borderWidth: t.borderWidths.$normal,
      borderStyle: t.borderStyles.$solid,
      borderColor: t.colors.$borderAlpha100,
      borderRadius: t.radii.$md,
      overflow: "hidden"
    }),
    children
  });
}
function SectionContentDetailsListItem(_ref10) {
  let {
    labelIcon,
    label,
    valueCopyable = false,
    value,
    valueTruncated = false
  } = _ref10;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsListItem,
    as: "li",
    sx: t => ({
      margin: 0,
      paddingInline: t.space.$2,
      paddingBlock: t.space.$1x5,
      display: "flex",
      justifyContent: "space-between",
      flexWrap: "wrap",
      columnGap: t.space.$2,
      rowGap: t.space.$0x5,
      "&:not(:first-child)": {
        borderBlockStartWidth: t.borderWidths.$normal,
        borderBlockStartStyle: t.borderStyles.$solid,
        borderBlockStartColor: t.colors.$borderAlpha100
      }
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsListItemLabelContainer,
      sx: t => ({
        display: "flex",
        alignItems: "center",
        gap: t.space.$1x5
      }),
      children: [labelIcon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        icon: labelIcon,
        colorScheme: "neutral"
      }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "caption",
        colorScheme: "secondary",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsListItemLabel,
        localizationKey: label
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      sx: t => ({
        display: "flex",
        alignItems: "center",
        gap: t.space.$0x25,
        color: t.colors.$colorMutedForeground
      }),
      children: typeof value === "string" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
        children: [valueCopyable ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CopyButton, {
          copyLabel: "Copy statement ID",
          text: value
        }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
          colorScheme: "secondary",
          variant: "caption",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsListItemValue,
          children: valueTruncated ? (0,_utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_4__.truncateWithEndVisible)(value) : value
        })]
      }) : react__WEBPACK_IMPORTED_MODULE_0__.isValidElement(value) ? value : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementSectionContentDetailsListItemValue,
        colorScheme: "secondary",
        variant: "caption",
        localizationKey: value
      })
    })]
  });
}
function Footer(_ref11) {
  let {
    label,
    value
  } = _ref11;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementFooter,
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
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
      variant: "h3",
      localizationKey: label,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementFooterLabel
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementFooterValueContainer,
      sx: t => ({
        display: "flex",
        alignItems: "center",
        gap: t.space.$2x5
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "caption",
        colorScheme: "secondary",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementFooterCurrency,
        children: "USD"
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        variant: "h3",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementFooterValue,
        children: value
      })]
    })]
  });
}
function CopyButton(_ref12) {
  let {
    text,
    copyLabel = "Copy"
  } = _ref12;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_6__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.statementCopyButton,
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
const Statement = {
  Root,
  Header,
  Body,
  Section,
  SectionHeader,
  SectionContent,
  SectionContentItem,
  SectionContentDetailsHeader,
  SectionContentDetailsList,
  SectionContentDetailsListItem,
  Footer
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementPage.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementPage.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatementPage": () => (/* binding */ StatementPage)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../icons/arrow-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js");
/* harmony import */ var _icons_plus_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../icons/plus.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/plus.js");
/* harmony import */ var _icons_rotate_left_right_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../icons/rotate-left-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/rotate-left-right.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _utils_formatDate_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/formatDate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js");
/* harmony import */ var _utils_billing_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/billing.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billing.js");
/* harmony import */ var _Statement_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./Statement.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/Statement.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");


















//#region src/components/Statements/StatementPage.tsx
const StatementPage = () => {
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
    data: statement,
    isLoading,
    error
  } = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.__internal_useStatementQuery)({
    statementId: params.statementId,
    for: requesterType,
    enabled: Boolean(params.statementId)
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
          searchParams: new URLSearchParams("tab=statements")
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.title`),
          textVariant: "h2"
        })
      })
    }), !statement ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
      sx: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100%"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_10__.Alert, {
        variant: "danger",
        colorScheme: "danger",
        children: error ? translateError(error.errors[0]) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.notFound`))
      })
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.Header, {
        title: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_12__.formatDate)(statement.timestamp, "monthyear"),
        id: statement.id,
        status: statement.status
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.Body, {
        children: statement.groups.map(group => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.Section, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionHeader, {
            text: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_12__.formatDate)(group.timestamp, "long")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContent, {
            children: group.items.map(item => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentItem, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsHeader, {
                title: item.subscriptionItem.plan.name,
                description: `${item.subscriptionItem.amount ? $(item.subscriptionItem.amount) : ""} / ${item.subscriptionItem.planPeriod === "month" ? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.month")) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.year"))}`,
                secondaryTitle: $(item.amount)
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsList, {
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsListItem, {
                  label: item.chargeType === "recurring" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.itemCaption__paidForPlan`, {
                    plan: item.subscriptionItem.plan.name,
                    period: item.subscriptionItem.planPeriod
                  }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.itemCaption__subscribedAndPaidForPlan`, {
                    plan: item.subscriptionItem.plan.name,
                    period: item.subscriptionItem.planPeriod
                  }),
                  labelIcon: item.chargeType === "recurring" ? _icons_rotate_left_right_js__WEBPACK_IMPORTED_MODULE_13__["default"] : _icons_plus_js__WEBPACK_IMPORTED_MODULE_14__["default"],
                  value: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.SimpleButton, {
                    onClick: () => void navigate(`../../payment-attempt/${item.id}`),
                    variant: "link",
                    colorScheme: "primary",
                    textVariant: "buttonSmall",
                    sx: t => ({
                      gap: t.space.$1
                    }),
                    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Span, {
                      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.viewPayment")
                    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Icon, {
                      icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_15__["default"],
                      size: "sm",
                      "aria-hidden": true
                    })]
                  })
                }), item.totals?.discounts?.proration && item.totals.discounts.proration.amount.amount > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsListItem, {
                  label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("billing.proratedDiscount"),
                  value: `(${$(item.totals.discounts.proration.amount)})`
                }) : null, item.totals?.discounts?.discount && item.totals.discounts.discount.amount.amount > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsListItem, {
                  label: `${item.totals.discounts.discount.name} ${(0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_16__.getDiscountDescription)(item.totals.discounts.discount, item.totals.discounts.discount.durationInCycles, item.subscriptionItem.planPeriod, {
                    $,
                    t
                  })}`,
                  value: `(${$(item.totals.discounts.discount.amount)})`
                }) : null, item.subscriptionItem.credits && item.subscriptionItem.credits.proration && item.subscriptionItem.credits.proration.amount.amount > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsListItem, {
                  label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.itemCaption__proratedCredit`),
                  value: `(${$(item.subscriptionItem.credits.proration.amount)})`
                }) : null, item.subscriptionItem.credits && item.subscriptionItem.credits.payer && item.subscriptionItem.credits.payer.appliedAmount.amount > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.SectionContentDetailsListItem, {
                  label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.itemCaption__payerCredit`),
                  value: `(${$(item.subscriptionItem.credits.payer.appliedAmount)})`
                }) : null]
              })]
            }, item.id))
          })]
        }, group.timestamp.toISOString()))
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Statement_js__WEBPACK_IMPORTED_MODULE_11__.Statement.Footer, {
        label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(`${localizationRoot}.billingPage.statementsSection.totalPaid`),
        value: $(statement.totals.grandTotal)
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/index.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Statements/index.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StatementPage": () => (/* reexport safe */ _StatementPage_js__WEBPACK_IMPORTED_MODULE_0__.StatementPage)
/* harmony export */ });
/* harmony import */ var _StatementPage_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./StatementPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementPage.js");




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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/files.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/files.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgFiles)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/files.svg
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
var SvgFiles = function SvgFiles(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "currentColor",
    fillRule: "evenodd",
    d: "M2 3.75C2 2.784 2.784 2 3.75 2h5.5c.698 0 1.3.409 1.582 1h1.418c.966 0 1.75.784 1.75 1.75v6.5A1.75 1.75 0 0 1 12.25 13h-1.418c-.281.591-.884 1-1.582 1h-5.5A1.75 1.75 0 0 1 2 12.25zm9 7.75h1.25a.25.25 0 0 0 .25-.25v-6.5a.25.25 0 0 0-.25-.25H11zm-7.25-8a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h5.5a.25.25 0 0 0 .25-.25v-8.5a.25.25 0 0 0-.25-.25zM5 7.25a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5A.75.75 0 0 1 5 7.25m0 3a.75.75 0 0 1 .75-.75h1.5a.75.75 0 0 1 0 1.5h-1.5a.75.75 0 0 1-.75-.75",
    clipRule: "evenodd"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/rotate-left-right.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/rotate-left-right.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgRotateLeftRight)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/rotate-left-right.svg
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
var SvgRotateLeftRight = function SvgRotateLeftRight(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M13.25 2.75v3.259m0 0H9.991m3.259 0S10.9 2.75 8 2.75A5.25 5.25 0 0 0 2.845 7m0 6.25V9.991m0 0h3.259m-3.259 0s2.35 3.259 5.25 3.259A5.25 5.25 0 0 0 13.25 9"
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
//# sourceMappingURL=statement-page.chunk.js.map