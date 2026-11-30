"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["createorganization"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganization.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganization.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateOrganization": () => (/* binding */ CreateOrganization),
/* harmony export */   "CreateOrganizationModal": () => (/* binding */ CreateOrganizationModal)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_CreateOrganization_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/CreateOrganization.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/CreateOrganization.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _CreateOrganizationPage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CreateOrganizationPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganizationPage.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/CreateOrganization/CreateOrganization.tsx
const CreateOrganizationInternal = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Root, {
    flow: "createOrganization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_2__.Switch, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_3__.Route, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(AuthenticatedRoutes, {})
        })
      })
    })
  });
};
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_4__.withCoreUserGuard)(() => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CreateOrganizationPage_js__WEBPACK_IMPORTED_MODULE_5__.CreateOrganizationPage, {});
});
const CreateOrganization = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.withCardStateProvider)(CreateOrganizationInternal);
const CreateOrganizationModal = props => {
  const createOrganizationProps = {
    ...props,
    routing: "virtual",
    componentName: "CreateOrganization",
    mode: "modal"
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_3__.Route, {
    path: "createOrganization",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_contexts_components_CreateOrganization_js__WEBPACK_IMPORTED_MODULE_7__.CreateOrganizationContext.Provider, {
      value: createOrganizationProps,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CreateOrganization, {})
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganizationPage.js":
/*!****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganizationPage.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateOrganizationPage": () => (/* binding */ CreateOrganizationPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_CreateOrganization_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/CreateOrganization.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/CreateOrganization.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _CreateOrganizationForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./CreateOrganizationForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganizationForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/components/CreateOrganization/CreateOrganizationPage.tsx
const CreateOrganizationPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(() => {
  const {
    closeCreateOrganization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const {
    mode,
    navigateAfterCreateOrganization,
    skipInvitationScreen
  } = (0,_contexts_components_CreateOrganization_js__WEBPACK_IMPORTED_MODULE_2__.useCreateOrganizationContext)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Root, {
    sx: t => ({
      width: t.sizes.$108
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Content, {
      sx: t => ({
        padding: `${t.space.$4} ${t.space.$5}`
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_CreateOrganizationForm_js__WEBPACK_IMPORTED_MODULE_5__.CreateOrganizationForm, {
        skipInvitationScreen,
        startPage: {
          headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("createOrganization.title")
        },
        navigateAfterCreateOrganization,
        flow: "default",
        onComplete: () => {
          if (mode === "modal") closeCreateOrganization();
        }
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Footer, {})]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/index.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/index.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateOrganization": () => (/* reexport safe */ _CreateOrganization_js__WEBPACK_IMPORTED_MODULE_0__.CreateOrganization),
/* harmony export */   "CreateOrganizationModal": () => (/* reexport safe */ _CreateOrganization_js__WEBPACK_IMPORTED_MODULE_0__.CreateOrganizationModal)
/* harmony export */ });
/* harmony import */ var _CreateOrganization_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./CreateOrganization.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganization.js");



/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "organizationListParams": () => (/* binding */ organizationListParams),
/* harmony export */   "populateCacheUpdateItem": () => (/* binding */ populateCacheUpdateItem)
/* harmony export */ });
//#region src/components/OrganizationSwitcher/utils.ts
const organizationListParams = {
  userMemberships: {
    infinite: true
  },
  userInvitations: {
    infinite: true
  },
  userSuggestions: {
    infinite: true,
    status: ["pending", "accepted"]
  }
};
const populateCacheUpdateItem = (updatedItem, itemsInfinitePages, affectTotalCount) => {
  if (typeof itemsInfinitePages === "undefined") return [{
    data: [updatedItem],
    total_count: 1
  }];
  const prevTotalCount = itemsInfinitePages?.[itemsInfinitePages.length - 1]?.total_count || 1;
  /**
  * We should "preserve" an undefined page if one is found. For example if infinite loading triggers 2 requests, page 1 & page 2, and the request for page 2 resolves first, at that point in memory itemsInfinitePages would look like this [undefined, {....}]
  * If the hook says it has fetched 2 pages but the first result is undefined, we should not return back an array with 1 item as this will end up having cacheKeys that point nowhere.
  */
  return itemsInfinitePages.map(item => {
    if (typeof item === "undefined") return item;
    const newData = item.data.map(obj => {
      if (obj.id === updatedItem.id) return {
        ...updatedItem
      };
      return obj;
    });
    return {
      ...item,
      data: newData,
      total_count: affectTotalCount === "negative" ? prevTotalCount - 1 : prevTotalCount
    };
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/CreateOrganization.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/CreateOrganization.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateOrganizationContext": () => (/* binding */ CreateOrganizationContext),
/* harmony export */   "useCreateOrganizationContext": () => (/* binding */ useCreateOrganizationContext)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils.js */ "./node_modules/@clerk/shared/dist/url.mjs");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");





//#region src/contexts/components/CreateOrganization.ts
const CreateOrganizationContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useCreateOrganizationContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(CreateOrganizationContext);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const {
    displayConfig
  } = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  if (!context || context.componentName !== "CreateOrganization") throw new Error("Clerk: useCreateOrganizationContext called outside CreateOrganization.");
  const {
    componentName,
    ...ctx
  } = context;
  const navigateAfterCreateOrganization = organization => {
    if (typeof ctx.afterCreateOrganizationUrl === "function") return navigate(ctx.afterCreateOrganizationUrl(organization));
    if (ctx.afterCreateOrganizationUrl) return navigate((0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterCreateOrganizationUrl,
      entity: organization
    }));
    return navigate(displayConfig.afterCreateOrganizationUrl);
  };
  return {
    ...ctx,
    skipInvitationScreen: ctx.skipInvitationScreen || false,
    navigateAfterCreateOrganization,
    componentName
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationAvatar.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationAvatar.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationAvatar": () => (/* binding */ OrganizationAvatar)
/* harmony export */ });
/* harmony import */ var _Avatar_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Avatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/elements/OrganizationAvatar.tsx
const OrganizationAvatar = props => {
  const {
    name = "",
    imageUrl,
    showLoadingSpinner,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_Avatar_js__WEBPACK_IMPORTED_MODULE_1__.Avatar, {
    title: name,
    initials: (name || " ")[0],
    imageUrl,
    showLoadingSpinner,
    rounded: false,
    ...rest
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=createorganization.chunk.js.map