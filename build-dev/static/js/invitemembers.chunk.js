"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["invitemembers"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/InviteMembers/InviteMembers.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/InviteMembers/InviteMembers.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InviteMembersModal": () => (/* binding */ InviteMembersModal)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _OrganizationProfile_InviteMembersForm_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../OrganizationProfile/InviteMembersForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InviteMembersForm.js");
/* harmony import */ var _OrganizationProfile_InviteMembersScreen_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../OrganizationProfile/InviteMembersScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InviteMembersScreen.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/InviteMembers/InviteMembers.tsx
const InviteMembersModalInner = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(() => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__.useWizard)({
    onNextStep: () => card.setError(void 0)
  });
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.invitePage.title");
  const subtitle = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.invitePage.subtitle");
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Content, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__.Wizard, {
        ...wizard.props,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_6__.FormContainer, {
          headerTitle: title,
          headerTitleTextVariant: "h2",
          headerSubtitle: subtitle,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationProfile_InviteMembersForm_js__WEBPACK_IMPORTED_MODULE_7__.InviteMembersForm, {
            onSuccess: wizard.nextStep,
            hideResetButton: true
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_6__.FormContainer, {
          headerTitle: title,
          headerTitleTextVariant: "h2",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationProfile_InviteMembersScreen_js__WEBPACK_IMPORTED_MODULE_8__.InvitationsSentMessage, {})
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Footer, {})]
  });
});
const InviteMembersModal = _props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_9__.Route, {
    path: "inviteMembers",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_10__.SubscriberTypeContext.Provider, {
      value: "organization",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_11__.Protect, {
        permission: "org:sys_memberships:manage",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InviteMembersModalInner, {})
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/InviteMembers/index.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/InviteMembers/index.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InviteMembersModal": () => (/* reexport safe */ _InviteMembers_js__WEBPACK_IMPORTED_MODULE_0__.InviteMembersModal)
/* harmony export */ });
/* harmony import */ var _InviteMembers_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./InviteMembers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/InviteMembers/InviteMembers.js");



