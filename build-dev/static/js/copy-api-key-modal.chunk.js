(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["copy-api-key-modal"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "APIKeyModal": () => (/* binding */ APIKeyModal)
/* harmony export */ });
/* harmony import */ var _elements_Modal_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Modal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/APIKeys/APIKeyModal.tsx
/**
* Container styles for modals rendered within a custom portal root (e.g., UserProfile or OrganizationProfile).
* When a modalRoot is provided, the modal is scoped to that container rather than the document root,
* requiring different positioning (absolute instead of fixed) and backdrop styling.
*/
const getScopedPortalContainerStyles = modalRoot => {
  return [{
    alignItems: "center"
  }, modalRoot ? t => ({
    position: "absolute",
    insetInlineEnd: 0,
    bottom: 0,
    backgroundColor: "inherit",
    backdropFilter: `blur(${t.sizes.$2})`,
    display: "flex",
    justifyContent: "center",
    minHeight: "100%",
    height: "100%",
    width: "100%",
    borderRadius: t.radii.$lg
  }) : {}];
};
const APIKeyModal = _ref => {
  let {
    modalRoot,
    containerSx,
    ...modalProps
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Modal_js__WEBPACK_IMPORTED_MODULE_2__.Modal, {
    ...modalProps,
    portalRoot: modalRoot,
    containerSx: [getScopedPortalContainerStyles(modalRoot), containerSx]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/CopyAPIKeyModal.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/CopyAPIKeyModal.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CopyAPIKeyModal": () => (/* binding */ CopyAPIKeyModal)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../icons/clipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/ClipboardInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js");
/* harmony import */ var _APIKeyModal_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./APIKeyModal.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/APIKeys/CopyAPIKeyModal.tsx
const CopyAPIKeyModal = _ref => {
  let {
    isOpen,
    onOpen,
    onClose,
    apiKeyName,
    apiKeySecret,
    modalRoot
  } = _ref;
  const apiKeyField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_0__.useFormControl)("apiKeySecret", apiKeySecret, {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("formFieldLabel__apiKey"),
    isRequired: false
  });
  const {
    onCopy
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__.useClipboard)(apiKeySecret);
  const {
    close: closeActionCard
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__.useActionContext)();
  const handleSubmit = () => {
    onCopy();
    onClose();
    setTimeout(() => {
      closeActionCard();
    }, 100);
  };
  if (!isOpen) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_APIKeyModal_js__WEBPACK_IMPORTED_MODULE_5__.APIKeyModal, {
    handleOpen: onOpen,
    handleClose: onClose,
    canCloseModal: false,
    modalRoot,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Root, {
      role: "alertdialog",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysCopyModal,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Content, {
        sx: t => ({
          textAlign: "start",
          padding: `${t.sizes.$4} ${t.sizes.$5} ${t.sizes.$4} ${t.sizes.$6}`
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
          headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("apiKeys.copySecret.formTitle", {
            name: apiKeyName
          }),
          headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("apiKeys.copySecret.formHint"),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.Root, {
            onSubmit: handleSubmit,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysCopyModalInput,
              sx: {
                flex: 1
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.CommonInputWrapper, {
                ...apiKeyField.props,
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_10__.ClipboardInput, {
                  value: apiKeySecret,
                  readOnly: true,
                  sx: {
                    width: "100%"
                  },
                  copyIcon: _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_11__["default"],
                  copiedIcon: _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_12__["default"]
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__.FormButtons, {
              submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("apiKeys.copySecret.formButtonPrimary__copyAndClose"),
              hideReset: true,
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysCopyModalSubmitButton
            })]
          })
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClipboardInput": () => (/* binding */ ClipboardInput)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../icons/clipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js");
/* harmony import */ var _icons_shield_check_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../icons/shield-check.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/ClipboardInput.tsx
const ClipboardInput = props => {
  const {
    id,
    value,
    copyIcon = _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_0__["default"],
    copiedIcon = _icons_shield_check_js__WEBPACK_IMPORTED_MODULE_1__["default"],
    sx,
    ...rest
  } = props;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__.useClipboard)(value);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    direction: "col",
    justify: "center",
    sx: [{
      position: "relative"
    }, sx],
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Input, {
      ...rest,
      value,
      readOnly: true,
      sx: theme => ({
        paddingInlineEnd: theme.space.$7x5,
        textOverflow: "ellipsis"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Button, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldInputCopyToClipboardButton,
      variant: "ghost",
      onClick: () => onCopy(),
      sx: t => {
        return {
          position: "absolute",
          insetInlineEnd: t.space.$1,
          padding: 0,
          height: t.sizes.$6,
          aspectRatio: 1,
          borderRadius: `calc(${t.radii.$md} - ${t.space.$1})`
        };
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Icon, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldInputCopyToClipboardIcon,
        icon: hasCopied ? copiedIcon : copyIcon
      })
    })]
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgClipboard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/clipboard.svg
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
var SvgClipboard = function SvgClipboard(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M6 3.25H4.75a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H10m-4.25-.5.536 1.34a1.846 1.846 0 0 0 3.428 0l.536-1.34z"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgShieldCheck)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/shield-check.svg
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
var SvgShieldCheck = function SvgShieldCheck(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M13.25 5.9 8 2.75 2.75 5.9S3 12 7.25 13.25m2.5-2.4 1.4 1.4 2.1-3.5"
  })));
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=copy-api-key-modal.chunk.js.map