"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["organizationswitcher"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getFullName": () => (/* binding */ getFullName),
/* harmony export */   "getIdentifier": () => (/* binding */ getIdentifier),
/* harmony export */   "getInitials": () => (/* binding */ getInitials)
/* harmony export */ });
//#region src/internal/clerk-js/user.ts
const getFullName = _ref => {
  let {
    firstName,
    lastName,
    name
  } = _ref;
  return name || [firstName, lastName].join(" ").trim() || "";
};
const getInitials = _ref2 => {
  let {
    firstName,
    lastName,
    name
  } = _ref2;
  return [(firstName || "")[0], (lastName || "")[0]].join("").trim() || (name || "")[0];
};
const getIdentifier = user => {
  if (user.username) return user.username;
  if (user.primaryEmailAddress) return user.primaryEmailAddress.emailAddress;
  if (user.primaryPhoneNumber) return user.primaryPhoneNumber.phoneNumber;
  if (user.primaryWeb3Wallet) return user.primaryWeb3Wallet.web3Wallet;
  return "";
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Protect": () => (/* binding */ Protect),
/* harmony export */   "useProtect": () => (/* binding */ useProtect),
/* harmony export */   "withProtect": () => (/* binding */ withProtect)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/common/Gate.tsx
/**
* `useProtect` is just an abstraction on top of `useSession` that improves the internal DX for authorization
* @param params
*/
const useProtect = params => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  if (!session?.id) return false;
  if (typeof params === "function") return params(session.checkAuthorization);
  return session.checkAuthorization(params);
};
const Protect = protectProps => {
  const {
    children,
    fallback,
    redirectTo,
    ...restAuthorizedParams
  } = protectProps;
  const isAuthorizedUser = useProtect(typeof restAuthorizedParams.condition === "function" ? restAuthorizedParams.condition : restAuthorizedParams);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isAuthorizedUser && redirectTo) navigate(redirectTo);
  }, [isAuthorizedUser, redirectTo]);
  if (!isAuthorizedUser && fallback) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
    children: fallback
  });
  if (isAuthorizedUser) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
    children
  });
  return null;
};
function withProtect(Component, protectProps) {
  const displayName = Component.displayName || Component.name || "Component";
  const HOC = props => {
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Protect, {
      ...protectProps,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Component, {
        ...props
      })
    });
  };
  HOC.displayName = `withProtect(${displayName})`;
  return HOC;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/InfiniteListSpinner.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/InfiniteListSpinner.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InfiniteListSpinner": () => (/* binding */ InfiniteListSpinner)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/common/InfiniteListSpinner.tsx
