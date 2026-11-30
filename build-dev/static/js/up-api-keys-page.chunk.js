"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["up-api-keys-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/APIKeysPage.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/APIKeysPage.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "APIKeysPage": () => (/* binding */ APIKeysPage)
/* harmony export */ });
/* harmony import */ var _contexts_components_APIKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/components/APIKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/APIKeys.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _APIKeys_APIKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../APIKeys/APIKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeys.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserProfile/APIKeysPage.tsx
const APIKeysPage = () => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const {
    contentRef
  } = (0,_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_1__.useUnsafeNavbarContext)();
  const {
    apiKeysProps
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!user) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_4__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
      gap: 4,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.page,
      sx: {
        isolation: "isolate"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Root, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.apiKeysPage.title"),
          textVariant: "h2"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_contexts_components_APIKeys_js__WEBPACK_IMPORTED_MODULE_9__.APIKeysContext.Provider, {
        value: {
          componentName: "APIKeys",
          ...apiKeysProps
        },
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_APIKeys_APIKeys_js__WEBPACK_IMPORTED_MODULE_10__.APIKeysPage, {
          subject: user.id,
          revokeModalRoot: contentRef
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InputWithIcon.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InputWithIcon.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InputWithIcon": () => (/* binding */ InputWithIcon)
/* harmony export */ });
/* harmony import */ var _icons_close_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/close.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/close.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _IconButton_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./IconButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/IconButton.js");
/* harmony import */ var _utils_mergeRefs_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/mergeRefs.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/mergeRefs.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_inert__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/inert */ "./node_modules/@clerk/shared/dist/inert.mjs");
/* harmony import */ var _floating_ui_react_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @floating-ui/react/utils */ "./node_modules/@floating-ui/react/dist/floating-ui.react.utils.mjs");










//#region src/elements/InputWithIcon.tsx
const InputWithIcon = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    leftIcon,
    sx,
    onClear,
    clearButtonLabel,
    clearButtonElementDescriptor,
    ...rest
  } = props;
  const internalRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  const hasClearButton = Boolean(onClear);
  const hasValue = rest.value != null && rest.value !== "";
  const handleClear = event => {
    onClear?.();
    if ((0,_floating_ui_react_utils__WEBPACK_IMPORTED_MODULE_2__.isVirtualClick)(event.nativeEvent)) internalRef.current?.focus({
      preventScroll: true
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    center: true,
    sx: {
      width: "100%",
      position: "relative"
    },
    children: [leftIcon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Box, {
      sx: theme => [{
        position: "absolute",
        insetInlineStart: theme.space.$3x5,
        width: theme.sizes.$3x5,
        height: theme.sizes.$3x5,
        pointerEvents: "none",
        display: "grid",
        placeContent: "center",
        "& svg": {
          position: "absolute",
          width: "100%",
          height: "100%"
        }
      }],
      children: leftIcon
    }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Input, {
      ...rest,
      sx: [theme => ({
        width: "100%",
        paddingInlineStart: theme.space.$10
      }), hasClearButton ? theme => ({
        paddingInlineEnd: theme.space.$10,
        "::-webkit-search-cancel-button": {
          display: "none"
        }
      }) : void 0, sx],
      ref: hasClearButton ? (0,_utils_mergeRefs_js__WEBPACK_IMPORTED_MODULE_5__.mergeRefs)(ref, internalRef) : ref
    }), hasClearButton ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_IconButton_js__WEBPACK_IMPORTED_MODULE_6__.IconButton, {
      icon: _icons_close_js__WEBPACK_IMPORTED_MODULE_7__["default"],
      "aria-label": clearButtonLabel ?? "Clear",
      variant: "ghost",
      size: "xs",
      onClick: handleClear,
      ...(0,_clerk_shared_inert__WEBPACK_IMPORTED_MODULE_1__.inertProps)(!hasValue),
      elementDescriptor: clearButtonElementDescriptor,
      sx: theme => ({
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_8__.common.inputTrailingButton(theme),
        opacity: hasValue ? 1 : 0,
        transition: `opacity ${theme.transitionDuration.$fast} ${theme.transitionTiming.$common}`
      })
    }) : null]
  });
});

//#endregion


/***/ }),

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/SearchInput.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/SearchInput.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchInput": () => (/* binding */ SearchInput)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_magnifying_glass_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/magnifying-glass.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/magnifying-glass.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _primitives_Spinner_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../primitives/Spinner.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/Spinner.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _InputWithIcon_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./InputWithIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InputWithIcon.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/elements/SearchInput.tsx
/**
* A search input preset: a magnifying-glass icon (or spinner while loading) and a trailing clear
* button that all search inputs share. The clear button uses the single `searchInputClearButton`
* appearance element and a shared clear label, so new search inputs don't introduce their own.
*/
const SearchInput = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef(function SearchInput(_ref, ref) {
  let {
    isLoading,
    leftIconElementDescriptor,
    clearButtonLabel,
    elementDescriptor,
    ...rest
  } = _ref;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_InputWithIcon_js__WEBPACK_IMPORTED_MODULE_3__.InputWithIcon, {
    ref,
    type: "search",
    autoComplete: "off",
    autoCapitalize: "none",
    spellCheck: false,
    elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.searchInput, ...(Array.isArray(elementDescriptor) ? elementDescriptor : [elementDescriptor])],
    leftIcon: isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_primitives_Spinner_js__WEBPACK_IMPORTED_MODULE_5__.Spinner, {
      size: "xs"
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Icon, {
      icon: _icons_magnifying_glass_js__WEBPACK_IMPORTED_MODULE_7__["default"],
      elementDescriptor: leftIconElementDescriptor,
      sx: theme => ({
        color: theme.colors.$colorMutedForeground
      })
    }),
    clearButtonLabel: clearButtonLabel ?? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("searchInput.action__clear")),
    clearButtonElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.searchInputClearButton,
    ...rest
  });
});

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/magnifying-glass.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/magnifying-glass.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgMagnifyingGlass)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/magnifying-glass.svg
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
var SvgMagnifyingGlass = function SvgMagnifyingGlass(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M10 10.01a4.25 4.25 0 1 0-6-6.02 4.25 4.25 0 0 0 6 6.02m0 0 3.25 3.24"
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
//# sourceMappingURL=up-api-keys-page.chunk.js.map