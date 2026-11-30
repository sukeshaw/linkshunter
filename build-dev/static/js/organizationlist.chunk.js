"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["organizationlist"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/organizations/OrganizationPreview.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/organizations/OrganizationPreview.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationPreviewButton": () => (/* binding */ OrganizationPreviewButton),
/* harmony export */   "OrganizationPreviewListItem": () => (/* binding */ OrganizationPreviewListItem),
/* harmony export */   "OrganizationPreviewListItemButton": () => (/* binding */ OrganizationPreviewListItemButton),
/* harmony export */   "OrganizationPreviewListItems": () => (/* binding */ OrganizationPreviewListItems),
/* harmony export */   "OrganizationPreviewSpinner": () => (/* binding */ OrganizationPreviewSpinner),
/* harmony export */   "sharedMainIdentifierSx": () => (/* binding */ sharedMainIdentifierSx)
/* harmony export */ });
/* harmony import */ var _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../icons/arrow-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/PreviewButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PreviewButton.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/common/organizations/OrganizationPreview.tsx
const OrganizationPreviewListItems = _ref => {
  let {
    elementDescriptor,
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
    elementDescriptor,
    sx: t => ({
      maxHeight: `calc(8 * ${t.sizes.$12})`,
      overflowY: "auto",
      borderTopWidth: t.borderWidths.$normal,
      borderTopStyle: t.borderStyles.$solid,
      borderTopColor: t.colors.$borderAlpha100,
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_3__.common.unstyledScrollbar(t)
    }),
    children
  });
};
const sharedStyles = t => ({
  padding: `${t.space.$4} ${t.space.$5}`
});
const sharedMainIdentifierSx = t => ({
  color: t.colors.$colorForeground,
  ":hover": {
    color: t.colors.$colorForeground
  }
});
const OrganizationPreviewListItem = _ref2 => {
  let {
    children,
    elementId,
    elementDescriptor,
    organizationData
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    align: "center",
    gap: 2,
    sx: [t => ({
      minHeight: "unset",
      justifyContent: "space-between",
      borderTopWidth: t.borderWidths.$normal,
      borderTopStyle: t.borderStyles.$solid,
      borderTopColor: t.colors.$borderAlpha100
    }), sharedStyles],
    elementDescriptor,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_4__.OrganizationPreview, {
      elementId,
      mainIdentifierSx: sharedMainIdentifierSx,
      organization: organizationData
    }), children]
  });
};
const OrganizationPreviewSpinner = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_, ref) => {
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
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.spinner
      })
    })
  });
});
const OrganizationPreviewListItemButton = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Button, {
    textVariant: "buttonSmall",
    variant: "outline",
    size: "xs",
    ...props
  });
};
const OrganizationPreviewButton = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_6__.PreviewButton, {
    sx: [sharedStyles],
    icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_7__["default"],
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/OrganizationListPage.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/OrganizationListPage.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationListPage": () => (/* binding */ OrganizationListPage)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/OrganizationList.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationList.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _CreateOrganization_CreateOrganizationForm_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../CreateOrganization/CreateOrganizationForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/CreateOrganization/CreateOrganizationForm.js");
/* harmony import */ var _elements_Actions_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Actions.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Actions.js");
/* harmony import */ var _common_CreateOrganizationAction_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/CreateOrganizationAction.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/CreateOrganizationAction.js");
/* harmony import */ var _common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../common/organizations/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/organizations/OrganizationPreview.js");
/* harmony import */ var _hooks_useOrganizationListInView_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useOrganizationListInView.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useOrganizationListInView.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js");
/* harmony import */ var _UserMembershipList_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./UserMembershipList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserMembershipList.js");
/* harmony import */ var _UserInvitationList_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./UserInvitationList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserInvitationList.js");
/* harmony import */ var _UserSuggestionList_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./UserSuggestionList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserSuggestionList.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




