const InfiniteListSpinner = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_, ref) => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    ref,
    sx: t => ({
      width: "100%",
      height: t.space.$12,
      position: "relative"
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      sx: {
        margin: "auto",
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translateY(-50%) translateX(-50%)"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
        size: "sm",
        colorScheme: "primary",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.spinner
      })
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/NotificationCountBadge.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/NotificationCountBadge.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NotificationCountBadge": () => (/* binding */ NotificationCountBadge)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_intl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/intl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/intl.js");
/* harmony import */ var _hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../hooks/usePrefersReducedMotion.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/animations.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/animations.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/common/NotificationCountBadge.tsx
const NotificationCountBadge = props => {
  const {
    notificationCount,
    containerSx,
    shouldAnimate = true,
    ...restProps
  } = props;
  const prefersReducedMotion = (0,_hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_0__.usePrefersReducedMotion)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const formattedNotificationCount = (0,_utils_intl_js__WEBPACK_IMPORTED_MODULE_2__.formatToCompactNumber)(notificationCount, t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("locale")));
  const enterExitAnimation = t => ({
    animation: shouldAnimate && !prefersReducedMotion ? `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_4__.animations.notificationAnimation} ${t.transitionDuration.$textField} ${t.transitionTiming.$slowBezier} 0s 1 normal forwards` : "none"
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
    justify: "center",
    align: "center",
    as: "span",
    sx: [t => ({
      marginInlineStart: t.space.$1x5
    }), containerSx],
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.NotificationBadge, {
      sx: enterExitAnimation,
      ...restProps,
      children: formattedNotificationCount
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherPopover.js":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherPopover.js ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationSwitcherPopover": () => (/* binding */ OrganizationSwitcherPopover)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_cog_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../icons/cog.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/cog.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/OrganizationSwitcher.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../common/NotificationCountBadge.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/NotificationCountBadge.js");
/* harmony import */ var _elements_Actions_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Actions.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Actions.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/PersonalWorkspacePreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js");
/* harmony import */ var _elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/PopoverCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js");
/* harmony import */ var _elements_RootBox_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/RootBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js");
/* harmony import */ var _OtherOrganizationActions_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./OtherOrganizationActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OtherOrganizationActions.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/OrganizationSwitcher/OrganizationSwitcherPopover.tsx
const OrganizationSwitcherPopover = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    close: unsafeClose,
    ...rest
  } = props;
  const close = () => unsafeClose?.(false);
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    __experimental_asStandalone
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_3__.useOrganizationSwitcherContext)();
  const {
    openOrganizationProfile,
    openCreateOrganization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const getContainer = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.usePortalRoot)();
  const {
    organization: currentOrg
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    isLoaded,
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)();
  const {
    hidePersonal,
    createOrganizationMode,
    organizationProfileMode,
    afterLeaveOrganizationUrl,
    afterCreateOrganizationUrl,
    navigateCreateOrganization,
    navigateOrganizationProfile,
    afterSelectOrganizationUrl,
    afterSelectPersonalUrl,
    organizationProfileProps,
    skipInvitationScreen
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_3__.useOrganizationSwitcherContext)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  if (!user) return null;
  const {
    primaryEmailAddress,
    primaryPhoneNumber,
    primaryWeb3Wallet,
    username,
    ...userWithoutIdentifiers
  } = user;
  if (!isLoaded) return null;
  const handleOrganizationClicked = organization => {
    return card.runAsync(() => setActive({
      organization,
      redirectUrl: afterSelectOrganizationUrl(organization)
    })).then(close);
  };
  const handlePersonalWorkspaceClicked = () => {
    return card.runAsync(() => setActive({
      organization: null,
      redirectUrl: afterSelectPersonalUrl(user)
    })).then(close);
  };
  const handleCreateOrganizationClicked = () => {
    close();
    if (createOrganizationMode === "navigation") return navigateCreateOrganization();
    return openCreateOrganization({
      afterCreateOrganizationUrl,
      skipInvitationScreen,
      getContainer
    });
  };
  const handleItemClick = () => {
    close();
    if (organizationProfileMode === "navigation") return navigateOrganizationProfile();
    return openOrganizationProfile({
      ...organizationProfileProps,
      afterLeaveOrganizationUrl,
      getContainer
    });
  };
  const manageOrganizationButton = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_5__.SmallAction, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButton,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButton.setId("manageOrganization"),
    iconBoxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButtonIconBox,
    iconBoxElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButtonIconBox.setId("manageOrganization"),
    iconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButtonIcon,
    iconElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActionButtonIcon.setId("manageOrganization"),
    icon: _icons_cog_js__WEBPACK_IMPORTED_MODULE_7__["default"],
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.action__manageOrganization"),
    onClick: () => handleItemClick(),
    trailing: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(NotificationCountBadgeManageButton, {}),
    focusRing: true
  });
  const selectedOrganizationPreview = currentOrg => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Flex, {
    justify: "between",
    align: "center",
    sx: t => ({
      width: "100%",
      paddingInlineEnd: t.space.$5
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_10__.OrganizationPreview, {
      elementId: "organizationSwitcherActiveOrganization",
      organization: currentOrg,
      user,
      mainIdentifierVariant: "buttonLarge",
      sx: t => ({
        padding: `${t.space.$4} ${t.space.$5}`
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_5__.Actions, {
      children: manageOrganizationButton
    })]
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_RootBox_js__WEBPACK_IMPORTED_MODULE_11__.RootBox, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverRootBox,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_12__.PopoverCard.Root, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverCard,
      ref,
      role: "dialog",
      "aria-label": `${currentOrg?.name} is active`,
      shouldEntryAnimate: !__experimental_asStandalone,
      ...rest,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_12__.PopoverCard.Content, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverMain,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_5__.Actions, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverActions,
          children: [currentOrg ? selectedOrganizationPreview(currentOrg) : !hidePersonal && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_13__.PersonalWorkspacePreview, {
            user: userWithoutIdentifiers,
            sx: t => ({
              padding: `${t.space.$4} ${t.space.$5}`,
              width: "100%"
            }),
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.personalWorkspace")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OtherOrganizationActions_js__WEBPACK_IMPORTED_MODULE_14__.OrganizationActionList, {
            onCreateOrganizationClick: handleCreateOrganizationClicked,
            onPersonalWorkspaceClick: handlePersonalWorkspaceClicked,
            onOrganizationClick: handleOrganizationClicked
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_PopoverCard_js__WEBPACK_IMPORTED_MODULE_12__.PopoverCard.Footer, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationSwitcherPopoverFooter
      })]
    })
  });
});
const NotificationCountBadgeManageButton = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_15__.withProtect)(_ref => {
  let {
    sx
  } = _ref;
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_16__.useEnvironment)();
  const isDomainsEnabled = organizationSettings?.domains?.enabled;
  const {
    membershipRequests
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    membershipRequests: isDomainsEnabled || void 0
  });
  if (!membershipRequests?.count) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__.NotificationCountBadge, {
    notificationCount: membershipRequests.count,
    containerSx: sx
  });
}, {
  permission: "org:sys_memberships:manage"
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherTrigger.js":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherTrigger.js ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationSwitcherTrigger": () => (/* binding */ OrganizationSwitcherTrigger)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_chevron_down_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../icons/chevron-down.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-down.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/OrganizationSwitcher.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/NotificationCountBadge.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/NotificationCountBadge.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/PersonalWorkspacePreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js");
/* harmony import */ var _elements_withAvatarShimmer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/withAvatarShimmer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationSwitcher/OrganizationSwitcherTrigger.tsx
const OrganizationSwitcherTrigger = (0,_elements_withAvatarShimmer_js__WEBPACK_IMPORTED_MODULE_2__.withAvatarShimmer)((0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    sx,
    ...rest
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    hidePersonal
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_3__.useOrganizationSwitcherContext)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  if (!user) return null;
  const {
    primaryEmailAddress,
    primaryPhoneNumber,
    primaryWeb3Wallet,
    username,
    ...userWithoutIdentifiers
  } = user;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.organizationSwitcherTrigger,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.organizationSwitcherTrigger.setId(organization ? "organization" : "personal"),
    variant: "ghost",
    colorScheme: "neutral",
    hoverAsFocus: true,
    focusRing: false,
    sx: [t => ({
      padding: `${t.space.$1} ${t.space.$2} ${t.space.$1} ${t.space.$1}`,
      position: "relative",
      "&[aria-expanded=\"true\"]": {
        backgroundColor: "var(--alpha)",
        color: "var(--accentHover)"
      }
    }), sx],
    ref,
    "aria-label": `${props.isOpen ? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.action__closeOrganizationSwitcher")) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.action__openOrganizationSwitcher"))}`,
    "aria-expanded": props.isOpen,
    "aria-haspopup": "dialog",
    ...rest,
    children: [organization && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationPreview, {
      elementId: "organizationSwitcherTrigger",
      gap: 3,
      size: "xs",
      organization,
      avatarSx: t => ({
        borderRadius: t.radii.$sm
      }),
      sx: {
        maxWidth: "30ch"
      }
    }), !organization && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_10__.PersonalWorkspacePreview, {
      size: "xs",
      gap: 3,
      user: userWithoutIdentifiers,
      showAvatar: !hidePersonal,
      sx: t => ({
        color: t.colors.$colorMutedForeground
      }),
      title: hidePersonal ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.notSelected") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationSwitcher.personalWorkspace")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(NotificationCountBadgeSwitcherTrigger, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Icon, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.organizationSwitcherTriggerIcon,
      icon: _icons_chevron_down_js__WEBPACK_IMPORTED_MODULE_11__["default"],
      sx: t => ({
        marginInlineStart: `${t.space.$2}`
      })
    })]
  });
}));
const NotificationCountBadgeSwitcherTrigger = () => {
  /**
  * Prefetch user invitations and suggestions
  */
  const {
    userInvitations,
    userSuggestions
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)(_utils_js__WEBPACK_IMPORTED_MODULE_12__.organizationListParams);
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_13__.useEnvironment)();
  const canAcceptRequests = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_14__.useProtect)({
    permission: "org:sys_memberships:manage"
  });
  const isDomainsEnabled = organizationSettings?.domains?.enabled;
  const {
    membershipRequests
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    membershipRequests: isDomainsEnabled && canAcceptRequests || void 0
  });
  const notificationCount = (userInvitations.count || 0) + (userSuggestions.count || 0) + (membershipRequests?.count || 0);
  if (!notificationCount) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_15__.NotificationCountBadge, {
    containerSx: t => ({
      position: "absolute",
      top: `calc(${t.space.$2} * -1)`,
      insetInlineEnd: `calc(${t.space.$2} * -1)`
    }),
    notificationCount
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OtherOrganizationActions.js":
/*!********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OtherOrganizationActions.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationActionList": () => (/* binding */ OrganizationActionList)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_add_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../icons/add.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/add.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _common_CreateOrganizationAction_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/CreateOrganizationAction.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/CreateOrganizationAction.js");
/* harmony import */ var _UserInvitationSuggestionList_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./UserInvitationSuggestionList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserInvitationSuggestionList.js");
/* harmony import */ var _UserMembershipList_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./UserMembershipList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserMembershipList.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/OrganizationSwitcher/OtherOrganizationActions.tsx
const CreateOrganizationButton = _ref => {
  let {
    onCreateOrganizationClick
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_common_CreateOrganizationAction_js__WEBPACK_IMPORTED_MODULE_2__.CreateOrganizationAction, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButton,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButton.setId("createOrganization"),
    iconBoxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButtonIconBox,
    iconBoxElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButtonIconBox.setId("createOrganization"),
    iconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButtonIcon,
    iconElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationSwitcherPopoverActionButtonIcon.setId("createOrganization"),
    icon: _icons_add_js__WEBPACK_IMPORTED_MODULE_4__["default"],
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationSwitcher.action__createOrganization"),
    onClick: onCreateOrganizationClick,
    sx: t => ({
      padding: `${t.space.$4} ${t.space.$5}`
    }),
    iconSx: t => ({
      width: t.sizes.$9,
      height: t.sizes.$6
    }),
    iconBoxSx: t => ({
      width: t.sizes.$9,
      height: t.sizes.$9
    }),
    spinnerSize: "sm"
  });
};
const OrganizationActionList = props => {
  const {
    onCreateOrganizationClick,
    onPersonalWorkspaceClick,
    onOrganizationClick
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserInvitationSuggestionList_js__WEBPACK_IMPORTED_MODULE_6__.UserInvitationSuggestionList, {
      onOrganizationClick
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserMembershipList_js__WEBPACK_IMPORTED_MODULE_7__.UserMembershipList, {
      onPersonalWorkspaceClick,
      onOrganizationClick
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CreateOrganizationButton, {
      onCreateOrganizationClick
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserInvitationSuggestionList.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserInvitationSuggestionList.js ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserInvitationSuggestionList": () => (/* binding */ UserInvitationSuggestionList)
/* harmony export */ });
/* harmony import */ var _hooks_useInView_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useInView.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../icons/arrow-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js");
/* harmony import */ var _contexts_AcceptedUserInvitations_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../contexts/AcceptedUserInvitations.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/AcceptedUserInvitations.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_InfiniteListSpinner_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/InfiniteListSpinner.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/InfiniteListSpinner.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _elements_Actions_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Actions.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Actions.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/PreviewButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PreviewButton.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationSwitcher/UserInvitationSuggestionList.tsx
const useFetchInvitations = () => {
  const {
    userInvitations,
    userSuggestions
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)(_utils_js__WEBPACK_IMPORTED_MODULE_1__.organizationListParams);
  const {
    ref
  } = (0,_hooks_useInView_js__WEBPACK_IMPORTED_MODULE_2__.useInView)({
    threshold: 0,
    onChange: inView => {
      if (!inView) return;
      if (userInvitations.hasNextPage) userInvitations.fetchNext?.();else userSuggestions.fetchNext?.();
    }
  });
  return {
    userInvitations,
    userSuggestions,
    ref
  };
};
const AcceptRejectSuggestionButtons = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    userSuggestions
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)({
    userSuggestions: _utils_js__WEBPACK_IMPORTED_MODULE_1__.organizationListParams.userSuggestions
  });
  const handleAccept = () => {
    return card.runAsync(props.accept).then(updatedItem => userSuggestions?.setData?.(pages => (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.populateCacheUpdateItem)(updatedItem, pages))).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError));
  };
  if (props.status === "accepted") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
    colorScheme: "secondary",
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationSwitcher.suggestionsAcceptedLabel")
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationSwitcherInvitationAcceptButton,
    textVariant: "buttonSmall",
    variant: "outline",
    colorScheme: "neutral",
    size: "sm",
    isLoading: card.isLoading,
    onClick: handleAccept,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationSwitcher.action__suggestionsAccept")
  });
};
const AcceptRejectInvitationButtons = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationSwitcherInvitationAcceptButton,
    textVariant: "buttonSmall",
    variant: "outline",
    colorScheme: "neutral",
    size: "xs",
    isLoading: card.isLoading,
    onClick: props.onAccept,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationSwitcher.action__invitationAccept")
  });
};
const Preview = props => {
  const {
    children,
    publicOrganizationData
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
    align: "center",
    gap: 2,
    sx: t => ({
      justifyContent: "space-between",
      padding: `${t.space.$4} ${t.space.$5}`
    }),
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationSwitcherPopoverInvitationActionsBox,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationPreview, {
      elementId: "organizationSwitcherListedOrganization",
      organization: publicOrganizationData,
      sx: t => ({
        color: t.colors.$colorMutedForeground,
        ":hover": {
          color: t.colors.$colorMutedForeground
        }
      })
    }), children]
  });
};
const InvitationPreview = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(props => {
  const {
    invitation,
    onOrganizationClick
  } = props;
  const {
    accept,
    publicOrganizationData,
    status
  } = invitation;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    getOrganization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const {
    organization: activeOrganization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const {
    userInvitations
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)({
    userInvitations: _utils_js__WEBPACK_IMPORTED_MODULE_1__.organizationListParams.userInvitations,
    userMemberships: _utils_js__WEBPACK_IMPORTED_MODULE_1__.organizationListParams.userMemberships
  });
  const {
    acceptedInvitations,
    setAcceptedInvitations
  } = (0,_contexts_AcceptedUserInvitations_js__WEBPACK_IMPORTED_MODULE_10__.useAcceptedInvitations)();
  const acceptedOrganization = acceptedInvitations.find(item => item.invitation.id === invitation.id)?.organization;
  const handleAccept = () => {
    return card.runAsync(async () => {
      return [await accept(), await getOrganization(publicOrganizationData.id)];
    }).then(_ref => {
      let [updatedItem, organization] = _ref;
      userInvitations?.setData?.(cachedPages => (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.populateCacheUpdateItem)(updatedItem, cachedPages, "negative"));
      setAcceptedInvitations(old => [...old, {
        organization,
        invitation: updatedItem
      }]);
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError));
  };
  if (status === "accepted") {
    if (invitation.publicOrganizationData.id === activeOrganization?.id || acceptedOrganization?.id && activeOrganization?.id === acceptedOrganization.id) return null;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_11__.PreviewButton, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationSwitcherPreviewButton,
      icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_12__["default"],
      onClick: acceptedOrganization ? () => onOrganizationClick(acceptedOrganization) : void 0,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationPreview, {
        elementId: "organizationSwitcherListedOrganization",
        organization: publicOrganizationData,
        sx: t => ({
          color: t.colors.$colorMutedForeground,
          ":hover": {
            color: t.colors.$colorMutedForeground
          }
        })
      })
    });
  }
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Preview, {
    publicOrganizationData,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AcceptRejectInvitationButtons, {
      onAccept: handleAccept
    })
  });
});
const SwitcherInvitationActions = props => {
  const {
    showBorder,
    ...restProps
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_13__.Actions, {
    ...restProps
  });
};
const SuggestionPreview = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Preview, {
    publicOrganizationData: props.publicOrganizationData,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AcceptRejectSuggestionButtons, {
      ...props
    })
  });
});
const UserInvitationSuggestionList = props => {
  const {
    onOrganizationClick
  } = props;
  const {
    ref,
    userSuggestions,
    userInvitations
  } = useFetchInvitations();
  const isLoading = userInvitations.isLoading || userSuggestions.isLoading;
  const hasNextPage = userInvitations.hasNextPage || userSuggestions.hasNextPage;
  const userInvitationsData = userInvitations.data?.filter(a => !!a) || [];
  const userSuggestionsData = userSuggestions.data?.filter(a => !!a) || [];
  const hasAnyData = userInvitationsData.length > 0 || userSuggestionsData.length > 0;
  if (!hasAnyData && !isLoading) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SwitcherInvitationActions, {
    showBorder: hasAnyData || isLoading,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationSwitcherPopoverInvitationActions,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
      sx: t => ({
        maxHeight: `calc(4 * ${t.sizes.$17} + 4px)`,
        overflowY: "auto",
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_14__.common.unstyledScrollbar(t)
      }),
      children: [userInvitationsData?.map(inv => {
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(InvitationPreview, {
          invitation: inv,
          onOrganizationClick
        }, inv.id);
      }), !userInvitations.hasNextPage && userSuggestionsData?.map(suggestion => {
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SuggestionPreview, {
          ...suggestion
        }, suggestion.id);
      }), (hasNextPage || isLoading) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_common_InfiniteListSpinner_js__WEBPACK_IMPORTED_MODULE_15__.InfiniteListSpinner, {
        ref
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserMembershipList.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/UserMembershipList.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserMembershipList": () => (/* binding */ UserMembershipList)
/* harmony export */ });
/* harmony import */ var _hooks_useInView_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useInView.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../icons/arrow-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js");
/* harmony import */ var _contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/OrganizationSwitcher.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_InfiniteListSpinner_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/InfiniteListSpinner.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/InfiniteListSpinner.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/PreviewButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PreviewButton.js");
/* harmony import */ var _elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/PersonalWorkspacePreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationSwitcher/UserMembershipList.tsx
const useFetchMemberships = () => {
  const {
    userMemberships
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)({
    userMemberships: _utils_js__WEBPACK_IMPORTED_MODULE_2__.organizationListParams.userMemberships
  });
  const {
    ref
  } = (0,_hooks_useInView_js__WEBPACK_IMPORTED_MODULE_3__.useInView)({
    threshold: 0,
    onChange: inView => {
      if (!inView) return;
      if (userMemberships.hasNextPage) userMemberships.fetchNext?.();
    }
  });
  return {
    userMemberships,
    ref
  };
};
const UserMembershipList = props => {
  const {
    onPersonalWorkspaceClick,
    onOrganizationClick
  } = props;
  const {
    hidePersonal
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_4__.useOrganizationSwitcherContext)();
  const {
    organization: currentOrg
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    ref,
    userMemberships
  } = useFetchMemberships();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__.useLocalizations)();
  const otherOrgs = ((userMemberships.count || 0) > 0 ? userMemberships.data || [] : []).map(e => e.organization).filter(o => o.id !== currentOrg?.id);
  if (!user) return null;
  const {
    primaryEmailAddress,
    primaryPhoneNumber,
    primaryWeb3Wallet,
    username,
    ...userWithoutIdentifiers
  } = user;
  const {
    isLoading,
    hasNextPage
  } = userMemberships;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
    sx: t => ({
      maxHeight: `calc((4 * ${t.sizes.$17}) + 4px)`,
      overflowY: "auto",
      "> button,div": {
        border: `0 solid ${t.colors.$borderAlpha100}`
      },
      ">:not([hidden])~:not([hidden])": {
        borderTopWidth: "1px",
        borderBottomWidth: "0"
      },
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_8__.common.unstyledScrollbar(t)
    }),
    role: "group",
    "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)(hidePersonal ? "organizationSwitcher.membershipListLabel" : "organizationSwitcher.accountListLabel")),
    children: [currentOrg && !hidePersonal && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_10__.PreviewButton, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.organizationSwitcherPreviewButton,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.organizationSwitcherPreviewButton.setId("personal"),
      icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_12__["default"],
      onClick: onPersonalWorkspaceClick,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_13__.PersonalWorkspacePreview, {
        user: userWithoutIdentifiers,
        mainIdentifierVariant: "buttonLarge",
        title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("organizationSwitcher.personalWorkspace")
      })
    }), otherOrgs.map(organization => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_10__.PreviewButton, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.organizationSwitcherPreviewButton,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.organizationSwitcherPreviewButton.setId("organization"),
      icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_12__["default"],
      onClick: () => onOrganizationClick(organization),
      sx: t => ({
        border: `0 solid ${t.colors.$borderAlpha100}`
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_14__.OrganizationPreview, {
        elementId: "organizationSwitcherListedOrganization",
        organization
      })
    }, organization.id)), (hasNextPage || isLoading) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_InfiniteListSpinner_js__WEBPACK_IMPORTED_MODULE_15__.InfiniteListSpinner, {
      ref
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/index.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/index.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationSwitcher": () => (/* binding */ OrganizationSwitcher)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/usePopover.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePopover.js");
/* harmony import */ var _contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/OrganizationSwitcher.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js");
/* harmony import */ var _contexts_AcceptedUserInvitations_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/AcceptedUserInvitations.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/AcceptedUserInvitations.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_Popover_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Popover.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Popover.js");
/* harmony import */ var _OrganizationSwitcherPopover_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./OrganizationSwitcherPopover.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherPopover.js");
/* harmony import */ var _OrganizationSwitcherTrigger_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./OrganizationSwitcherTrigger.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/OrganizationSwitcherTrigger.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/OrganizationSwitcher/index.tsx
const OrganizationSwitcherWithFloatingTree = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withFloatingTree)(_ref => {
  let {
    children
  } = _ref;
  const {
    defaultOpen
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationSwitcherContext)();
  const {
    floating,
    reference,
    styles,
    toggle,
    isOpen,
    nodeId,
    context,
    getReferenceProps,
    getFloatingProps
  } = (0,_hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_3__.usePopover)({
    defaultOpen,
    placement: "bottom-start",
    offset: 8
  });
  const switcherButtonMenuId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const popoverRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const floatingRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(node => {
    floating(node);
    popoverRef.current = node;
  }, [floating]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationSwitcherTrigger_js__WEBPACK_IMPORTED_MODULE_5__.OrganizationSwitcherTrigger, {
      ref: reference,
      isOpen,
      ...getReferenceProps({
        "aria-controls": isOpen ? switcherButtonMenuId : void 0
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Popover_js__WEBPACK_IMPORTED_MODULE_6__.Popover, {
      nodeId,
      context,
      isOpen,
      order: ["content"],
      initialFocus: popoverRef,
      children: (0,react__WEBPACK_IMPORTED_MODULE_0__.cloneElement)(children, {
        ...getFloatingProps({
          id: switcherButtonMenuId,
          tabIndex: -1,
          ref: floatingRef,
          style: styles
        }),
        close: toggle
      })
    })]
  });
});
const _OrganizationSwitcher = () => {
  const {
    __experimental_asStandalone
  } = (0,_contexts_components_OrganizationSwitcher_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationSwitcherContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Root, {
    flow: "organizationSwitcher",
    sx: {
      display: "inline-flex"
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_AcceptedUserInvitations_js__WEBPACK_IMPORTED_MODULE_8__.AcceptedInvitationsProvider, {
      children: __experimental_asStandalone ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationSwitcherPopover_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationSwitcherPopover, {
        close: typeof __experimental_asStandalone === "function" ? __experimental_asStandalone : void 0
      }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationSwitcherWithFloatingTree, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationSwitcherPopover_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationSwitcherPopover, {})
      })
    })
  });
};
const OrganizationSwitcher = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_10__.withCoreUserGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(_OrganizationSwitcher));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/AcceptedUserInvitations.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/AcceptedUserInvitations.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AcceptedInvitationsProvider": () => (/* binding */ AcceptedInvitationsProvider),
/* harmony export */   "useAcceptedInvitations": () => (/* binding */ useAcceptedInvitations)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/contexts/AcceptedUserInvitations.tsx
const AcceptedInvitations = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)({
  acceptedInvitations: [],
  setAcceptedInvitations: () => {}
});
function AcceptedInvitationsProvider(_ref) {
  let {
    children
  } = _ref;
  const [acceptedInvitations, setAcceptedInvitations] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AcceptedInvitations.Provider, {
    value: {
      acceptedInvitations,
      setAcceptedInvitations
    },
    children
  });
}
function useAcceptedInvitations() {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(AcceptedInvitations);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withCoreUserGuard": () => (/* binding */ withCoreUserGuard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/contexts/CoreUserContext.tsx
function withCoreUserGuard(Component) {
  const Hoc = props => {
    if (!(0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useUserBase)()) return null;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Component, {
      ...props
    });
  };
  const displayName = Component.displayName || Component.name || "Component";
  Component.displayName = displayName;
  Hoc.displayName = displayName;
  return Hoc;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationSwitcher.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationSwitcherContext": () => (/* binding */ OrganizationSwitcherContext),
/* harmony export */   "useOrganizationSwitcherContext": () => (/* binding */ useOrganizationSwitcherContext)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils.js */ "./node_modules/@clerk/shared/dist/url.mjs");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");





