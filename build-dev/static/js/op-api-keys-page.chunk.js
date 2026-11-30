"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["op-api-keys-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationAPIKeysPage.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationAPIKeysPage.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationAPIKeysPage": () => (/* binding */ OrganizationAPIKeysPage)
/* harmony export */ });
/* harmony import */ var _contexts_components_APIKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/APIKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/APIKeys.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _APIKeys_APIKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../APIKeys/APIKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeys.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/OrganizationProfile/OrganizationAPIKeysPage.tsx
const OrganizationAPIKeysPage = () => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const {
    contentRef
  } = (0,_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_1__.useUnsafeNavbarContext)();
  const {
    apiKeysProps
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationProfileContext)();
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_4__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
      gap: 4,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.apiKeysPage.title"),
          textVariant: "h2"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_contexts_components_APIKeys_js__WEBPACK_IMPORTED_MODULE_8__.APIKeysContext.Provider, {
        value: {
          ...apiKeysProps,
          componentName: "APIKeys"
        },
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_APIKeys_APIKeys_js__WEBPACK_IMPORTED_MODULE_9__.APIKeysPage, {
          subject: organization.id,
          revokeModalRoot: contentRef
        })
      })]
    })
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=op-api-keys-page.chunk.js.map