//#region src/components/OrganizationList/OrganizationListPage.tsx
const CreateOrganizationButton = _ref => {
  let {
    onCreateOrganizationClick
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_common_CreateOrganizationAction_js__WEBPACK_IMPORTED_MODULE_2__.CreateOrganizationAction, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.organizationListCreateOrganizationActionButton,
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationList.action__createOrganization"),
    onClick: onCreateOrganizationClick,
    sx: t => ({
      borderTopWidth: t.borderWidths.$normal,
      borderTopStyle: t.borderStyles.$solid,
      borderTopColor: t.colors.$borderAlpha100,
      padding: `${t.space.$5} ${t.space.$5}`
    }),
    iconSx: t => ({
      width: t.sizes.$9,
      height: t.sizes.$6
    })
  });
};
const OrganizationListPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.withCardStateProvider)(() => {
  const {
    userMemberships,
    userSuggestions,
    userInvitations
  } = (0,_hooks_useOrganizationListInView_js__WEBPACK_IMPORTED_MODULE_6__.useOrganizationListInView)();
  const isLoading = userMemberships?.isLoading || userInvitations?.isLoading || userSuggestions?.isLoading;
  const hasAnyData = !!(userMemberships?.count || userInvitations?.count || userSuggestions?.count);
  const {
    hidePersonal
  } = (0,_contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_7__.useOrganizationListContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
      sx: t => ({
        padding: `${t.space.$4} ${t.space.$none} ${t.space.$none}`
      }),
      children: [isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Flex, {
        direction: "row",
        align: "center",
        justify: "center",
        sx: t => ({
          height: "100%",
          minHeight: t.sizes.$60
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Spinner, {
          size: "lg",
          colorScheme: "primary",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.spinner
        })
      }), !isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(OrganizationListFlows, {
        showListInitially: !(hidePersonal && !hasAnyData)
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {})]
  });
});
const OrganizationListFlows = _ref2 => {
  let {
    showListInitially
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const {
    navigateAfterCreateOrganization,
    skipInvitationScreen
  } = (0,_contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_7__.useOrganizationListContext)();
  const [isCreateOrganizationFlow, setCreateOrganizationFlow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!showListInitially);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [!isCreateOrganizationFlow && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(OrganizationListPageList, {
      onCreateOrganizationClick: () => setCreateOrganizationFlow(true)
    }), isCreateOrganizationFlow && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
        sx: t => ({
          margin: `${t.space.$none} ${t.space.$5}`
        }),
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Box, {
        sx: t => ({
          padding: `${t.space.$none} ${t.space.$5} ${t.space.$5}`
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_CreateOrganization_CreateOrganizationForm_js__WEBPACK_IMPORTED_MODULE_10__.CreateOrganizationForm, {
          flow: "organizationList",
          startPage: {
            headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationList.createOrganization")
          },
          skipInvitationScreen,
          navigateAfterCreateOrganization: org => navigateAfterCreateOrganization(org).then(() => setCreateOrganizationFlow(false)),
          onCancel: showListInitially && isCreateOrganizationFlow ? () => setCreateOrganizationFlow(false) : void 0
        })
      })]
    })]
  });
};
const OrganizationListPageList = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const environment = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_11__.useEnvironment)();
  const {
    ref,
    userMemberships,
    userSuggestions,
    userInvitations
  } = (0,_hooks_useOrganizationListInView_js__WEBPACK_IMPORTED_MODULE_6__.useOrganizationListInView)();
  const {
    hidePersonal
  } = (0,_contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_7__.useOrganizationListContext)();
  const isLoading = userMemberships?.isLoading || userInvitations?.isLoading || userSuggestions?.isLoading;
  const hasNextPage = userMemberships?.hasNextPage || userInvitations?.hasNextPage || userSuggestions?.hasNextPage;
  const onCreateOrganizationClick = () => {
    card.setError(void 0);
    props.onCreateOrganizationClick();
  };
  const userInvitationsData = userInvitations.data?.filter(a => !!a);
  const userSuggestionsData = userSuggestions.data?.filter(a => !!a);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Root, {
      sx: t => ({
        padding: `${t.space.$4} ${t.space.$4} ${t.space.$none}`
      }),
      showLogo: true,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Title, {
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)(!hidePersonal ? "organizationList.title" : "organizationList.titleWithoutPersonal")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Subtitle, {
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationList.subtitle", {
          applicationName: environment.displayConfig.applicationName
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
      sx: t => ({
        margin: `${t.space.$none} ${t.space.$5}`
      }),
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Col, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.main,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_13__.PreviewListItems, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_14__.Actions, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserMembershipList_js__WEBPACK_IMPORTED_MODULE_15__.PersonalAccountPreview, {}), (userMemberships.count || 0) > 0 && userMemberships.data?.map(inv => {
            return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserMembershipList_js__WEBPACK_IMPORTED_MODULE_15__.MembershipPreview, {
              ...inv
            }, inv.id);
          }), !userMemberships.hasNextPage && userInvitationsData?.map(inv => {
            return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserInvitationList_js__WEBPACK_IMPORTED_MODULE_16__.InvitationPreview, {
              ...inv
            }, inv.id);
          }), !userMemberships.hasNextPage && !userInvitations.hasNextPage && userSuggestionsData?.map(inv => {
            return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserSuggestionList_js__WEBPACK_IMPORTED_MODULE_17__.SuggestionPreview, {
              ...inv
            }, inv.id);
          }), (hasNextPage || isLoading) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_18__.OrganizationPreviewSpinner, {
            ref
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CreateOrganizationButton, {
            onCreateOrganizationClick
          })]
        })
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserInvitationList.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserInvitationList.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InvitationPreview": () => (/* binding */ InvitationPreview)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../OrganizationSwitcher/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js");
/* harmony import */ var _UserMembershipList_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./UserMembershipList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserMembershipList.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/utils.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/OrganizationList/UserInvitationList.tsx
const AcceptRejectInvitationButtons = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_3__.PreviewListItemButton, {
    isLoading: (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)().isLoading,
    onClick: props.onAccept,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationList.action__invitationAccept")
  });
};
const InvitationPreview = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.withCardStateProvider)(props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const {
    getOrganization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const [acceptedOrganization, setAcceptedOrganization] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    userInvitations
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)({
    userInvitations: _utils_js__WEBPACK_IMPORTED_MODULE_6__.organizationListParams.userInvitations,
    userMemberships: _utils_js__WEBPACK_IMPORTED_MODULE_6__.organizationListParams.userMemberships
  });
  const handleAccept = () => {
    return card.runAsync(async () => {
      return [await props.accept(), await getOrganization(props.publicOrganizationData.id)];
    }).then(_ref => {
      let [updatedItem, organization] = _ref;
      userInvitations?.setData?.(cachedPages => (0,_OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_7__.populateCacheUpdateItem)(updatedItem, cachedPages, "negative"));
      setAcceptedOrganization(organization);
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [], card.setError));
  };
  if (acceptedOrganization) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UserMembershipList_js__WEBPACK_IMPORTED_MODULE_9__.MembershipPreview, {
    organization: acceptedOrganization
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_3__.PreviewListItem, {
    organizationData: props.publicOrganizationData,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AcceptRejectInvitationButtons, {
      onAccept: handleAccept
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserMembershipList.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserMembershipList.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MembershipPreview": () => (/* binding */ MembershipPreview),
/* harmony export */   "PersonalAccountPreview": () => (/* binding */ PersonalAccountPreview)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/OrganizationList.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationList.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/organizations/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/organizations/OrganizationPreview.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js");
/* harmony import */ var _elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/PersonalWorkspacePreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PersonalWorkspacePreview.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/OrganizationList/UserMembershipList.tsx
const MembershipPreview = props => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    navigateAfterSelectOrganization
  } = (0,_contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_3__.useOrganizationListContext)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const {
    isLoaded,
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)();
  if (!isLoaded) return null;
  const handleOrganizationClicked = organization => {
    return card.runAsync(async () => {
      try {
        await setActive({
          organization
        });
        await navigateAfterSelectOrganization(organization);
      } catch (err) {
        if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) {
          (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], card.setError);
          return;
        }
        switch (err.errors?.[0]?.code) {
          case "organization_not_found_or_unauthorized":
          case "not_a_member_in_organization":
            if (user?.createOrganizationEnabled) card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("unstable__errors.organization_not_found_or_unauthorized")));else card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("unstable__errors.organization_not_found_or_unauthorized_with_create_organization_disabled")));
            break;
          default:
            (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], card.setError);
        }
      }
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_8__.OrganizationListPreviewButton, {
    onClick: () => handleOrganizationClicked(props.organization),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationPreview, {
      elementId: "organizationList",
      mainIdentifierSx: _common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_10__.sharedMainIdentifierSx,
      organization: props.organization
    })
  });
};
const PersonalAccountPreview = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(() => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    hidePersonal,
    navigateAfterSelectPersonal
  } = (0,_contexts_components_OrganizationList_js__WEBPACK_IMPORTED_MODULE_3__.useOrganizationListContext)();
  const {
    isLoaded,
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganizationList)();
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
  const handlePersonalClicked = () => {
    if (!isLoaded) return;
    return card.runAsync(async () => {
      await setActive({
        organization: null
      });
      await navigateAfterSelectPersonal(user);
    });
  };
  if (hidePersonal) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_8__.OrganizationListPreviewButton, {
    onClick: handlePersonalClicked,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_PersonalWorkspacePreview_js__WEBPACK_IMPORTED_MODULE_11__.PersonalWorkspacePreview, {
      user: userWithoutIdentifiers,
      mainIdentifierSx: _common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_10__.sharedMainIdentifierSx,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationSwitcher.personalWorkspace")
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserSuggestionList.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/UserSuggestionList.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SuggestionPreview": () => (/* binding */ SuggestionPreview)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../OrganizationSwitcher/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/utils.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationList/UserSuggestionList.tsx
const AcceptRejectInvitationButtons = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    userSuggestions
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)({
    userSuggestions: _utils_js__WEBPACK_IMPORTED_MODULE_2__.organizationListParams.userSuggestions
  });
  const handleAccept = () => {
    return card.runAsync(props.accept).then(updatedItem => userSuggestions?.setData?.(pages => (0,_OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateCacheUpdateItem)(updatedItem, pages))).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError));
  };
  if (props.status === "accepted") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
    colorScheme: "secondary",
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationList.suggestionsAcceptedLabel")
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_8__.PreviewListItemButton, {
    isLoading: card.isLoading,
    onClick: handleAccept,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationList.action__suggestionsAccept")
  });
};
const SuggestionPreview = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_8__.PreviewListItem, {
    organizationData: props.publicOrganizationData,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AcceptRejectInvitationButtons, {
      ...props
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/index.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/index.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationList": () => (/* binding */ OrganizationList)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _OrganizationListPage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./OrganizationListPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/OrganizationListPage.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/OrganizationList/index.tsx
const OrganizationListInternal = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Root, {
    flow: "organizationList",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_2__.Switch, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_3__.Route, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(AuthenticatedRoutes, {})
        })
      })
    })
  });
};
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_4__.withCoreUserGuard)(_OrganizationListPage_js__WEBPACK_IMPORTED_MODULE_5__.OrganizationListPage);
const OrganizationList = OrganizationListInternal;

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/shared.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationListPreviewButton": () => (/* binding */ OrganizationListPreviewButton),
/* harmony export */   "PreviewListItem": () => (/* binding */ PreviewListItem),
/* harmony export */   "PreviewListItemButton": () => (/* binding */ PreviewListItemButton),
/* harmony export */   "PreviewListItems": () => (/* binding */ PreviewListItems)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/organizations/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/organizations/OrganizationPreview.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationList/shared.tsx
const PreviewListItems = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_1__.OrganizationPreviewListItems, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.organizationListPreviewItems,
    ...props
  });
};
const PreviewListItem = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_1__.OrganizationPreviewListItem, {
    elementId: "organizationList",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.organizationListPreviewItem,
    ...props
  });
};
const PreviewListItemButton = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_1__.OrganizationPreviewListItemButton, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.organizationListPreviewItemActionButton,
    ...props
  });
};
const OrganizationListPreviewButton = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_common_organizations_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_1__.OrganizationPreviewButton, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.organizationListPreviewButton,
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/utils.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationList/utils.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "organizationListParams": () => (/* binding */ organizationListParams)
/* harmony export */ });
//#region src/components/OrganizationList/utils.ts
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

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationList.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationList.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationListContext": () => (/* binding */ OrganizationListContext),
/* harmony export */   "useOrganizationListContext": () => (/* binding */ useOrganizationListContext)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils.js */ "./node_modules/@clerk/shared/dist/url.mjs");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");