//#region src/contexts/components/OrganizationSwitcher.ts
const OrganizationSwitcherContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useOrganizationSwitcherContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(OrganizationSwitcherContext);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const {
    displayConfig,
    organizationSettings
  } = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  if (!context || context.componentName !== "OrganizationSwitcher") throw new Error("Clerk: useOrganizationSwitcherContext called outside OrganizationSwitcher.");
  const {
    componentName,
    ...ctx
  } = context;
  const afterCreateOrganizationUrl = ctx.afterCreateOrganizationUrl || displayConfig.afterCreateOrganizationUrl;
  const afterLeaveOrganizationUrl = ctx.afterLeaveOrganizationUrl || displayConfig.afterLeaveOrganizationUrl;
  const navigateCreateOrganization = () => navigate(ctx.createOrganizationUrl || displayConfig.createOrganizationUrl);
  const navigateOrganizationProfile = () => navigate(ctx.organizationProfileUrl || displayConfig.organizationProfileUrl);
  const navigateAfterSelectOrganizationOrPersonal = _ref => {
    let {
      organization,
      user
    } = _ref;
    const redirectUrl = getAfterSelectOrganizationOrPersonalUrl({
      organization,
      user
    });
    if (redirectUrl) return navigate(redirectUrl);
    return Promise.resolve();
  };
  const getAfterSelectOrganizationOrPersonalUrl = _ref2 => {
    let {
      organization,
      user
    } = _ref2;
    if (typeof ctx.afterSelectPersonalUrl === "function" && user) return ctx.afterSelectPersonalUrl(user);
    if (typeof ctx.afterSelectOrganizationUrl === "function" && organization) return ctx.afterSelectOrganizationUrl(organization);
    if (ctx.afterSelectPersonalUrl && user) return (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterSelectPersonalUrl,
      entity: user
    });
    if (ctx.afterSelectOrganizationUrl && organization) return (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterSelectOrganizationUrl,
      entity: organization
    });
  };
  const navigateAfterSelectOrganization = organization => navigateAfterSelectOrganizationOrPersonal({
    organization
  });
  const navigateAfterSelectPersonal = user => navigateAfterSelectOrganizationOrPersonal({
    user
  });
  const afterSelectOrganizationUrl = organization => getAfterSelectOrganizationOrPersonalUrl({
    organization
  });
  const afterSelectPersonalUrl = user => getAfterSelectOrganizationOrPersonalUrl({
    user
  });
  const organizationProfileMode = !!ctx.organizationProfileUrl && !ctx.organizationProfileMode ? "navigation" : ctx.organizationProfileMode;
  const createOrganizationMode = !!ctx.createOrganizationUrl && !ctx.createOrganizationMode ? "navigation" : ctx.createOrganizationMode;
  return {
    ...ctx,
    hidePersonal: organizationSettings.forceOrganizationSelection || ctx.hidePersonal || false,
    organizationProfileMode: organizationProfileMode || "modal",
    createOrganizationMode: createOrganizationMode || "modal",
    skipInvitationScreen: ctx.skipInvitationScreen || false,
    afterCreateOrganizationUrl,
    afterLeaveOrganizationUrl,
    navigateOrganizationProfile,
    navigateCreateOrganization,
    navigateAfterSelectOrganization,
    navigateAfterSelectPersonal,
    afterSelectOrganizationUrl,
    afterSelectPersonalUrl,
    componentName
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Flow": () => (/* binding */ Flow)
/* harmony export */ });
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _classGeneration_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./classGeneration.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/classGeneration.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../elements/InvisibleRootBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/customizables/Flow.tsx
const Root = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow: props.flow,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__.InvisibleRootBox, {
        elementDescriptor: _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.rootBox,
        className: (0,_classGeneration_js__WEBPACK_IMPORTED_MODULE_6__.generateFlowClassname)(props),
        ...props
      })
    })
  });
};
const Part = props => {
  const {
    flow
  } = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useFlowMetadata)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow,
    part: props.part,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: props.children
    })
  });
};
const Flow = {
  Root,
  Part
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Avatar": () => (/* binding */ Avatar)
/* harmony export */ });
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/Avatar.tsx
const SPINNER_DELAY_MS = 150;
const SPINNER_MIN_DURATION_MS = 400;
const Avatar = props => {
  const {
    size = () => 26,
    title,
    initials,
    imageUrl,
    rounded = true,
    imageFetchSize = 80,
    sx,
    boxElementDescriptor,
    imageElementDescriptor,
    showLoadingSpinner = false
  } = props;
  const [error, setError] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [loaded, setLoaded] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [spinnerVisible, setSpinnerVisible] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const spinnerShownAtRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  const loadTimerRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    setLoaded(false);
    setError(false);
    setSpinnerVisible(false);
    spinnerShownAtRef.current = null;
    return () => {
      if (loadTimerRef.current) {
        clearTimeout(loadTimerRef.current);
        loadTimerRef.current = null;
      }
    };
  }, [imageUrl]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (!showLoadingSpinner || !imageUrl || loaded || error) return;
    const timer = setTimeout(() => {
      setSpinnerVisible(true);
      spinnerShownAtRef.current = Date.now();
    }, SPINNER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [showLoadingSpinner, imageUrl, loaded, error]);
  /**
  * Prevents the loading spinner from appearing and disappearing too quickly
  */
  const handleImageLoad = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
    if (spinnerShownAtRef.current) {
      const remaining = SPINNER_MIN_DURATION_MS - (Date.now() - spinnerShownAtRef.current);
      if (remaining > 0) {
        loadTimerRef.current = setTimeout(() => {
          loadTimerRef.current = null;
          setLoaded(true);
        }, remaining);
        return;
      }
    }
    setLoaded(true);
  }, []);
  const isLoading = showLoadingSpinner && spinnerVisible && imageUrl && !loaded && !error;
  const ImgOrFallback = initials && (!imageUrl || error) ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(InitialsAvatarFallback, {
    initials
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Image, {
    elementDescriptor: [imageElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarImage],
    title,
    alt: `${title}'s logo`,
    src: imageUrl || "",
    decoding: "sync",
    sx: {
      objectFit: "cover",
      width: "100%",
      height: "100%",
      opacity: showLoadingSpinner ? loaded ? 1 : 0 : 1,
      transition: "opacity 0.2s ease-in-out"
    },
    onError: () => setError(true),
    onLoad: handleImageLoad,
    size: imageFetchSize
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    as: "span",
    elementDescriptor: [boxElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarBox],
    sx: [t => ({
      flexShrink: 0,
      borderRadius: rounded ? t.radii.$circle : t.radii.$avatar,
      overflow: "hidden",
      width: size(t),
      height: size(t),
      backgroundColor: t.colors.$avatarBackground,
      backgroundClip: "padding-box",
      position: "relative"
    }), sx],
    children: [ImgOrFallback, isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      as: "span",
      sx: t => ({
        position: "absolute",
        inset: 0,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: t.colors.$avatarBackground
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
        size: "sm",
        colorScheme: "neutral"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      as: "span",
      sx: t => ({
        overflow: "hidden",
        background: t.colors.$colorShimmer,
        position: "absolute",
        top: 0,
        left: 0,
        width: "25%",
        height: "100%",
        transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
        transform: "var(--cl-shimmer-hover-transform, skewX(-45deg) translateX(-300%))",
        ":after": {
          display: "block",
          boxSizing: "border-box",
          content: "''",
          position: "absolute",
          top: 0,
          left: 0,
          width: "400%",
          height: "100%",
          transform: "var(--cl-shimmer-hover-after-transform, skewX(45deg) translateX(75%))",
          transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
          borderWidth: t.borderWidths.$heavy,
          borderStyle: t.borderStyles.$solid,
          borderColor: t.colors.$colorShimmer,
          borderRadius: rounded ? t.radii.$circle : t.radii.$avatar
        }
      })
    })]
  });
};
const InitialsAvatarFallback = props => {
  const initials = props.initials;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
    as: "span",
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.centeredFlex("inline-flex"),
      width: "100%",
      color: t.colors.$colorForeground
    }),
    children: initials
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InvisibleRootBox": () => (/* binding */ InvisibleRootBox)
/* harmony export */ });
/* harmony import */ var _customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/makeCustomizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/makeCustomizable.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/InvisibleRootBox.tsx
const _InvisibleRootBox = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const [showSpan, setShowSpan] = react__WEBPACK_IMPORTED_MODULE_0__.useState(true);
  const parentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    if (showSpan) setShowSpan(false);
    parent.setAttribute("class", props.className);
    if ("isFlowReady" in props) parent.setAttribute("data-component-status", props.isFlowReady ? "ready" : "awaiting-data");
  }, [props.className, props.isFlowReady]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [props.children, showSpan && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      ref: el => parentRef.current = el ? el.parentElement : parentRef.current,
      "aria-hidden": true,
      style: {
        display: "none"
      }
    })]
  });
});
const InvisibleRootBox = (0,_customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__.makeCustomizable)(_InvisibleRootBox, {
  defaultStyles: t => ({
    boxSizing: "border-box",
    width: "fit-content",
    fontFamily: t.fonts.$main,
    fontStyle: t.fontStyles.$normal
  })
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PersonalWorkspacePreview": () => (/* binding */ PersonalWorkspacePreview)
/* harmony export */ });
/* harmony import */ var _UserPreview_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/elements/PersonalWorkspacePreview.tsx
const PersonalWorkspacePreview = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UserPreview_js__WEBPACK_IMPORTED_MODULE_1__.UserPreview, {
    elementId: "personalWorkspace",
    rounded: false,
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/PopoverCard.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PopoverCard": () => (/* binding */ PopoverCard)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _utils_colors_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../utils/colors/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/colors/index.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styledSystem/animations.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/animations.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/elements/PopoverCard.tsx
const PopoverCardRoot = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((props, ref) => {
  const {
    elementDescriptor,
    shouldEntryAnimate = true,
    ...rest
  } = props;
  const withAnimation = t => ({
    animation: shouldEntryAnimate ? `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_1__.animations.dropdownSlideInScaleAndFade} ${t.transitionDuration.$fast}` : void 0
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Part, {
    part: "popover",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.Root, {
      elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.popoverBox, elementDescriptor],
      ...rest,
      ref,
      elevation: "raised",
      sx: [t => ({
        width: t.sizes.$94,
        maxWidth: `calc(100vw - ${t.sizes.$8})`,
        zIndex: t.zIndices.$modal,
        borderRadius: t.radii.$xl,
        outline: "none"
      }), withAnimation],
      children: props.children
    })
  });
});
const PopoverCardContent = props => {
  const {
    sx,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
    direction: "col",
    sx: [t => ({
      backgroundColor: t.colors.$colorBackground,
      overflow: "hidden",
      borderRadius: t.radii.$lg,
      zIndex: t.zIndices.$card,
      borderWidth: t.borderWidths.$normal,
      borderStyle: t.borderStyles.$solid,
      borderColor: t.colors.$borderAlpha150,
      marginInline: "-1px",
      marginBlockStart: "-1px"
    }), sx],
    ...rest,
    children: props.children
  });
};
const PopoverCardFooter = props => {
  const {
    sx,
    children,
    ...rest
  } = props;
  const {
    branded
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__.useEnvironment)().displayConfig;
  const {
    privacyPageUrl,
    termsPageUrl,
    helpPageUrl
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__.useAppearance)().parsedOptions;
  const shouldShowTagOrLinks = branded || privacyPageUrl || termsPageUrl || helpPageUrl;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
    justify: "between",
    sx: [t => ({
      background: _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_9__.common.mergedColorsBackground(_utils_colors_index_js__WEBPACK_IMPORTED_MODULE_10__.colors.setAlpha(t.colors.$colorBackground, 1), t.colors.$neutralAlpha50),
      marginTop: `calc(${t.space.$2} * -1)`,
      paddingTop: t.space.$2,
      "&:empty": {
        padding: 0,
        marginTop: 0
      },
      ">:not(:first-of-type)": {
        padding: `${t.space.$4} ${t.space.$8}`,
        borderTopWidth: t.borderWidths.$normal,
        borderTopStyle: t.borderStyles.$solid,
        borderTopColor: t.colors.$borderAlpha100
      }
    }), sx],
    ...rest,
    children: [children, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_4__.Card.ClerkAndPagesTag, {
      outerSx: t => ({
        padding: `${t.space.$4} ${t.space.$8}`
      }),
      withFooterPages: !!shouldShowTagOrLinks,
      devModeNoticeSx: t => ({
        padding: t.space.$none
      }),
      withDevOverlay: true
    })]
  });
};
const PopoverCard = {
  Root: PopoverCardRoot,
  Content: PopoverCardContent,
  Footer: PopoverCardFooter
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/RootBox.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RootBox": () => (/* binding */ RootBox)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/elements/RootBox.tsx
const RootBox = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Col, {
    ...props,
    sx: t => ({
      boxSizing: "border-box",
      width: "fit-content",
      color: t.colors.$colorForeground,
      fontFamily: t.fonts.$main,
      fontStyle: t.fontStyles.$normal
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserAvatar": () => (/* binding */ UserAvatar)
/* harmony export */ });
/* harmony import */ var _Avatar_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Avatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/user */ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs");




//#region src/elements/UserAvatar.tsx
const UserAvatar = props => {
  const {
    name,
    firstName,
    lastName,
    avatarUrl,
    imageUrl,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Avatar_js__WEBPACK_IMPORTED_MODULE_2__.Avatar, {
    title: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__.getFullName)({
      name,
      firstName,
      lastName
    }),
    initials: (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_0__.getInitials)({
      name,
      firstName,
      lastName
    }),
    imageUrl: avatarUrl ? avatarUrl : imageUrl,
    ...rest
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserPreview": () => (/* binding */ UserPreview)
/* harmony export */ });
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _UserAvatar_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./UserAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/user */ "./node_modules/@clerk/shared/dist/internal/clerk-js/user.mjs");








//#region src/elements/UserPreview.tsx
const UserPreview = props => {
  const {
    user,
    externalAccount,
    enterpriseAccount,
    size = "md",
    showAvatar = true,
    icon,
    iconSx,
    rounded = true,
    imageUrl: imageUrlProp,
    badge,
    elementId,
    sx,
    title,
    subtitle,
    avatarSx,
    mainIdentifierSx,
    mainIdentifierVariant,
    subtitleProps,
    ...rest
  } = props;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const name = (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getFullName)({
    ...user
  }) || (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getFullName)({
    ...externalAccount
  }) || (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getFullName)({
    ...enterpriseAccount
  });
  const identifier = (0,_clerk_shared_internal_clerk_js_user__WEBPACK_IMPORTED_MODULE_1__.getIdentifier)({
    ...user
  }) || externalAccount?.accountIdentifier?.() || enterpriseAccount?.emailAddress;
  const localizedTitle = t(title);
  const imageUrl = imageUrlProp || user?.imageUrl || externalAccount?.imageUrl;
  const getAvatarSizes = t => ({
    xs: t.sizes.$5,
    sm: t.sizes.$8,
    md: t.sizes.$9,
    lg: t.sizes.$12
  })[size];
  const mainIdentifierSize = mainIdentifierVariant || {
    xs: "subtitle",
    sm: "caption",
    md: "subtitle",
    lg: "h1"
  }[size];
  const previewTitle = localizedTitle || name || identifier;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreview,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreview.setId(elementId),
    align: "center",
    as: "span",
    sx: [t => ({
      minWidth: "0px",
      width: "fit-content",
      gap: t.space.$4,
      minHeight: imageUrl && !showAvatar ? getAvatarSizes(t) : void 0
    }), sx],
    ...rest,
    children: [imageUrl ? showAvatar ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewAvatarContainer,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewAvatarContainer.setId(elementId),
      justify: "center",
      as: "span",
      sx: {
        position: "relative"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UserAvatar_js__WEBPACK_IMPORTED_MODULE_6__.UserAvatar, {
        boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewAvatarBox,
        imageElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewAvatarImage,
        ...user,
        ...externalAccount,
        ...enterpriseAccount,
        name,
        avatarUrl: imageUrl,
        size: getAvatarSizes,
        sx: avatarSx,
        rounded
      }), icon && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewAvatarIcon,
        sx: [{
          position: "absolute",
          insetInlineStart: 0,
          bottom: 0
        }, iconSx],
        as: "span",
        children: icon
      })]
    }) : null : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewTextContainer,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewTextContainer.setId(elementId),
      direction: "col",
      justify: "center",
      as: "span",
      sx: {
        minWidth: "0px",
        textAlign: "start"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewMainIdentifier,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewMainIdentifier.setId(elementId),
        variant: mainIdentifierSize,
        as: "span",
        sx: [theme => ({
          display: "flex",
          gap: theme.sizes.$1,
          alignItems: "center"
        }), mainIdentifierSx],
        children: [previewTitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewMainIdentifierText,
          elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewMainIdentifierText.setId(elementId),
          as: "span",
          truncate: true,
          sx: {
            fontWeight: "inherit"
          },
          children: previewTitle
        }), badge]
      }), (subtitle || name && identifier) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewSecondaryIdentifier,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.userPreviewSecondaryIdentifier.setId(elementId),
        truncate: true,
        as: "span",
        localizationKey: subtitle || identifier,
        colorScheme: "secondary",
        ...subtitleProps
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/withAvatarShimmer.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withAvatarShimmer": () => (/* binding */ withAvatarShimmer)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/withAvatarShimmer.tsx
/**
* This HOC is used to add the hover selector for the avatar shimmer effect to its immediate child.
* It is used since we might want to add the selector to a different element than the avatar itself,
* for example in the <OrganizationSwitcher/>
*/
const withAvatarShimmer = Component => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
    const {
      parsedOptions
    } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)();
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(Component, {
      ...props,
      ref,
      sx: [parsedOptions.shimmer ? {
        ":hover": {
          "--cl-shimmer-hover-transform": "skew(-45deg) translateX(600%)",
          "--cl-shimmer-hover-after-transform": "skewX(45deg) translateX(-150%)"
        }
      } : {}, props.sx]
    });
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useFetchRoles": () => (/* binding */ useFetchRoles),
/* harmony export */   "useLocalizeCustomRoles": () => (/* binding */ useLocalizeCustomRoles)
/* harmony export */ });
/* harmony import */ var _useFetch_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_roleLocalizationKey_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/roleLocalizationKey.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/roleLocalizationKey.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");