/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormButtonContainer": () => (/* binding */ FormButtonContainer),
/* harmony export */   "FormButtons": () => (/* binding */ FormButtons)
/* harmony export */ });
/* harmony import */ var _hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../hooks/useNavigateToFlowStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Form_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/FormButtons.tsx
const FormButtons = props => {
  const {
    isDisabled,
    onReset,
    submitLabel,
    resetLabel,
    hideReset,
    ...rest
  } = props;
  const {
    navigateToFlowStart
  } = (0,_hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_0__.useNavigateToFlowStart)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(FormButtonContainer, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Form_js__WEBPACK_IMPORTED_MODULE_2__.Form.SubmitButton, {
      block: false,
      isDisabled,
      localizationKey: submitLabel || (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.formButtonPrimary__save"),
      ...rest
    }), !hideReset && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Form_js__WEBPACK_IMPORTED_MODULE_2__.Form.ResetButton, {
      localizationKey: resetLabel || (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.formButtonReset"),
      block: false,
      onClick: onReset || navigateToFlowStart
    })]
  });
};
const FormButtonContainer = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    direction: "rowReverse",
    gap: 2,
    ...props,
    children: props.children
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormContainer": () => (/* binding */ FormContainer)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _Header_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/FormContainer.tsx
const FormContainer = props => {
  const {
    headerTitle,
    headerTitleTextVariant = "h3",
    headerSubtitle,
    headerSubtitleTextVariant = "body",
    badgeText,
    children,
    sx,
    ...rest
  } = props;
  const card = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.formContainer,
    gap: 8,
    ...rest,
    sx: [sx],
    children: [(headerTitle || headerSubtitle) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Root, {
      badgeText,
      children: [headerTitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Title, {
        textVariant: headerTitleTextVariant,
        ...(typeof headerTitle === "string" ? {
          children: headerTitle
        } : {
          localizationKey: headerTitle
        })
      }), headerSubtitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Subtitle, {
        variant: headerSubtitleTextVariant,
        ...(typeof headerSubtitle === "string" ? {
          children: headerSubtitle
        } : {
          localizationKey: headerSubtitle
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
      gap: 8,
      children
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js":
/*!**************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useFetch": () => (/* binding */ useFetch)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/useFetch.ts
/**
* Global cache for storing status of fetched resources
*/
let requestCache = /* @__PURE__ */new Map();
/**
* A set to store subscribers in order to notify when the value of a key of `requestCache` changes
*/
const subscribers = /* @__PURE__ */new Set();
const serialize = key => typeof key === "string" ? key : JSON.stringify(key);
const useCache = function (key) {
  let serializer = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : serialize;
  const serializedKey = serializer(key);
  const get = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => requestCache.get(serializedKey), [serializedKey]);
  const set = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(data => {
    requestCache.set(serializedKey, typeof data === "function" ? data(get()) : data);
    subscribers.forEach(callback => callback());
  }, [serializedKey]);
  const clear = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    set({
      isLoading: false,
      isValidating: false,
      data: null,
      error: null,
      cachedAt: void 0
    });
  }, [set]);
  return {
    getCache: get,
    setCache: set,
    subscribeCache: (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(callback => {
      subscribers.add(callback);
      return () => subscribers.delete(callback);
    }, []),
    clearCache: clear
  };
};
/**
* A simple data fetching hook with caching support.
* @param fetcher If fetcher is undefined no action will be performed
* @param params
* @param options
* @param resourceId
*/
const useFetch = (fetcher, params, options, resourceId) => {
  const cacheKey = {
    resourceId,
    params
  };
  const {
    subscribeCache,
    getCache,
    setCache,
    clearCache
  } = useCache(cacheKey);
  const {
    subscribeCache: subscribeRevalidationCounter,
    getCache: getRevalidationCounter,
    setCache: setRevalidationCounter
  } = useCache({
    ...cacheKey,
    rv: true
  });
  const staleTime = options?.staleTime ?? 1e3 * 60 * 2;
  const throttleTime = options?.throttleTime || 0;
  const fetcherRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(fetcher);
  if (throttleTime < 0) throw new Error("ClerkJS: A negative value for `throttleTime` is not allowed ");
  const cached = (0,react__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(subscribeCache, getCache);
  const revalidateCache = (0,react__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(subscribeRevalidationCounter, getRevalidationCounter);
  const revalidate = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    setCache(d => ({
      ...d,
      cachedAt: 0
    }));
    setRevalidationCounter(d => ({
      isLoading: false,
      isValidating: false,
      error: null,
      data: (d?.data || 0) + 1
    }));
  }, [setCache, setRevalidationCounter]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    fetcherRef.current = fetcher;
    const fetcherMissing = !fetcherRef.current;
    const isCacheStale = typeof getCache()?.cachedAt === "undefined" ? true : Date.now() - (getCache()?.cachedAt || 0) >= staleTime;
    const isRequestOnGoing = getCache()?.isValidating ?? false;
    if (fetcherMissing || !isCacheStale || isRequestOnGoing) return;
    const d = performance.now();
    setCache({
      data: getCache()?.data ?? null,
      isLoading: !getCache()?.data,
      isValidating: true,
      error: null
    });
    fetcherRef.current(params).then(result => {
      if (typeof result !== "undefined") {
        const data = Array.isArray(result) ? result : typeof result === "object" ? {
          ...result
        } : result;
        const waitTime = throttleTime - (performance.now() - d);
        setTimeout(() => {
          setCache({
            data,
            isLoading: false,
            isValidating: false,
            error: null,
            cachedAt: Date.now()
          });
          options?.onSuccess?.(data);
        }, waitTime);
      }
    }).catch(e => {
      setCache({
        data: getCache()?.data ?? null,
        isLoading: false,
        isValidating: false,
        error: e,
        cachedAt: Date.now()
      });
      if (e) options?.onError?.(e);
    });
  }, [serialize(params), setCache, getCache, revalidateCache]);
  return {
    ...cached,
    setCache,
    invalidate: clearCache,
    revalidate
  };
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=invitemembers.chunk.js.map