//#region src/contexts/components/OrganizationList.ts
const OrganizationListContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useOrganizationListContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(OrganizationListContext);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const {
    displayConfig,
    organizationSettings
  } = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  if (!context || context.componentName !== "OrganizationList") throw new Error("Clerk: useOrganizationListContext called outside OrganizationList.");
  const {
    componentName,
    ...ctx
  } = context;
  const afterCreateOrganizationUrl = ctx.afterCreateOrganizationUrl || displayConfig.afterCreateOrganizationUrl;
  const navigateAfterCreateOrganization = organization => {
    if (typeof ctx.afterCreateOrganizationUrl === "function") return navigate(ctx.afterCreateOrganizationUrl(organization));
    if (ctx.afterCreateOrganizationUrl) return navigate((0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterCreateOrganizationUrl,
      entity: organization
    }));
    return navigate(displayConfig.afterCreateOrganizationUrl);
  };
  const navigateAfterSelectOrganizationOrPersonal = _ref => {
    let {
      organization,
      user
    } = _ref;
    if (typeof ctx.afterSelectPersonalUrl === "function" && user) return navigate(ctx.afterSelectPersonalUrl(user));
    if (typeof ctx.afterSelectOrganizationUrl === "function" && organization) return navigate(ctx.afterSelectOrganizationUrl(organization));
    if (ctx.afterSelectPersonalUrl && user) return navigate((0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterSelectPersonalUrl,
      entity: user
    }));
    if (ctx.afterSelectOrganizationUrl && organization) return navigate((0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.populateParamFromObject)({
      urlWithParam: ctx.afterSelectOrganizationUrl,
      entity: organization
    }));
    return Promise.resolve();
  };
  const navigateAfterSelectOrganization = organization => navigateAfterSelectOrganizationOrPersonal({
    organization
  });
  const navigateAfterSelectPersonal = user => navigateAfterSelectOrganizationOrPersonal({
    user
  });
  return {
    ...ctx,
    afterCreateOrganizationUrl,
    skipInvitationScreen: ctx.skipInvitationScreen || false,
    hidePersonal: organizationSettings.forceOrganizationSelection || ctx.hidePersonal || false,
    navigateAfterCreateOrganization,
    navigateAfterSelectOrganization,
    navigateAfterSelectPersonal,
    componentName
  };
};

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useOrganizationListInView.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useOrganizationListInView.js ***!
  \*******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useOrganizationListInView": () => (/* binding */ useOrganizationListInView)
/* harmony export */ });
/* harmony import */ var _useInView_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useInView.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js");
/* harmony import */ var _components_OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../components/OrganizationSwitcher/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");




//#region src/hooks/useOrganizationListInView.ts
/**
* @internal
*
* `enabled` withholds the list params so the three requests do not start. Defaults on.
*/
const useOrganizationListInView = function () {
  let {
    enabled = true
  } = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const {
    userMemberships,
    userInvitations,
    userSuggestions
  } = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)(enabled ? _components_OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_1__.organizationListParams : void 0);
  const {
    ref
  } = (0,_useInView_js__WEBPACK_IMPORTED_MODULE_2__.useInView)({
    threshold: 0,
    onChange: inView => {
      if (!enabled || !inView) return;
      if (userMemberships.hasNextPage) userMemberships.fetchNext?.();else if (userInvitations.hasNextPage) userInvitations.fetchNext?.();else userSuggestions.fetchNext?.();
    }
  });
  return {
    userMemberships,
    userInvitations,
    userSuggestions,
    ref
  };
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=organizationlist.chunk.js.map