//#region src/hooks/useFetchRoles.ts
const getRolesParams = {
  /**
  * Fetch at most 20 Roles, it is not expected for an app to have more.
  * We also prevent the creation of more than 20 Roles in dashboard.
  */
  pageSize: 20
};
const useFetchRoles = function () {
  let enabled = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : true;
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const canManageMemberships = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_1__.useProtect)({
    permission: "org:sys_memberships:manage"
  });
  const canReadMemberships = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_1__.useProtect)({
    permission: "org:sys_memberships:read"
  });
  const getRoles = _ref => {
    let {
      pageSize,
      initialPage
    } = _ref;
    return organization.getRoles({
      pageSize,
      initialPage
    });
  };
  const hasSystemPermissions = canManageMemberships || canReadMemberships;
  const {
    data,
    isLoading
  } = (0,_useFetch_js__WEBPACK_IMPORTED_MODULE_2__.useFetch)(enabled && !!organization?.id && hasSystemPermissions ? getRoles : void 0, {
    ...getRolesParams,
    orgId: organization?.id
  });
  return {
    isLoading,
    hasRoleSetMigration: !!data?.has_role_set_migration,
    options: data?.data?.map(role => ({
      value: role.key,
      label: role.name,
      description: role.description
    }))
  };
};
const useLocalizeCustomRoles = () => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  return {
    localizeCustomRole: param => t((0,_utils_roleLocalizationKey_js__WEBPACK_IMPORTED_MODULE_4__.customRoleLocalizationKey)(param)) || t((0,_utils_roleLocalizationKey_js__WEBPACK_IMPORTED_MODULE_4__.roleLocalizationKey)(param))
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useLoadingStatus": () => (/* binding */ useLoadingStatus)
/* harmony export */ });
/* harmony import */ var _useSafeState_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./useSafeState.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js");


