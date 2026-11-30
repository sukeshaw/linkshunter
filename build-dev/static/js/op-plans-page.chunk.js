"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["op-plans-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPlansPage.js":
/*!****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPlansPage.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationPlansPage": () => (/* binding */ OrganizationPlansPage)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _contexts_components_PricingTable_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/PricingTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/PricingTable.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _PricingTable_PricingTable_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../PricingTable/PricingTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PricingTable/PricingTable.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/OrganizationProfile/OrganizationPlansPage.tsx
const OrganizationPlansPageInternal = () => {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.Page, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.Root, {
      sx: t => ({
        borderBottomWidth: t.borderWidths.$normal,
        borderBottomStyle: t.borderStyles.$solid,
        borderBottomColor: t.colors.$borderAlpha100,
        marginBlockEnd: t.space.$4,
        paddingBlockEnd: t.space.$4
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.BackLink, {
        onClick: () => void navigate("../", {
          searchParams: new URLSearchParams("tab=subscriptions")
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.plansPage.title"),
          textVariant: "h2"
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
      direction: "col",
      gap: 4,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_6__.Protect, {
        condition: has => !has({
          permission: "org:sys_billing:manage"
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_7__.Alert, {
          variant: "info",
          colorScheme: "info",
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.plansPage.alerts.noPermissionsToManageBilling")
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_contexts_components_PricingTable_js__WEBPACK_IMPORTED_MODULE_8__.PricingTableContext.Provider, {
        value: {
          componentName: "PricingTable",
          mode: "modal"
        },
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_PricingTable_PricingTable_js__WEBPACK_IMPORTED_MODULE_9__.PricingTable, {})
      })]
    })]
  });
};
const OrganizationPlansPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_10__.SubscriberTypeContext.Provider, {
    value: "organization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(OrganizationPlansPageInternal, {})
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=op-plans-page.chunk.js.map