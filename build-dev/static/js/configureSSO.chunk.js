"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["configureSSO"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Pagination.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Pagination.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Pagination": () => (/* binding */ Pagination)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_chevron_left_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../icons/chevron-left.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-left.js");
/* harmony import */ var _icons_chevron_right_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../icons/chevron-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-right.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_range_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils/range.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/range.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/elements/Pagination.tsx
const PageButton = props => {
  const {
    sx,
    isActive,
    icon,
    children,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Button, {
    size: "xs",
    variant: "outline",
    sx: t => [{
      color: t.colors.$colorForeground,
      opacity: isActive ? 1 : t.opacity.$inactive,
      padding: `${t.space.$0x5} ${t.space.$0x5}`
    }, sx],
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationButton,
    ...rest,
    children: [icon && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      size: "md",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationButtonIcon,
      icon: props.icon
    }), children]
  });
};
const RowInformation = props => {
  const {
    rowInfo: {
      startingRow,
      endingRow,
      allRowsCount
    }
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText?.setId("displaying"),
      sx: t => ({
        opacity: t.opacity.$inactive
      }),
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("paginationRowText__displaying"),
      colorScheme: "secondary"
    }), " ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText?.setId("rowsCount"),
      sx: t => ({
        fontWeight: t.fontWeights.$medium
      }),
      children: startingRow === endingRow && [0, 1].includes(startingRow) ? startingRow : `${startingRow} – ${endingRow}`
    }), " ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText?.setId("displaying"),
      sx: t => ({
        opacity: t.opacity.$inactive
      }),
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("paginationRowText__of")
    }), " ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.paginationRowText?.setId("allRowsCount"),
      children: allRowsCount
    })]
  });
};
const shouldShowPageButton = (currentPage, pageToShow, siblingCount, pageCount) => {
  return Math.abs(currentPage - pageToShow) <= siblingCount || pageToShow === pageCount || pageToShow === 1;
};
const shouldShowDots = (currentPage, pageToShow, siblingCount) => {
  return Math.abs(currentPage - pageToShow) === siblingCount + 1;
};
const ThreeDots = () => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
  center: true,
  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
    colorScheme: "secondary",
    children: "..."
  })
});
const Pagination = props => {
  const {
    page,
    count,
    rowInfo,
    siblingCount = 1,
    onChange
  } = props;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    justify: rowInfo ? "between" : "center",
    align: "center",
    sx: t => ({
      fontSize: t.fontSizes.$sm,
      "*": {
        fontSize: "inherit"
      },
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.sm]: {
        flexDirection: "column",
        gap: t.space.$2
      }
    }),
    children: [rowInfo && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(RowInformation, {
      rowInfo
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
      gap: 2,
      align: "center",
      sx: {
        display: "inline-flex"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(PageButton, {
        isDisabled: page <= 1,
        icon: _icons_chevron_left_js__WEBPACK_IMPORTED_MODULE_6__["default"],
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("paginationButton__previous")),
        onClick: () => {
          onChange?.(page - 1);
        }
      }), (0,_utils_range_js__WEBPACK_IMPORTED_MODULE_7__.range)(1, count).map(p => {
        if (shouldShowPageButton(page, p, siblingCount, count)) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(PageButton, {
          isActive: p === page,
          variant: "ghost",
          onClick: () => {
            onChange?.(p);
          },
          children: p
        }, p);
        if (shouldShowDots(page, p, siblingCount)) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ThreeDots, {}, p);
        return null;
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(PageButton, {
        isDisabled: page >= count || page < 1,
        icon: _icons_chevron_right_js__WEBPACK_IMPORTED_MODULE_8__["default"],
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("paginationButton__next")),
        onClick: () => {
          onChange?.(page + 1);
        }
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-left.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-left.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgChevronLeft)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/chevron-left.svg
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
var SvgChevronLeft = function SvgChevronLeft(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M9.25 11.25 5.75 8l3.5-3.25"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-right.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-right.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgChevronRight)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/chevron-right.svg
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
var SvgChevronRight = function SvgChevronRight(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M6.75 11.25 10.25 8l-3.5-3.25"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/range.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/range.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "range": () => (/* binding */ range)
/* harmony export */ });
//#region src/utils/range.ts
const range = (min, max) => Array.from({
  length: max - min + 1
}, (_, i) => min + i);

//#endregion


/***/ })

}]);
//# sourceMappingURL=configureSSO.chunk.js.map