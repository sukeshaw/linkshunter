"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["up-billing-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/BillingPage.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/BillingPage.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BillingPage": () => (/* binding */ BillingPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _AccountCredits_AccountCredits_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../AccountCredits/AccountCredits.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/AccountCredits/AccountCredits.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Tabs.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tabs.js");
/* harmony import */ var _hooks_useTabState_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useTabState.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useTabState.js");
/* harmony import */ var _PaymentAttempts_PaymentAttemptsList_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../PaymentAttempts/PaymentAttemptsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/PaymentAttemptsList.js");
/* harmony import */ var _PaymentMethods_PaymentMethods_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../PaymentMethods/PaymentMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentMethods/PaymentMethods.js");
/* harmony import */ var _Statements_StatementsList_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../Statements/StatementsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/StatementsList.js");
/* harmony import */ var _Subscriptions_SubscriptionsList_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../Subscriptions/SubscriptionsList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/SubscriptionsList.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/UserProfile/BillingPage.tsx
const tabMap = {
  0: "subscriptions",
  1: "statements",
  2: "payments"
};
const BillingPageInternal = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  const {
    selectedTab,
    handleTabChange
  } = (0,_hooks_useTabState_js__WEBPACK_IMPORTED_MODULE_1__.useTabState)(tabMap);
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
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.title"),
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
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.start.headerTitle__subscriptions")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tab, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.start.headerTitle__statements")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.Tab, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.start.headerTitle__payments")
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanels, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: _ => ({
                width: "100%",
                flexDirection: "column"
              }),
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Subscriptions_SubscriptionsList_js__WEBPACK_IMPORTED_MODULE_10__.SubscriptionsList, {
                title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.subscriptionsListSection.title"),
                switchPlansLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.subscriptionsListSection.actionLabel__switchPlan"),
                newSubscriptionLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.subscriptionsListSection.actionLabel__newSubscription"),
                manageSubscriptionLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.billingPage.subscriptionsListSection.actionLabel__manageSubscription")
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PaymentMethods_PaymentMethods_js__WEBPACK_IMPORTED_MODULE_11__.PaymentMethods, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_AccountCredits_AccountCredits_js__WEBPACK_IMPORTED_MODULE_12__.AccountCredits, {})]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: {
                width: "100%"
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Statements_StatementsList_js__WEBPACK_IMPORTED_MODULE_13__.StatementsList, {})
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_9__.TabPanel, {
              sx: {
                width: "100%"
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PaymentAttempts_PaymentAttemptsList_js__WEBPACK_IMPORTED_MODULE_14__.PaymentAttemptsList, {})
            })]
          })]
        })]
      })
    })
  });
});
const BillingPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_15__.SubscriberTypeContext.Provider, {
    value: "user",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(BillingPageInternal, {})
  });
};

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tabs.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Tabs.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Tab": () => (/* binding */ Tab),
/* harmony export */   "TabPanel": () => (/* binding */ TabPanel),
/* harmony export */   "TabPanels": () => (/* binding */ TabPanels),
/* harmony export */   "Tabs": () => (/* binding */ Tabs),
/* harmony export */   "TabsList": () => (/* binding */ TabsList)
/* harmony export */ });
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_getValidReactChildren_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/getValidReactChildren.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/getValidReactChildren.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/elements/Tabs.tsx
const [TabsContext, useTabsContext] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("TabsContext");
const TabsContextProvider = props => {
  const ctxValue = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: props.value
  }), [props.value.selectedIndex, props.value.setFocusedIndex]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(TabsContext.Provider, {
    value: ctxValue,
    children: props.children
  });
};
const Tabs = props => {
  const {
    value,
    onChange,
    defaultIndex = 0,
    children
  } = props;
  const [selectedIndex, setSelectedIndex] = react__WEBPACK_IMPORTED_MODULE_0__.useState(defaultIndex);
  const [focusedIndex, setFocusedIndex] = react__WEBPACK_IMPORTED_MODULE_0__.useState(-1);
  const handleSelectedIndexChange = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(newIndex => {
    if (onChange) onChange(newIndex);else setSelectedIndex(newIndex);
  }, [onChange]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(TabsContextProvider, {
    value: {
      selectedIndex: value !== void 0 ? value : selectedIndex,
      setSelectedIndex: handleSelectedIndexChange,
      focusedIndex,
      setFocusedIndex
    },
    children
  });
};
const TabsList = props => {
  const {
    children,
    sx,
    ...rest
  } = props;
  const {
    setSelectedIndex,
    selectedIndex,
    setFocusedIndex
  } = useTabsContext();
  let index = 0;
  const childrenWithProps = (0,_utils_getValidReactChildren_js__WEBPACK_IMPORTED_MODULE_3__.getValidChildren)(children).map(child => {
    const el = react__WEBPACK_IMPORTED_MODULE_0__.cloneElement(child, {
      tabIndex: child.type === Tab ? index : void 0
    });
    index++;
    return el;
  });
  const onKeyDown = e => {
    const tabs = childrenWithProps.filter(child => !child.props?.isDisabled && child.type === Tab).map(child => child.props.tabIndex);
    const tabsLenth = tabs.length;
    const current = tabs.indexOf(selectedIndex);
    if (e.key === "ArrowLeft") {
      const prev = current === 0 ? tabs[tabsLenth - 1] : tabs[current - 1];
      setFocusedIndex(prev);
      return setSelectedIndex(prev);
    }
    if (e.key === "ArrowRight") {
      const next = tabsLenth - 1 === current ? tabs[0] : tabs[current + 1];
      setFocusedIndex(next);
      return setSelectedIndex(next);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.tabListContainer,
    onKeyDown,
    role: "tablist",
    sx: [t => ({
      borderBottomStyle: t.borderStyles.$solid,
      borderBottomWidth: t.borderWidths.$normal,
      borderColor: t.colors.$borderAlpha100
    }), sx],
    ...rest,
    children: childrenWithProps
  });
};
const Tab = props => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_6__.useLocalizations)();
  const {
    children,
    sx,
    tabIndex,
    isDisabled,
    localizationKey,
    ...rest
  } = props;
  if (tabIndex === void 0) throw new Error("Tab component must be a direct child of TabList.");
  const {
    setSelectedIndex,
    selectedIndex,
    focusedIndex,
    setFocusedIndex
  } = useTabsContext();
  const buttonRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  const isActive = tabIndex === selectedIndex;
  const isFocused = tabIndex === focusedIndex;
  const onClick = () => {
    setSelectedIndex(tabIndex);
    setFocusedIndex(-1);
  };
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (isDisabled && tabIndex === 0) setSelectedIndex(tabIndex + 1);
  }, []);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (buttonRef.current && isFocused) buttonRef.current.focus();
  }, [isFocused]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.tabButton,
    onClick,
    isDisabled,
    tabIndex: isActive ? 0 : -1,
    variant: "ghost",
    "aria-selected": isActive,
    id: `cl-tab-${tabIndex}`,
    "aria-controls": `cl-tabpanel-${tabIndex}`,
    role: "tab",
    ref: buttonRef,
    sx: [t => ({
      background: t.colors.$transparent,
      color: isActive ? t.colors.$primary500 : t.colors.$neutralAlpha700,
      gap: t.space.$1x5,
      fontWeight: t.fontWeights.$medium,
      borderBottomWidth: isActive ? t.borderWidths.$normal : 0,
      borderBottomStyle: t.borderStyles.$solid,
      borderBottomColor: t.colors.$primary500,
      marginBottom: isActive ? "-1px" : 0,
      borderRadius: 0,
      padding: `${t.space.$2x5} ${t.space.$0x25}`,
      width: "fit-content",
      "&:hover, &:focus-visible": {
        backgroundColor: t.colors.$transparent,
        boxShadow: "none"
      },
      "&:focus-visible": {
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_7__.common.focusRing(t)
      }
    }), sx],
    ...rest,
    children: [t(localizationKey), children]
  });
};
const TabPanels = props => {
  const {
    children
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: (0,_utils_getValidReactChildren_js__WEBPACK_IMPORTED_MODULE_3__.getValidChildren)(children).map((child, index) => react__WEBPACK_IMPORTED_MODULE_0__.cloneElement(child, {
      tabIndex: index
    }))
  });
};
const TabPanel = props => {
  const {
    tabIndex,
    sx,
    children,
    ...rest
  } = props;
  if (tabIndex === void 0) throw new Error("TabPanel component must be a direct child of TabPanels.");
  const {
    selectedIndex
  } = useTabsContext();
  if (!(tabIndex === selectedIndex)) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.tabPanel,
    id: `cl-tabpanel-${tabIndex}`,
    role: "tabpanel",
    tabIndex: 0,
    "aria-labelledby": `cl-tab-${tabIndex}`,
    sx: [{
      outline: 0
    }, sx],
    ...rest,
    children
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/getValidReactChildren.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/getValidReactChildren.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getValidChildren": () => (/* binding */ getValidChildren)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/utils/getValidReactChildren.ts
function getValidChildren(children) {
  return react__WEBPACK_IMPORTED_MODULE_0__.Children.toArray(children).filter(child => react__WEBPACK_IMPORTED_MODULE_0__.isValidElement(child));
}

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
//# sourceMappingURL=up-billing-page.chunk.js.map