//#region src/hooks/useLoadingStatus.ts
const useLoadingStatus = initialState => {
  const [state, setState] = (0,_useSafeState_js__WEBPACK_IMPORTED_MODULE_0__.useSafeState)({
    status: "idle",
    metadata: void 0,
    ...initialState
  });
  return {
    status: state.status,
    setIdle: metadata => setState({
      status: "idle",
      metadata
    }),
    setError: metadata => setState({
      status: "error",
      metadata
    }),
    setLoading: metadata => setState({
      status: "loading",
      metadata
    }),
    loadingMetadata: state.status === "loading" ? state.metadata : void 0,
    isLoading: state.status === "loading",
    isIdle: state.status === "idle"
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useSafeState.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSafeState": () => (/* binding */ useSafeState)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/useSafeState.ts
function useSafeState(initialState) {
  const [state, _setState] = react__WEBPACK_IMPORTED_MODULE_0__.useState(initialState);
  const isMountedRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(true);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  return [state, react__WEBPACK_IMPORTED_MODULE_0__.useCallback(currentState => {
    if (!isMountedRef.current) return;
    _setState(currentState);
  }, [])];
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-down.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-down.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgChevronDown)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/chevron-down.svg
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
var SvgChevronDown = function SvgChevronDown(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M4.75 6.75 8 10.25l3.25-3.5"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/cog.js":
/*!*********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/cog.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgCog)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/cog.svg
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
var SvgCog = function SvgCog(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M8 7.99V8M3.46 4.843l-.644 1.041c-.135.22-.051.5.144.672.868.768.868 2.12 0 2.888-.195.172-.28.453-.144.672l.644 1.041c.13.21.408.277.65.205 1.16-.346 2.439.316 2.712 1.44.06.242.263.448.522.448h1.312c.259 0 .462-.206.522-.449.273-1.123 1.553-1.785 2.712-1.44.242.073.52.006.65-.204l.644-1.041c.135-.22.05-.5-.144-.672a1.926 1.926 0 0 1 0-2.888c.195-.172.28-.453.144-.672l-.644-1.041c-.13-.21-.408-.277-.65-.205-1.16.346-2.439-.316-2.712-1.44-.06-.242-.263-.448-.522-.448H7.344c-.259 0-.462.206-.522.449C6.55 4.322 5.27 4.984 4.11 4.639c-.242-.073-.52-.006-.65.204"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InternalThemeProvider": () => (/* binding */ InternalThemeProvider)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-element-c39617d8.browser.esm.js");





//#region src/styledSystem/InternalThemeProvider.tsx
const InternalThemeProvider = props => {
  const {
    parsedInternalTheme
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.a, {
    theme: parsedInternalTheme,
    children: props.children
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getAPIErrorMessage": () => (/* binding */ getAPIErrorMessage),
/* harmony export */   "getFieldError": () => (/* binding */ getFieldError),
/* harmony export */   "getGlobalError": () => (/* binding */ getGlobalError),
/* harmony export */   "handleError": () => (/* binding */ handleError)
/* harmony export */ });
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_underscore__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/underscore */ "./node_modules/@clerk/shared/dist/underscore.mjs");



//#region src/utils/errorHandler.ts
const getFirstError = err => err[0];
function setFieldErrors(fieldStates, errors) {
  if (!errors || errors.length < 1) return;
  fieldStates.forEach(field => {
    let buildErrorMessage = field?.buildErrorMessage;
    if (!buildErrorMessage) buildErrorMessage = getFirstError;
    const errorsArray = errors.filter(err => {
      return err.meta?.paramName === field.id || (0,_clerk_shared_underscore__WEBPACK_IMPORTED_MODULE_1__.snakeToCamel)(err.meta?.paramName) === field.id;
    });
    const errorMessage = buildErrorMessage(errorsArray);
    if (errorsArray.length && errorMessage) field.setError(errorMessage);else field.clearFeedback();
  });
}
function parseErrors(errors) {
  return (errors || []).reduce((memo, err) => {
    if (err.meta?.paramName) memo.fieldErrors.push(err);else memo.globalErrors.push(err);
    return memo;
  }, {
    fieldErrors: Array(0),
    globalErrors: Array(0)
  });
}
const handleError = (err, fieldStates, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isKnownError)(err)) throw err;
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isMetamaskError)(err)) return handleMetamaskError(err, fieldStates, setGlobalError);
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return handleClerkApiError(err, fieldStates, setGlobalError);
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err) && err.code === "reverification_cancelled") return;
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err)) return handleClerkRuntimeError(err, fieldStates, setGlobalError);
};
function getGlobalError(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    globalErrors
  } = parseErrors(err.errors);
  if (!globalErrors.length) return;
  return globalErrors[0];
}
function getFieldError(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    fieldErrors
  } = parseErrors(err.errors);
  if (!fieldErrors.length) return;
  return fieldErrors[0];
}
function getClerkAPIErrorMessage(err) {
  return err.longMessage || err.message;
}
function getAPIErrorMessage(err) {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err) || !err.errors.length) return;
  return getClerkAPIErrorMessage(err.errors[0]);
}
const handleMetamaskError = (err, _, setGlobalError) => {
  return setGlobalError?.(err.message);
};
const handleClerkApiError = (err, fieldStates, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) return;
  const {
    fieldErrors,
    globalErrors
  } = parseErrors(err.errors);
  setFieldErrors(fieldStates, fieldErrors);
  if (setGlobalError) {
    setGlobalError(void 0);
    const firstGlobalError = globalErrors[0];
    if (firstGlobalError) setGlobalError(firstGlobalError);
  }
};
const handleClerkRuntimeError = (err, _, setGlobalError) => {
  if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err)) return;
  if (setGlobalError) {
    setGlobalError(void 0);
    const firstGlobalError = err;
    if (firstGlobalError) setGlobalError(firstGlobalError);
  }
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/intl.js":
/*!**********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/intl.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "canUseListFormat": () => (/* binding */ canUseListFormat),
/* harmony export */   "formatToCompactNumber": () => (/* binding */ formatToCompactNumber)
/* harmony export */ });
//#region src/utils/intl.ts
function listFormatSupportedLocalesOf(locale) {
  if (!locale) return false;
  const locales = Array.isArray(locale) ? locale : [locale];
  return Intl.ListFormat.supportedLocalesOf(locales).length === locales.length;
}
/**
* Intl.ListFormat was introduced in 2021
* It is recommended to first check for browser support before using it
*/
function canUseListFormat(locale) {
  return "ListFormat" in Intl && listFormatSupportedLocalesOf(locale);
}
function numberFormatSupportedLocalesOf(locale) {
  if (!locale) return false;
  try {
    return Intl.NumberFormat.supportedLocalesOf(locale).length > 0;
  } catch {
    return false;
  }
}
function canUseNumberFormat(locale) {
  return "NumberFormat" in Intl && numberFormatSupportedLocalesOf(locale);
}
function formatToCompactNumber(value, locale) {
  if (!canUseNumberFormat(locale)) return value.toString();
  return new Intl.NumberFormat(locale, {
    notation: "compact"
  }).format(value);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/roleLocalizationKey.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/roleLocalizationKey.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "customRoleLocalizationKey": () => (/* binding */ customRoleLocalizationKey),
/* harmony export */   "roleLocalizationKey": () => (/* binding */ roleLocalizationKey)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");


//#region src/utils/roleLocalizationKey.ts
const roleToLocalizationKey = {
  /**
  * These are old role keys. We still need to support localization for those to avoid breaking labels in UI components for old instances.
  */
  basic_member: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("membershipRole__basicMember"),
  guest_member: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("membershipRole__guestMember"),
  admin: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("membershipRole__admin")
};
const roleLocalizationKey = role => {
  if (!role) return;
  return roleToLocalizationKey[role];
};
const customRoleLocalizationKey = role => {
  if (!role) return;
  return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)(`roles.${role}`);
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=organizationswitcher.chunk.js.map