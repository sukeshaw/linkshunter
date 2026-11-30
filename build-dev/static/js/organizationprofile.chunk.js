"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["organizationprofile"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/componentGuards.mjs":
/*!*******************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/componentGuards.mjs ***!
  \*******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "disabledAllAPIKeysFeatures": () => (/* binding */ disabledAllAPIKeysFeatures),
/* harmony export */   "disabledAllBillingFeatures": () => (/* binding */ disabledAllBillingFeatures),
/* harmony export */   "disabledEmailAddressAttribute": () => (/* binding */ disabledEmailAddressAttribute),
/* harmony export */   "disabledOrganizationAPIKeysFeature": () => (/* binding */ disabledOrganizationAPIKeysFeature),
/* harmony export */   "disabledOrganizationBillingFeature": () => (/* binding */ disabledOrganizationBillingFeature),
/* harmony export */   "disabledOrganizationsFeature": () => (/* binding */ disabledOrganizationsFeature),
/* harmony export */   "disabledSelfServeDirectorySyncFeature": () => (/* binding */ disabledSelfServeDirectorySyncFeature),
/* harmony export */   "disabledSelfServeSSOFeature": () => (/* binding */ disabledSelfServeSSOFeature),
/* harmony export */   "disabledUserAPIKeysFeature": () => (/* binding */ disabledUserAPIKeysFeature),
/* harmony export */   "disabledUserBillingFeature": () => (/* binding */ disabledUserBillingFeature),
/* harmony export */   "isSignedInAndSingleSessionModeEnabled": () => (/* binding */ isSignedInAndSingleSessionModeEnabled),
/* harmony export */   "noOrganizationExists": () => (/* binding */ noOrganizationExists),
/* harmony export */   "noUserExists": () => (/* binding */ noUserExists)
/* harmony export */ });
//#region src/internal/clerk-js/componentGuards.ts
const isSignedInAndSingleSessionModeEnabled = (clerk, environment) => {
  return !!(clerk.isSignedIn && environment?.authConfig.singleSessionMode);
};
const noUserExists = clerk => {
  return !clerk.user;
};
const noOrganizationExists = clerk => {
  return !clerk.organization;
};
const disabledOrganizationsFeature = (_, environment) => {
  return !environment?.organizationSettings.enabled;
};
const disabledUserBillingFeature = (_, environment) => {
  return !environment?.commerceSettings.billing.user.enabled;
};
const disabledOrganizationBillingFeature = (_, environment) => {
  return !environment?.commerceSettings.billing.organization.enabled;
};
const disabledAllBillingFeatures = (_, environment) => {
  return disabledUserBillingFeature(_, environment) && disabledOrganizationBillingFeature(_, environment);
};
const disabledUserAPIKeysFeature = (_, environment) => {
  return !environment?.apiKeysSettings?.user_api_keys_enabled;
};
const disabledOrganizationAPIKeysFeature = (_, environment) => {
  return !environment?.apiKeysSettings?.orgs_api_keys_enabled;
};
const disabledAllAPIKeysFeatures = (_, environment) => {
  return disabledUserAPIKeysFeature(_, environment) && disabledOrganizationAPIKeysFeature(_, environment);
};
const disabledSelfServeSSOFeature = (clerk, environment) => {
  return !environment?.userSettings.enterpriseSSO.self_serve_sso || !clerk.organization?.selfServeSSOEnabled;
};
const disabledSelfServeDirectorySyncFeature = (clerk, environment) => {
  return !environment?.userSettings.enterpriseSSO.self_serve_sso || !environment?.userSettings.enterpriseSSO.self_serve_directory_sync || !clerk.organization?.selfServeDirectorySyncEnabled;
};
const disabledEmailAddressAttribute = (_, environment) => {
  return !environment?.userSettings.attributes.email_address?.enabled;
};

//#endregion


/***/ }),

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/CalloutWithAction.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/CalloutWithAction.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CalloutWithAction": () => (/* binding */ CalloutWithAction)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/common/CalloutWithAction.tsx
const CalloutWithAction = props => {
  const {
    icon,
    text,
    textSx,
    actionLabel,
    onClick: onClickProp
  } = props;
  const onClick = e => {
    onClickProp?.(e);
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    sx: theme => ({
      background: theme.colors.$neutralAlpha50,
      padding: `${theme.space.$2x5} ${theme.space.$4}`,
      justifyContent: "space-between",
      alignItems: "flex-start",
      borderRadius: theme.radii.$md
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
      gap: 2,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Icon, {
        colorScheme: "neutral",
        icon,
        sx: t => ({
          marginTop: t.space.$1
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Col, {
        gap: 4,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
          colorScheme: "secondary",
          sx: textSx,
          localizationKey: text,
          children: props.children
        }), actionLabel && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Link, {
          colorScheme: "primary",
          variant: "subtitle",
          localizationKey: actionLabel,
          onClick
        })]
      })]
    })
  });
};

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActionConfirmationPage.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActionConfirmationPage.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DeleteOrganizationForm": () => (/* binding */ DeleteOrganizationForm),
/* harmony export */   "LeaveOrganizationForm": () => (/* binding */ LeaveOrganizationForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/SuccessPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SuccessPage.js");
/* harmony import */ var _OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../OrganizationSwitcher/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationSwitcher/utils.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/OrganizationProfile/ActionConfirmationPage.tsx
const useLeaveWithRevalidations = leavePromise => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    navigateAfterLeaveOrganization
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationProfileContext)();
  const {
    userMemberships,
    userInvitations
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganizationList)({
    userMemberships: _OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_3__.organizationListParams.userMemberships,
    userInvitations: _OrganizationSwitcher_utils_js__WEBPACK_IMPORTED_MODULE_3__.organizationListParams.userInvitations
  });
  return () => card.runAsync(async () => {
    await leavePromise?.();
  }).then(() => {
    userMemberships.revalidate?.();
    userInvitations.revalidate?.();
    navigateAfterLeaveOrganization();
  });
};
const LeaveOrganizationForm = props => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const leaveOrg = useLeaveWithRevalidations(() => user.leaveOrganization(organization.id));
  if (!organization || !user) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ActionConfirmationPage, {
    organizationName: organization.name,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.messageLine1"),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.messageLine2"),
    actionDescription: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.actionDescription", {
      organizationName: organization.name
    }),
    submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.title"),
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.successMessage"),
    onConfirmation: leaveOrg,
    ...props
  });
};
const DeleteOrganizationForm = props => {
  const {
    organization,
    membership
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const deleteOrg = useLeaveWithRevalidations((0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useReverification)(() => organization?.destroy()));
  if (!organization || !membership) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ActionConfirmationPage, {
    organizationName: organization.name,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.messageLine1"),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.messageLine2"),
    actionDescription: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.actionDescription", {
      organizationName: organization.name
    }),
    submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.title"),
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.successMessage"),
    onConfirmation: deleteOrg,
    ...props
  });
};
const ActionConfirmationPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  const {
    title,
    messageLine1,
    messageLine2,
    actionDescription,
    organizationName,
    successMessage,
    submitLabel,
    onSuccess,
    onReset,
    onConfirmation,
    colorScheme = "danger"
  } = props;
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__.useWizard)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const confirmationField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__.useFormControl)("deleteOrganizationConfirmation", "", {
    type: "text",
    label: actionDescription,
    isRequired: true,
    placeholder: organizationName
  });
  const canSubmit = actionDescription ? confirmationField.value === organizationName : true;
  const handleSubmit = async () => {
    if (!canSubmit) return;
    try {
      await onConfirmation().then(() => wizard.nextStep());
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(e, [], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
      headerTitle: title,
      gap: 1,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
        onSubmit: handleSubmit,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Col, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
            localizationKey: messageLine1,
            colorScheme: "secondary"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
            localizationKey: messageLine2,
            colorScheme: "danger"
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
          elementId: confirmationField.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
            ...confirmationField.props
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__.FormButtonContainer, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.SubmitButton, {
            block: false,
            colorScheme,
            localizationKey: submitLabel,
            isDisabled: !canSubmit
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ResetButton, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.formButtonReset"),
            block: false,
            onClick: onReset
          })]
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_13__.SuccessPage, {
      title,
      text: successMessage,
      onFinish: onSuccess
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActiveMembersList.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActiveMembersList.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ActiveMembersList": () => (/* binding */ ActiveMembersList)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./MemberListTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MemberListTable.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/OrganizationProfile/ActiveMembersList.tsx
const ActiveMembersList = _ref => {
  let {
    memberships,
    pageSize
  } = _ref;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const {
    options,
    isLoading: loadingRoles,
    hasRoleSetMigration
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__.useFetchRoles)();
  if (!organization) return null;
  const handleRoleChange = membership => newRole => card.runAsync(() => membership.update({
    role: newRole
  })).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError));
  const handleRemove = membership => async () => {
    return card.runAsync(async () => {
      const destroyedMembership = await membership.destroy();
      await memberships?.revalidate?.();
      return destroyedMembership;
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__.DataTable, {
    page: memberships?.page || 1,
    onPageChange: n => memberships?.fetchPage?.(n),
    itemCount: memberships?.count || 0,
    pageCount: memberships?.pageCount || 0,
    itemsPerPage: pageSize,
    isLoading: memberships?.isLoading && !memberships?.data.length || loadingRoles,
    emptyStateLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.detailsTitle__emptyRow"),
    headers: [{
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__user")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__joined")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__role")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__actions"),
      align: "right"
    }],
    rows: (memberships?.data || []).map(m => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(MemberRow, {
      membership: m,
      options,
      onRoleChange: handleRoleChange(m),
      onRemove: handleRemove(m),
      hasRoleSetMigration
    }, m.id))
  });
};
const MemberRow = props => {
  const {
    membership,
    onRemove,
    onRoleChange,
    options,
    hasRoleSetMigration
  } = props;
  const {
    localizeCustomRole
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizeCustomRoles)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const isCurrentUser = user?.id === membership.publicUserData?.userId;
  const isDeprovisioned = membership.publicUserData?.deprovisioned;
  const unlocalizedRoleLabel = options?.find(a => a.value === membership.role)?.label;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__.RowContainer, {
    isDisabled: isDeprovisioned,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__.UserPreview, {
        sx: {
          maxWidth: "30ch"
        },
        user: membership.publicUserData,
        subtitle: membership.publicUserData?.identifier,
        subtitleProps: {
          variant: "caption"
        },
        badge: isCurrentUser ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Badge, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("badge__you")
        }) : isDeprovisioned ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Badge, {
          colorScheme: "secondary",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("badge__deprovisioned")
        }) : membership.publicUserData?.banned ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Badge, {
          colorScheme: "danger",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("badge__banned")
        }) : void 0
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
        as: "span",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formattedDate,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formattedDate.setId("tableCell"),
        children: membership.createdAt.toLocaleDateString()
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_10__.Protect, {
        permission: "org:sys_memberships:manage",
        fallback: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
          sx: t => ({
            opacity: t.opacity.$inactive
          }),
          children: localizeCustomRole(membership.role) || unlocalizedRoleLabel
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__.RoleSelect, {
          isDisabled: card.isLoading || !onRoleChange || hasRoleSetMigration || isDeprovisioned,
          value: membership.role,
          fallbackLabel: membership.roleName,
          onChange: onRoleChange,
          roles: options
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      sx: {
        textAlign: "end"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_10__.Protect, {
        permission: "org:sys_memberships:manage",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_11__.ThreeDotsMenu, {
          actions: [{
            label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.menuAction__remove"),
            isDestructive: true,
            onClick: onRemove,
            isDisabled: isCurrentUser || isDeprovisioned
          }],
          elementId: "member"
        })
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/AddDomainForm.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/AddDomainForm.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddDomainForm": () => (/* binding */ AddDomainForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _VerifyDomainForm_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./VerifyDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/OrganizationProfile/AddDomainForm.tsx
const AddDomainForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    domains
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    domains: {
      infinite: true
    }
  });
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_4__.useWizard)({
    onNextStep: () => card.setError(void 0)
  });
  const [domainId, setDomainId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [verified, setVerified] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.createDomainPage.title");
  const subtitle = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.createDomainPage.subtitle");
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const nameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("name", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__organizationDomain"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldInputPlaceholder__organizationDomain")
  });
  if (!organization || !organizationSettings) return null;
  const canSubmit = nameField.value.trim() !== "";
  const onSubmit = e => {
    nameField.clearFeedback();
    e.preventDefault();
    return organization.createDomain(nameField.value).then(async res => {
      setDomainId(res.id);
      domains?.revalidate?.();
      if (res.verification && res.verification.status === "verified") setVerified(true);
      wizard.nextStep();
    }).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(err, [nameField], card.setError);
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_4__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
      headerTitle: title,
      headerSubtitle: subtitle,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
        onSubmit,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
          elementId: nameField.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
            ...nameField.props,
            autoFocus: true,
            ignorePasswordManager: true,
            isRequired: true
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtons, {
          isDisabled: !canSubmit,
          onReset
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_VerifyDomainForm_js__WEBPACK_IMPORTED_MODULE_12__.VerifyDomainForm, {
      domainId,
      onSuccess: () => {
        domains?.revalidate?.();
        onSuccess?.();
      },
      skipToVerified: verified,
      onReset
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/DomainList.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/DomainList.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DomainList": () => (/* binding */ DomainList)
/* harmony export */ });
/* harmony import */ var _hooks_useInView_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useInView.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _EnrollmentBadge_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./EnrollmentBadge.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnrollmentBadge.js");
/* harmony import */ var _RemoveDomainScreen_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./RemoveDomainScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainScreen.js");
/* harmony import */ var _VerifiedDomainScreen_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./VerifiedDomainScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainScreen.js");
/* harmony import */ var _VerifyDomainScreen_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./VerifyDomainScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainScreen.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationProfile/DomainList.tsx
const useMenuActions = domain => {
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  const menuActions = [];
  if (domain.verification && domain.verification.status === "verified") menuActions.push({
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.profilePage.domainSection.menuAction__manage"),
    onClick: () => open("manage")
  });else menuActions.push({
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.profilePage.domainSection.menuAction__verify"),
    onClick: () => open("verify")
  });
  menuActions.push({
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.profilePage.domainSection.menuAction__remove"),
    isDestructive: true,
    onClick: () => open("remove")
  });
  return menuActions;
};
const DomainListMenu = _ref => {
  let {
    domain
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_5__.ThreeDotsMenu, {
    actions: useMenuActions(domain)
  });
};
const DomainList = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_6__.withProtect)(props => {
  const {
    verificationStatus,
    enrollmentMode,
    fallback,
    ...rest
  } = props;
  const {
    organization,
    domains
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    domains: {
      infinite: true,
      ...rest
    }
  });
  const {
    ref
  } = (0,_hooks_useInView_js__WEBPACK_IMPORTED_MODULE_7__.useInView)({
    threshold: 0,
    onChange: inView => {
      if (inView) domains?.fetchNext?.();
    }
  });
  const domainList = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!domains?.data) return [];
    return domains.data.filter(d => {
      let matchesStatus = true;
      let matchesMode = true;
      if (verificationStatus) matchesStatus = !!d.verification && d.verification.status === verificationStatus;
      if (enrollmentMode) matchesMode = d.enrollmentMode === enrollmentMode;
      return matchesStatus && matchesMode;
    });
  }, [domains?.data]);
  if (!organization) return null;
  const hasNextOrFetching = domains?.hasNextPage || domains?.isFetching;
  if (domainList.length === 0 && !domains?.isLoading && !fallback) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_8__.ProfileSection.ItemList, {
    id: "organizationDomains",
    children: [domainList.length === 0 && !domains?.isLoading && fallback, domainList.map(domain => {
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_8__.ProfileSection.Item, {
          id: "organizationDomains",
          hoverable: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
            sx: t => ({
              gap: t.space.$1
            }),
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
              children: domain.name
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_EnrollmentBadge_js__WEBPACK_IMPORTED_MODULE_11__.EnrollmentBadge, {
              organizationDomain: domain
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_6__.Protect, {
            permission: "org:sys_domains:manage",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(DomainListMenu, {
              domain
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Open, {
          value: "remove",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Card, {
            variant: "destructive",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_RemoveDomainScreen_js__WEBPACK_IMPORTED_MODULE_12__.RemoveDomainScreen, {
              domainId: domain.id
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Open, {
          value: "verify",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Card, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_VerifyDomainScreen_js__WEBPACK_IMPORTED_MODULE_13__.VerifyDomainScreen, {
              domainId: domain.id
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Open, {
          value: "manage",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Card, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_VerifiedDomainScreen_js__WEBPACK_IMPORTED_MODULE_14__.VerifiedDomainScreen, {
              domainId: domain.id
            })
          })
        })]
      }, domain.id);
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Box, {
      ref: domains?.hasNextPage && !domains.isFetching ? ref : void 0,
      sx: {
        visibility: "hidden"
      }
    }), hasNextOrFetching && domains.data.length === 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Box, {
      sx: [t => ({
        width: "100%",
        height: t.space.$8,
        position: "relative"
      })],
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Box, {
        sx: {
          display: "flex",
          margin: "auto",
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translateY(-50%) translateX(-50%)"
        },
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Spinner, {
          size: "sm",
          colorScheme: "primary",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_15__.descriptors.spinner
        })
      })
    })]
  });
}, {
  permission: "org:sys_domains:read"
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnrollmentBadge.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnrollmentBadge.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnrollmentBadge": () => (/* binding */ EnrollmentBadge)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/EnrollmentBadge.tsx
const badgeLabelsMap = {
  manual_invitation: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.badge__manualInvitation"),
  automatic_invitation: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.badge__automaticInvitation"),
  automatic_suggestion: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.badge__automaticSuggestion"),
  enterprise_sso: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.badge__enterpriseSso")
};
const EnrollmentBadge = props => {
  const {
    organizationDomain
  } = props;
  if (!organizationDomain) return null;
  if (!(organizationDomain.ownershipVerification?.status === "verified" || organizationDomain.verification?.status === "verified")) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Badge, {
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.badge__unverified"),
    colorScheme: "warning"
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Badge, {
    localizationKey: badgeLabelsMap[organizationDomain.enrollmentMode],
    colorScheme: organizationDomain.enrollmentMode === "manual_invitation" ? "primary" : "success"
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InvitedMembersList.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InvitedMembersList.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InvitedMembersList": () => (/* binding */ InvitedMembersList)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./MemberListTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MemberListTable.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/OrganizationProfile/InvitedMembersList.tsx
const invitationsParams = {
  invitations: {
    pageSize: 10,
    keepPreviousData: true
  }
};
const InvitedMembersList = () => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    organization,
    invitations
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)(invitationsParams);
  const {
    options,
    isLoading: loadingRoles
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__.useFetchRoles)();
  if (!organization) return null;
  const revoke = invitation => async () => {
    return card.runAsync(async () => {
      await invitation.revoke();
      await invitations?.revalidate?.();
      return invitation;
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__.DataTable, {
    page: invitations?.page || 1,
    onPageChange: invitations?.fetchPage || (() => null),
    itemCount: invitations?.count || 0,
    pageCount: invitations?.pageCount || 0,
    itemsPerPage: invitationsParams.invitations.pageSize,
    isLoading: invitations?.isLoading || loadingRoles,
    emptyStateLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.invitationsTab.table__emptyRow"),
    headers: [{
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__user")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.invitedMembersTab.tableHeader__invited")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__role")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__actions"),
      align: "right"
    }],
    rows: (invitations?.data || []).map(i => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InvitationRow, {
      options,
      invitation: i,
      onRevoke: revoke(i)
    }, i.id))
  });
};
const InvitationRow = props => {
  const {
    invitation,
    onRevoke,
    options
  } = props;
  const {
    localizeCustomRole
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizeCustomRoles)();
  const unlocalizedRoleLabel = options?.find(a => a.value === invitation.role)?.label;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_5__.RowContainer, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__.UserPreview, {
        sx: {
          maxWidth: "30ch"
        },
        user: {
          primaryEmailAddress: {
            emailAddress: invitation.emailAddress
          }
        },
        subtitleProps: {
          variant: "caption"
        }
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Box, {
        as: "span",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formattedDate,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formattedDate.setId("tableCell"),
        children: invitation.createdAt.toLocaleDateString()
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
        colorScheme: "secondary",
        localizationKey: localizeCustomRole(invitation.role) || unlocalizedRoleLabel
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Td, {
      sx: {
        textAlign: "end"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_10__.ThreeDotsMenu, {
        actions: [{
          label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("organizationProfile.membersPage.invitedMembersTab.menuAction__revoke"),
          isDestructive: true,
          onClick: onRevoke
        }],
        elementId: "invitation"
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersActions.js":
/*!*********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersActions.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MembersActionsRow": () => (/* binding */ MembersActionsRow)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/billingPlanSeats.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billingPlanSeats.js");
/* harmony import */ var _contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/Plans.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Plans.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Tooltip.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js");
/* harmony import */ var _InviteMembersScreen_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./InviteMembersScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InviteMembersScreen.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/OrganizationProfile/MembersActions.tsx
const MembersActionsRow = _ref => {
  let {
    actionSlot
  } = _ref;
  const canManageMemberships = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_2__.useProtect)({
    permission: "org:sys_memberships:manage"
  });
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    subscriptionItems
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_3__.useSubscription)();
  const isBelowLimit = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!organization) return false;
    if (subscriptionItems.length > 0 && (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_4__.isPlanWithPerSeatCosts)(subscriptionItems[0].plan)) return true;
    if (organization.maxAllowedMemberships === 0) return true;
    return organization.membersCount + organization.pendingInvitationsCount < organization.maxAllowedMemberships;
  }, [organization, subscriptionItems]);
  const inviteButton = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.membersPageInviteButton,
    "aria-label": "Invite",
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.membersPage.action__invite"),
    isDisabled: !isBelowLimit
  });
  let wrappedInviteButton;
  if (isBelowLimit) wrappedInviteButton = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Trigger, {
    value: "invite",
    hideOnActive: !actionSlot,
    children: inviteButton
  });else wrappedInviteButton = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_10__.Tooltip.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_10__.Tooltip.Trigger, {
      children: inviteButton
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_10__.Tooltip.Content, {
      text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("unstable__errors.organization_membership_quota_exceeded")
    })]
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Root, {
    animate: false,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_11__.Animated, {
      asChild: true,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
        justify: actionSlot ? "between" : "end",
        sx: t => ({
          width: "100%",
          marginInlineStart: "auto",
          padding: `${t.space.$none} ${t.space.$1}`
        }),
        gap: actionSlot ? 2 : void 0,
        children: [actionSlot, canManageMemberships && wrappedInviteButton]
      })
    }), canManageMemberships && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_11__.Animated, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Open, {
        value: "invite",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
          sx: t => ({
            paddingBottom: t.space.$6,
            padding: `${t.space.$none} ${t.space.$1} ${t.space.$6} ${t.space.$1}`
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Card, {
            sx: {
              width: "100%"
            },
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_InviteMembersScreen_js__WEBPACK_IMPORTED_MODULE_12__.InviteMembersScreen, {})
          })
        })
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersSearch.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersSearch.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MembersSearch": () => (/* binding */ MembersSearch)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var _elements_SearchInput_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/SearchInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SearchInput.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/MembersSearch.tsx
const membersSearchDebounceMs = 500;
const MembersSearch = _ref => {
  let {
    query,
    value,
    memberships,
    onSearchChange,
    onQueryTrigger
  } = _ref;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const debounceTimer = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const handleChange = event => {
    const eventValue = event.target.value;
    onSearchChange(eventValue);
    if (eventValue === "") onQueryTrigger(eventValue);
  };
  function handleKeyUp() {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    debounceTimer.current = setTimeout(() => {
      onQueryTrigger(value.trim());
    }, membersSearchDebounceMs);
  }
  const handleClear = () => {
    if (debounceTimer.current) clearTimeout(debounceTimer.current);
    onSearchChange("");
    onQueryTrigger("");
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!query || !memberships?.data) return;
    if ((memberships?.count ?? 0) <= 10) memberships?.fetchPage?.(1);
  }, [query, memberships]);
  const isFetchingNewData = value && !!memberships?.isLoading && !!memberships.data?.length;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_3__.Animated, {
    asChild: true,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      sx: {
        width: "50%",
        [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.sm]: {
          width: "auto"
        }
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_SearchInput_js__WEBPACK_IMPORTED_MODULE_6__.SearchInput, {
        value,
        isLoading: !!isFetchingNewData,
        "aria-label": "Search",
        placeholder: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.membersPage.action__search")),
        leftIconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationProfileMembersSearchInputIcon,
        onKeyUp: handleKeyUp,
        onChange: handleChange,
        onClear: handleClear,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.organizationProfileMembersSearchInput
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationGeneralPage.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationGeneralPage.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationGeneralPage": () => (/* binding */ OrganizationGeneralPage)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/OrganizationPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js");
/* harmony import */ var _ActionConfirmationPage_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ActionConfirmationPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActionConfirmationPage.js");
/* harmony import */ var _AddDomainForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./AddDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/AddDomainForm.js");
/* harmony import */ var _DomainList_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./DomainList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/DomainList.js");
/* harmony import */ var _ProfileForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ProfileForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ProfileForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/OrganizationProfile/OrganizationGeneralPage.tsx
const ProfileScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ProfileForm_js__WEBPACK_IMPORTED_MODULE_3__.ProfileForm, {
    onSuccess: close,
    onReset: close
  });
};
const AddDomainScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_AddDomainForm_js__WEBPACK_IMPORTED_MODULE_4__.AddDomainForm, {
    onSuccess: close,
    onReset: close
  });
};
const LeaveOrganizationScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ActionConfirmationPage_js__WEBPACK_IMPORTED_MODULE_5__.LeaveOrganizationForm, {
    onSuccess: close,
    onReset: close
  });
};
const DeleteOrganizationScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ActionConfirmationPage_js__WEBPACK_IMPORTED_MODULE_5__.DeleteOrganizationForm, {
    onSuccess: close,
    onReset: close
  });
};
const OrganizationGeneralPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_6__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_6__.ProfileCard.PagePanel, {
      pageId: "organizationGeneral",
      titleKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.start.headerTitle__general"),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationProfileSection, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_8__.Protect, {
        permission: "org:sys_domains:read",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationDomainsSection, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationLeaveSection, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationDeleteSection, {})]
    })
  });
};
/**
* Renders the organization profile section (name, logo) with inline edit when the user has
* `org:sys_profile:manage`.
*
* @returns The profile section, or `null` when no organization is active.
*/
const OrganizationProfileSection = () => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  if (!organization) return null;
  const profile = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_OrganizationPreview_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationPreview, {
    size: "lg",
    mainIdentifierVariant: "subtitle",
    organization
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.start.profileSection.title"),
    id: "organizationProfile",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_8__.Protect, {
        permission: "org:sys_profile:manage",
        fallback: profile,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Closed, {
          value: "edit",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Item, {
            id: "organizationProfile",
            children: [profile, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Trigger, {
              value: "edit",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Button, {
                id: "organizationProfile",
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.start.profileSection.primaryButton")
              })
            })]
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Open, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(ProfileScreen, {})
        })
      })]
    })
  });
};
/**
* Renders the verified-domains section.
*
* @returns The domains section, or `null` when domains are disabled, no organization is active, or
* there are no domains and the user cannot add any.
*/
const OrganizationDomainsSection = () => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_12__.useEnvironment)();
  const {
    organization,
    domains
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)({
    domains: {
      infinite: true
    }
  });
  const canManageDomains = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_8__.useProtect)({
    permission: "org:sys_domains:manage"
  });
  if (!organizationSettings || !organization) return null;
  if (!organizationSettings.domains.enabled) return null;
  if (!domains?.data?.length && !canManageDomains) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.domainSection.title"),
    id: "organizationDomains",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_DomainList_js__WEBPACK_IMPORTED_MODULE_13__.DomainList, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_8__.Protect, {
        permission: "org:sys_domains:manage",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Trigger, {
          value: "add",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_14__.Col, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ArrowButton, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.domainSection.primaryButton"),
              id: "organizationDomains"
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_14__.Text, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.domainSection.subtitle"),
              sx: t => ({
                paddingInlineStart: t.space.$8x5
              }),
              colorScheme: "secondary"
            })]
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Open, {
          value: "add",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Card, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AddDomainScreen, {})
          })
        })]
      })]
    })
  });
};
/**
* Renders the "leave organization" action in the danger section.
*
* @returns The leave-organization section, or `null` when no organization is active.
*/
const OrganizationLeaveSection = () => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Root, {
    id: "organizationDanger",
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.title"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Closed, {
        value: "leave",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Item, {
          sx: t => ({
            paddingTop: 0,
            paddingBottom: 0,
            paddingInlineStart: t.space.$1
          }),
          id: "organizationDanger",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Trigger, {
            value: "leave",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Button, {
              id: "organizationDanger",
              variant: "ghost",
              colorScheme: "danger",
              textVariant: "buttonLarge",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.dangerSection.leaveOrganization.title")
            })
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Open, {
        value: "leave",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Card, {
          variant: "destructive",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(LeaveOrganizationScreen, {})
        })
      })]
    })
  });
};
/**
* Renders the "delete organization" action in the danger section.
*
* @returns The delete-organization section, or `null` when no organization is active, the user
* lacks `org:sys_profile:delete`, or admin delete is disabled.
*/
const OrganizationDeleteSection = () => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)();
  const canDeleteOrganization = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_8__.useProtect)({
    permission: "org:sys_profile:delete"
  });
  if (!organization) return null;
  const adminDeleteEnabled = organization.adminDeleteEnabled;
  if (!canDeleteOrganization || !adminDeleteEnabled) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Root, {
    id: "organizationDanger",
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.title"),
    sx: t => ({
      marginBottom: t.space.$4
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Closed, {
        value: "delete",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Item, {
          sx: t => ({
            paddingTop: 0,
            paddingBottom: 0,
            paddingInlineStart: t.space.$1
          }),
          id: "organizationDanger",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Trigger, {
            value: "delete",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Button, {
              id: "organizationDanger",
              variant: "ghost",
              colorScheme: "danger",
              textVariant: "buttonLarge",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.profilePage.dangerSection.deleteOrganization.title")
            })
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Open, {
        value: "delete",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_11__.Action.Card, {
          variant: "destructive",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DeleteOrganizationScreen, {})
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembers.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembers.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationMembers": () => (/* binding */ OrganizationMembers)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_users_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../icons/users.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/users.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../common/NotificationCountBadge.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/NotificationCountBadge.js");
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/Tabs.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tabs.js");
/* harmony import */ var _ActiveMembersList_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./ActiveMembersList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ActiveMembersList.js");
/* harmony import */ var _MembersActions_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./MembersActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersActions.js");
/* harmony import */ var _MembersSearch_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./MembersSearch.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersSearch.js");
/* harmony import */ var _OrganizationMembersTabInvitations_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./OrganizationMembersTabInvitations.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabInvitations.js");
/* harmony import */ var _OrganizationMembersTabRequests_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./OrganizationMembersTabRequests.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabRequests.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


























//#region src/components/OrganizationProfile/OrganizationMembers.tsx
const ACTIVE_MEMBERS_PAGE_SIZE = 10;
const OrganizationMembers = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(() => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    hasRoleSetMigration
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_4__.useFetchRoles)();
  const canManageMemberships = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_5__.useProtect)({
    permission: "org:sys_memberships:manage"
  });
  const canReadMemberships = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_5__.useProtect)({
    permission: "org:sys_memberships:read"
  });
  const isDomainsEnabled = organizationSettings?.domains?.enabled && canManageMemberships;
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const {
    membershipRequests,
    memberships,
    invitations,
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    membershipRequests: isDomainsEnabled || void 0,
    invitations: canManageMemberships || void 0,
    memberships: canReadMemberships ? {
      keepPreviousData: true,
      query: query || void 0
    } : void 0
  });
  if (canManageMemberships === null) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_7__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.page,
      gap: 2,
      sx: {
        isolation: "isolate"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.profilePage,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.profilePage.setId("organizationMembers"),
        gap: 4,
        sx: theme => ({
          paddingBottom: theme.space.$13
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Root, {
          animate: false,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_11__.Animated, {
            asChild: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Root, {
              contentSx: {
                [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_13__.mqu.md]: {
                  flexDirection: "row",
                  width: "100%",
                  justifyContent: "space-between"
                }
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Title, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.start.headerTitle__members"),
                textVariant: "h2"
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Alert, {
            children: card.error
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.Tabs, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.TabsList, {
              sx: t => ({
                gap: t.space.$2
              }),
              children: [canReadMemberships && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.Tab, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.membersPage.start.headerTitle__members"),
                children: !!memberships?.count && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__.NotificationCountBadge, {
                  shouldAnimate: !query,
                  notificationCount: memberships.count,
                  colorScheme: "outline"
                })
              }), canManageMemberships && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.Tab, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.membersPage.start.headerTitle__invitations"),
                children: invitations?.data && !invitations.isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__.NotificationCountBadge, {
                  notificationCount: invitations.count,
                  colorScheme: "outline"
                })
              }), canManageMemberships && isDomainsEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.Tab, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.membersPage.start.headerTitle__requests"),
                children: membershipRequests?.data && !membershipRequests.isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_NotificationCountBadge_js__WEBPACK_IMPORTED_MODULE_17__.NotificationCountBadge, {
                  notificationCount: membershipRequests.count,
                  colorScheme: "outline"
                })
              })]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.TabPanels, {
              children: [canReadMemberships && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.TabPanel, {
                sx: {
                  width: "100%"
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
                  gap: 4,
                  direction: "col",
                  sx: {
                    width: "100%"
                  },
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
                    gap: 2,
                    direction: "col",
                    sx: {
                      width: "100%"
                    },
                    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MembersActions_js__WEBPACK_IMPORTED_MODULE_18__.MembersActionsRow, {
                      actionSlot: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MembersSearch_js__WEBPACK_IMPORTED_MODULE_19__.MembersSearch, {
                        query,
                        value: search,
                        memberships,
                        onSearchChange: query => setSearch(query),
                        onQueryTrigger: query => setQuery(query)
                      })
                    }), hasRoleSetMigration && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_20__.Alert, {
                      variant: "warning",
                      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.membersPage.alerts.roleSetMigrationInProgress.title"),
                      subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.membersPage.alerts.roleSetMigrationInProgress.subtitle")
                    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_ActiveMembersList_js__WEBPACK_IMPORTED_MODULE_21__.ActiveMembersList, {
                      pageSize: 10,
                      memberships
                    })]
                  })
                })
              }), canManageMemberships && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.TabPanel, {
                sx: {
                  width: "100%"
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_OrganizationMembersTabInvitations_js__WEBPACK_IMPORTED_MODULE_22__.OrganizationMembersTabInvitations, {})
              }), canManageMemberships && isDomainsEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Tabs_js__WEBPACK_IMPORTED_MODULE_16__.TabPanel, {
                sx: {
                  width: "100%"
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_OrganizationMembersTabRequests_js__WEBPACK_IMPORTED_MODULE_23__.OrganizationMembersTabRequests, {})
              })]
            })]
          })]
        })
      }), canReadMemberships && !!memberships?.count && organization && organization.maxAllowedMemberships > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
        sx: theme => ({
          position: "absolute",
          bottom: 0,
          insetInline: 0,
          backgroundColor: theme.colors.$colorBackground,
          borderTop: `1px solid ${theme.colors.$borderAlpha100}`,
          paddingInline: theme.space.$4,
          height: theme.space.$13,
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
          sx: t => ({
            display: "inline-flex",
            alignItems: "center",
            gap: t.space.$2
          }),
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
            icon: _icons_users_js__WEBPACK_IMPORTED_MODULE_24__["default"],
            size: "md",
            colorScheme: "neutral"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
            as: "span",
            colorScheme: "inherit",
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("organizationProfile.start.membershipSeatUsageLabel", {
              count: organization.membersCount + organization.pendingInvitationsCount,
              limit: organization.maxAllowedMemberships
            })
          })]
        })
      }) : null]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabInvitations.js":
/*!****************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabInvitations.js ***!
  \****************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationMembersTabInvitations": () => (/* binding */ OrganizationMembersTabInvitations)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _DomainList_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./DomainList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/DomainList.js");
/* harmony import */ var _MembersActions_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./MembersActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersActions.js");
/* harmony import */ var _InvitedMembersList_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./InvitedMembersList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/InvitedMembersList.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/OrganizationProfile/OrganizationMembersTabInvitations.tsx
const OrganizationMembersTabInvitations = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)();
  const {
    navigateToGeneralPageRoot
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationProfileContext)();
  const isDomainsEnabled = organizationSettings?.domains?.enabled;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
    gap: 4,
    sx: {
      width: "100%"
    },
    children: [isDomainsEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_5__.Protect, {
      permission: "org:sys_domains:manage",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
        sx: t => ({
          width: "100%",
          gap: t.space.$8,
          paddingBottom: t.space.$4,
          paddingInlineStart: t.space.$1,
          paddingInlineEnd: t.space.$1,
          borderBottomWidth: t.borderWidths.$normal,
          borderBottomStyle: t.borderStyles.$solid,
          borderBottomColor: t.colors.$borderAlpha100,
          [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__.mqu.md]: {
            flexDirection: "column",
            gap: t.space.$2
          }
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
          sx: t => ({
            width: t.space.$66,
            marginTop: t.space.$2
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Root, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Title, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.membersPage.invitationsTab.autoInvitations.headerTitle"),
              textVariant: "h3"
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
          sx: {
            width: "100%"
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_DomainList_js__WEBPACK_IMPORTED_MODULE_9__.DomainList, {
            fallback: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ArrowButton, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.membersPage.invitationsTab.autoInvitations.primaryButton"),
                id: "manageVerifiedDomains",
                sx: t => ({
                  gap: t.space.$2
                }),
                onClick: navigateToGeneralPageRoot
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.membersPage.invitationsTab.autoInvitations.headerSubtitle"),
                sx: t => ({
                  paddingInlineStart: t.space.$8x5,
                  color: t.colors.$colorMutedForeground,
                  [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__.mqu.md]: {
                    paddingInlineStart: 0
                  }
                })
              })]
            }),
            verificationStatus: "verified",
            enrollmentMode: "automatic_invitation"
          })
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      direction: "col",
      gap: 2,
      sx: {
        width: "100%"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_MembersActions_js__WEBPACK_IMPORTED_MODULE_11__.MembersActionsRow, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_InvitedMembersList_js__WEBPACK_IMPORTED_MODULE_12__.InvitedMembersList, {})]
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabRequests.js":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembersTabRequests.js ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationMembersTabRequests": () => (/* binding */ OrganizationMembersTabRequests)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _DomainList_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./DomainList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/DomainList.js");
/* harmony import */ var _MembersActions_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./MembersActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MembersActions.js");
/* harmony import */ var _RequestToJoinList_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./RequestToJoinList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RequestToJoinList.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/OrganizationProfile/OrganizationMembersTabRequests.tsx
const OrganizationMembersTabRequests = () => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_0__.useEnvironment)();
  const {
    navigateToGeneralPageRoot
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_1__.useOrganizationProfileContext)();
  const isDomainsEnabled = organizationSettings?.domains?.enabled;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
    gap: 4,
    sx: {
      width: "100%"
    },
    children: [isDomainsEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_4__.Protect, {
      permission: "org:sys_domains:manage",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
        sx: t => ({
          width: "100%",
          gap: t.space.$8,
          paddingBottom: t.space.$4,
          paddingInlineStart: t.space.$1,
          paddingInlineEnd: t.space.$1,
          borderBottomWidth: t.borderWidths.$normal,
          borderBottomStyle: t.borderStyles.$solid,
          borderBottomColor: t.colors.$borderAlpha100,
          [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.md]: {
            flexDirection: "column",
            gap: t.space.$2
          }
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
          sx: t => ({
            width: t.space.$66,
            marginTop: t.space.$2
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.membersPage.requestsTab.autoSuggestions.headerTitle"),
              textVariant: "h3"
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
          sx: {
            width: "100%"
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_DomainList_js__WEBPACK_IMPORTED_MODULE_8__.DomainList, {
            fallback: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_9__.ProfileSection.ArrowButton, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.membersPage.requestsTab.autoSuggestions.primaryButton"),
                sx: t => ({
                  gap: t.space.$2
                }),
                id: "manageVerifiedDomains",
                onClick: navigateToGeneralPageRoot
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("organizationProfile.membersPage.requestsTab.autoSuggestions.headerSubtitle"),
                sx: t => ({
                  paddingInlineStart: t.space.$8x5,
                  color: t.colors.$colorMutedForeground,
                  [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.md]: {
                    paddingInlineStart: 0
                  }
                })
              })]
            }),
            verificationStatus: "verified",
            enrollmentMode: "automatic_suggestion"
          })
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      direction: "col",
      gap: 2,
      sx: {
        width: "100%"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_MembersActions_js__WEBPACK_IMPORTED_MODULE_10__.MembersActionsRow, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_RequestToJoinList_js__WEBPACK_IMPORTED_MODULE_11__.RequestToJoinList, {})]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileAvatarUploader.js":
/*!****************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileAvatarUploader.js ***!
  \****************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationProfileAvatarUploader": () => (/* binding */ OrganizationProfileAvatarUploader)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_AvatarUploader_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/AvatarUploader.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/AvatarUploader.js");
/* harmony import */ var _elements_OrganizationAvatar_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/OrganizationAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationAvatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/OrganizationProfile/OrganizationProfileAvatarUploader.tsx
const OrganizationProfileAvatarUploader = props => {
  const {
    organization,
    showLoadingSpinner,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.organizationAvatarUploaderContainer,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      variant: "subtitle",
      sx: t => ({
        textAlign: "start",
        marginBottom: t.space.$2
      }),
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.start.profileSection.uploadAction__title")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_AvatarUploader_js__WEBPACK_IMPORTED_MODULE_4__.AvatarUploader, {
      ...rest,
      rounded: false,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.profilePage.imageFormTitle"),
      avatarPreview: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_OrganizationAvatar_js__WEBPACK_IMPORTED_MODULE_5__.OrganizationAvatar, {
        size: theme => theme.sizes.$16,
        showLoadingSpinner,
        ...organization
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileNavbar.js":
/*!********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileNavbar.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationProfileNavbar": () => (/* binding */ OrganizationProfileNavbar)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var _useSecurityRouteAccess_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useSecurityRouteAccess.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityRouteAccess.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/OrganizationProfileNavbar.tsx
const OrganizationProfileNavbar = props => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    apiKeysProps,
    pages
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_2__.useOrganizationProfileContext)();
  const allowMembersRoute = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_3__.useProtect)(has => has({
    permission: "org:sys_memberships:read"
  }) || has({
    permission: "org:sys_memberships:manage"
  }));
  const allowBillingRoutes = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_3__.useProtect)(has => has({
    permission: "org:sys_billing:read"
  }) || has({
    permission: "org:sys_billing:manage"
  }));
  const allowAPIKeysRoute = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_3__.useProtect)(has => has({
    permission: "org:sys_api_keys:read"
  }) || has({
    permission: "org:sys_api_keys:manage"
  }));
  const {
    allowed: allowSecurityRoute
  } = (0,_useSecurityRouteAccess_js__WEBPACK_IMPORTED_MODULE_4__.useSecurityRouteAccess)();
  const routes = pages.routes.filter(r => r.id !== _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.MEMBERS || r.id === _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.MEMBERS && allowMembersRoute).filter(r => r.id !== _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.BILLING || r.id === _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.BILLING && allowBillingRoutes).filter(r => r.id !== _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.API_KEYS || !apiKeysProps?.hide && allowAPIKeysRoute).filter(r => r.id !== _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.SECURITY || r.id === _constants_js__WEBPACK_IMPORTED_MODULE_5__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.SECURITY && allowSecurityRoute);
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_7__.NavbarContextProvider, {
    contentRef: props.contentRef,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_7__.NavBar, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.navbar.title"),
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.navbar.description"),
      routes,
      contentRef: props.contentRef
    }), props.children]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileRoutes.js":
/*!********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileRoutes.js ***!
  \********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationProfileRoutes": () => (/* binding */ OrganizationProfileRoutes)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _useSecurityRouteAccess_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useSecurityRouteAccess.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityRouteAccess.js");
/* harmony import */ var _common_CustomPageContentContainer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/CustomPageContentContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/CustomPageContentContainer.js");
/* harmony import */ var _OrganizationGeneralPage_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./OrganizationGeneralPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationGeneralPage.js");
/* harmony import */ var _OrganizationMembers_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./OrganizationMembers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationMembers.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/OrganizationProfile/OrganizationProfileRoutes.tsx
const OrganizationBillingPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | op-billing-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_Subscriptions_badge_js-node_modules_cler-1ec17d"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_DevOnly_js-node_modules_clerk_ui_dist_no-rhc-2a3dc9"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_AccountCredits_AccountCredits_js-node_mo-59b886"), __webpack_require__.e("op-billing-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationBillingPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationBillingPage.js")).then(module => ({
  default: module.OrganizationBillingPage
})));
const OrganizationAPIKeysPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | op-api-keys-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_APIKeys_APIKeys_js"), __webpack_require__.e("op-api-keys-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationAPIKeysPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationAPIKeysPage.js")).then(module => ({
  default: module.OrganizationAPIKeysPage
})));
const OrganizationPlansPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | op-plans-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_PricingTable_PricingTable_js"), __webpack_require__.e("op-plans-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationPlansPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPlansPage.js")).then(module => ({
  default: module.OrganizationPlansPage
})));
const OrganizationStatementPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | statement-page */ "statement-page").then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationStatementPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationStatementPage.js")).then(module => ({
  default: module.OrganizationStatementPage
})));
const OrganizationPaymentAttemptPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | payment-attempt-page */ "payment-attempt-page").then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationPaymentAttemptPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationPaymentAttemptPage.js")).then(module => ({
  default: module.OrganizationPaymentAttemptPage
})));
const CreditHistoryPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | credit-history-page */ "credit-history-page").then(__webpack_require__.bind(__webpack_require__, /*! ../AccountCredits/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/AccountCredits/index.js")).then(module => ({
  default: module.CreditHistoryPage
})));
const OrganizationSecurityPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | op-security-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Drawer_js"), __webpack_require__.e("vendors-node_modules_clerk_shared_dist_telemetry_mjs-node_modules_clerk_ui_dist_no-rhc_elemen-007de1"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_ConfigureSSO_ConfigureSSOSkeleton_js-nod-8d6a74"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_ConfigureDirectorySync_ConfigureDirector-d6b7e8"), __webpack_require__.e("op-security-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./OrganizationSecurityPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationSecurityPage.js")).then(module => ({
  default: module.OrganizationSecurityPage
})));
const OrganizationProfileRoutes = _ref => {
  let {
    contentRef
  } = _ref;
  const {
    pages,
    isMembersPageRoot,
    isGeneralPageRoot,
    isBillingPageRoot,
    isAPIKeysPageRoot,
    isSecurityPageRoot,
    shouldShowBilling,
    shouldShowSecurityPage,
    apiKeysProps
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_1__.useOrganizationProfileContext)();
  const securityRouteAccess = (0,_useSecurityRouteAccess_js__WEBPACK_IMPORTED_MODULE_2__.useSecurityRouteAccess)();
  const allowSecurityRoute = securityRouteAccess.allowed || securityRouteAccess.pending;
  const {
    apiKeysSettings,
    commerceSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const customPageRoutesWithContents = pages.contents?.map((customPage, index) => {
    const shouldFirstCustomItemBeOnRoot = !isGeneralPageRoot && !isMembersPageRoot && index === 0;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
      index: shouldFirstCustomItemBeOnRoot,
      path: shouldFirstCustomItemBeOnRoot ? void 0 : customPage.url,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_CustomPageContentContainer_js__WEBPACK_IMPORTED_MODULE_6__.CustomPageContentContainer, {
        mount: customPage.mount,
        unmount: customPage.unmount
      })
    }, `custom-page-${customPage.url}`);
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
    children: [customPageRoutesWithContents, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isGeneralPageRoot ? void 0 : "organization-general",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationGeneralPage_js__WEBPACK_IMPORTED_MODULE_8__.OrganizationGeneralPage, {})
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isMembersPageRoot ? void 0 : "organization-members",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_9__.Protect, {
              condition: has => has({
                permission: "org:sys_memberships:read"
              }) || has({
                permission: "org:sys_memberships:manage"
              }),
              redirectTo: isGeneralPageRoot ? "../" : "./organization-general",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_OrganizationMembers_js__WEBPACK_IMPORTED_MODULE_10__.OrganizationMembers, {})
            })
          })
        })
      }), commerceSettings.billing.organization.enabled && shouldShowBilling ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_9__.Protect, {
        condition: has => has({
          permission: "org:sys_billing:read"
        }) || has({
          permission: "org:sys_billing:manage"
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
          path: isBillingPageRoot ? void 0 : "organization-billing",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              index: true,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationBillingPage, {})
              })
            }), commerceSettings.billing.organization.hasPaidPlans ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              path: "plans",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationPlansPage, {})
              })
            }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              path: "statement/:statementId",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationStatementPage, {})
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              path: "payment-attempt/:paymentAttemptId",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationPaymentAttemptPage, {})
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              path: "credit-history",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CreditHistoryPage, {})
              })
            })]
          })
        })
      }) : null, apiKeysSettings.orgs_api_keys_enabled && !apiKeysProps?.hide && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_Gate_js__WEBPACK_IMPORTED_MODULE_9__.Protect, {
        condition: has => has({
          permission: "org:sys_api_keys:read"
        }) || has({
          permission: "org:sys_api_keys:manage"
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
          path: isAPIKeysPageRoot ? void 0 : "organization-api-keys",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
              index: true,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
                fallback: "",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationAPIKeysPage, {})
              })
            })
          })
        })
      }), shouldShowSecurityPage && allowSecurityRoute ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isSecurityPageRoot ? void 0 : "organization-security",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(OrganizationSecurityPage, {
                contentRef
              })
            })
          })
        })
      }) : null]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ProfileForm.js":
/*!******************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/ProfileForm.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProfileForm": () => (/* binding */ ProfileForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _OrganizationProfileAvatarUploader_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./OrganizationProfileAvatarUploader.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileAvatarUploader.js");
/* harmony import */ var _utils_image_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/image.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/image.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/OrganizationProfile/ProfileForm.tsx
const ProfileForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.profilePage.title");
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)();
  const nameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("name", organization?.name || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldLabel__organizationName"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldInputPlaceholder__organizationName")
  });
  const slugField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("slug", organization?.slug || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldLabel__organizationSlug"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldInputPlaceholder__organizationSlug")
  });
  if (!organization) return null;
  const canSubmit = (organization.name !== nameField.value || organization.slug !== slugField.value) && slugField.feedbackType !== "error";
  const organizationSlugEnabled = !organizationSettings.slug.disabled;
  const onSubmit = async e => {
    e.preventDefault();
    const updateOrgParams = {
      name: nameField.value
    };
    if (organizationSlugEnabled) updateOrgParams.slug = slugField.value;
    return (canSubmit ? organization.update(updateOrgParams) : Promise.resolve()).then(onSuccess).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [nameField, slugField], card.setError);
    });
  };
  const uploadAvatar = file => {
    return organization.setLogo({
      file
    }).then(() => {
      card.setIdle();
      onSuccess?.();
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError));
  };
  const onAvatarRemove = () => {
    organization.setLogo({
      file: null
    }).then(() => {
      card.setIdle();
      onSuccess?.();
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError));
  };
  const onChangeSlug = event => {
    updateSlugField(event.target.value);
  };
  const updateSlugField = val => {
    slugField.setValue(val);
    slugField.clearFeedback();
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
    headerTitle: title,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.Root, {
      onSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_OrganizationProfileAvatarUploader_js__WEBPACK_IMPORTED_MODULE_10__.OrganizationProfileAvatarUploader, {
        organization,
        onAvatarChange: uploadAvatar,
        onAvatarRemove: (0,_utils_image_js__WEBPACK_IMPORTED_MODULE_11__.isDefaultImage)(organization.imageUrl) ? null : onAvatarRemove
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
        elementId: nameField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.PlainInput, {
          ...nameField.props,
          autoFocus: true,
          isRequired: true,
          ignorePasswordManager: true
        })
      }), organizationSlugEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
        elementId: slugField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.PlainInput, {
          ...slugField.props,
          onChange: onChangeSlug,
          ignorePasswordManager: true
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__.FormButtons, {
        isDisabled: !canSubmit,
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainForm.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainForm.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RemoveDomainForm": () => (/* binding */ RemoveDomainForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../common/RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/RemoveResourceForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/RemoveDomainForm.tsx
const RemoveDomainForm = props => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    domainId: id,
    onSuccess,
    onReset
  } = props;
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef();
  const {
    data: domain,
    isLoading: domainIsLoading
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__.useFetch)(organization?.getDomain, {
    domainId: id
  }, {
    onSuccess(domain) {
      ref.current = {
        ...domain
      };
    }
  });
  const {
    domains
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    domains: {
      infinite: true
    }
  });
  if (!organization || !organizationSettings) return null;
  if (domainIsLoading || !domain) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
    direction: "row",
    align: "center",
    justify: "center",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Spinner, {
      size: "lg",
      colorScheme: "primary",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.spinner
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_7__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.removeDomainPage.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.removeDomainPage.messageLine1", {
      domain: ref.current?.name || ""
    }),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("organizationProfile.removeDomainPage.messageLine2"),
    deleteResource: () => domain?.delete().then(async () => {
      await domains?.revalidate?.();
      onSuccess();
    }),
    onSuccess,
    onReset
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainScreen.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainScreen.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RemoveDomainScreen": () => (/* binding */ RemoveDomainScreen)
/* harmony export */ });
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _RemoveDomainForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./RemoveDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RemoveDomainForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/RemoveDomainScreen.tsx
const RemoveDomainScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_RemoveDomainForm_js__WEBPACK_IMPORTED_MODULE_2__.RemoveDomainForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RequestToJoinList.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/RequestToJoinList.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RequestToJoinList": () => (/* binding */ RequestToJoinList)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _MemberListTable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./MemberListTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MemberListTable.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/RequestToJoinList.tsx
const membershipRequestsParams = {
  membershipRequests: {
    pageSize: 10,
    keepPreviousData: true
  }
};
const RequestToJoinList = () => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    organization,
    membershipRequests
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)(membershipRequestsParams);
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_3__.DataTable, {
    page: membershipRequests?.page || 1,
    onPageChange: membershipRequests?.fetchPage ?? (() => null),
    itemCount: membershipRequests?.count || 0,
    pageCount: membershipRequests?.pageCount || 0,
    itemsPerPage: membershipRequestsParams.membershipRequests.pageSize,
    isLoading: membershipRequests?.isLoading,
    emptyStateLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.requestsTab.table__emptyRow"),
    headers: [{
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__user")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.requestsTab.tableHeader__requested")
    }, {
      key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.activeMembersTab.tableHeader__actions"),
      align: "right"
    }],
    rows: (membershipRequests?.data || []).map(request => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(RequestRow, {
      request,
      onError: card.setError
    }, request.id))
  });
};
const RequestRow = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  const {
    request,
    onError
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    membership,
    membershipRequests
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useOrganization)(membershipRequestsParams);
  const onAccept = () => {
    if (!membership || !membershipRequests) return;
    return card.runAsync(async () => {
      await request.accept();
      await membershipRequests.revalidate();
    }, "accept").catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], onError));
  };
  const onReject = () => {
    if (!membership || !membershipRequests) return;
    return card.runAsync(async () => {
      await request.reject();
      await membershipRequests.revalidate();
    }, "reject").catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], onError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_3__.RowContainer, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_7__.UserPreview, {
        sx: {
          maxWidth: "30ch"
        },
        showAvatar: false,
        user: {
          primaryEmailAddress: {
            emailAddress: request.publicUserData.identifier
          }
        },
        subtitleProps: {
          variant: "caption"
        }
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Box, {
        as: "span",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.formattedDate,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.formattedDate.setId("tableCell"),
        children: request.createdAt.toLocaleDateString()
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Td, {
      sx: {
        textAlign: "end"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AcceptRejectRequestButtons, {
        onAccept,
        onReject
      })
    })]
  });
});
const AcceptRejectRequestButtons = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
    gap: 2,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
      textVariant: "buttonSmall",
      variant: "ghost",
      isLoading: card.isLoading && card.loadingMetadata === "reject",
      isDisabled: card.isLoading && card.loadingMetadata !== "reject",
      onClick: props.onReject,
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.requestsTab.menuAction__reject")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Button, {
      textVariant: "buttonSmall",
      isLoading: card.isLoading && card.loadingMetadata === "accept",
      isDisabled: card.isLoading && card.loadingMetadata !== "accept",
      onClick: props.onAccept,
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.membersPage.requestsTab.menuAction__approve")
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainForm.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainForm.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VerifiedDomainForm": () => (/* binding */ VerifiedDomainForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../icons/information-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/information-circle.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _common_CalloutWithAction_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/CalloutWithAction.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/CalloutWithAction.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/OrganizationProfile/VerifiedDomainForm.tsx
const useCalloutLabel = (domain, _ref) => {
  let {
    infoLabel: infoLabelKey
  } = _ref;
  const totalInvitations = domain?.totalPendingInvitations || 0;
  if ((domain?.totalPendingSuggestions || 0) + totalInvitations === 0) return [];
  return [infoLabelKey, (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)(`organizationProfile.verifiedDomainPage.enrollmentTab.calloutInvitationCountLabel`, {
    count: totalInvitations
  }), (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)(`organizationProfile.verifiedDomainPage.enrollmentTab.calloutSuggestionCountLabel`, {
    count: totalInvitations
  })];
};
const buildEnrollmentOptions = settings => {
  const _options = [];
  if (settings.domains.enrollmentModes.includes("manual_invitation")) _options.push({
    value: "manual_invitation",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.manualInvitationOption__label"),
    description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.manualInvitationOption__description")
  });
  if (settings.domains.enrollmentModes.includes("automatic_invitation")) _options.push({
    value: "automatic_invitation",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.automaticInvitationOption__label"),
    description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.automaticInvitationOption__description")
  });
  if (settings.domains.enrollmentModes.includes("automatic_suggestion")) _options.push({
    value: "automatic_suggestion",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.automaticSuggestionOption__label"),
    description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.automaticSuggestionOption__description")
  });
  return _options;
};
const useEnrollmentOptions = () => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  return buildEnrollmentOptions(organizationSettings);
};
const VerifiedDomainForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.withCardStateProvider)(props => {
  const {
    domainId: id,
    mode = "edit",
    onSuccess,
    onReset
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    membership,
    organization,
    domains
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)({
    domains: {
      infinite: true
    }
  });
  const allowsEdit = mode === "edit";
  const enrollmentMode = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("enrollmentMode", "", {
    type: "radio",
    radioOptions: useEnrollmentOptions(),
    isRequired: true
  });
  const deletePending = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("deleteExistingInvitationsSuggestions", "", {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("formFieldLabel__organizationDomainDeletePending"),
    type: "checkbox"
  });
  const {
    data: domain,
    isLoading: domainIsLoading
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_6__.useFetch)(organization?.getDomain, {
    domainId: id
  });
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (domain) enrollmentMode.setValue(domain.enrollmentMode);
  }, [domain?.id]);
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.title", {
    domain: domain?.name || ""
  });
  const subtitle = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.subtitle", {
    domain: domain?.name || ""
  });
  const calloutLabel = useCalloutLabel(domain, {
    infoLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)(`organizationProfile.verifiedDomainPage.enrollmentTab.calloutInfoLabel`)
  });
  const updateEnrollmentMode = async () => {
    if (!domain || !organization || !membership || !domains) return;
    try {
      await domain.updateEnrollmentMode({
        enrollmentMode: enrollmentMode.value,
        deletePending: deletePending.checked
      });
      await domains.revalidate();
      onSuccess();
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(e, [enrollmentMode], card.setError);
    }
  };
  if (!organization || !organizationSettings) return null;
  if (domainIsLoading || !domain) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Flex, {
    direction: "row",
    align: "center",
    justify: "center",
    sx: {
      height: "100%"
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Spinner, {
      size: "lg",
      colorScheme: "primary",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.spinner
    })
  });
  if (!(domain.verification && domain.verification.status === "verified")) onReset();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_11__.FormContainer, {
    headerTitle: title,
    headerSubtitle: allowsEdit ? void 0 : subtitle,
    gap: 4,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Col, {
      gap: 6,
      children: [calloutLabel.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_common_CalloutWithAction_js__WEBPACK_IMPORTED_MODULE_12__.CalloutWithAction, {
        icon: _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_13__["default"],
        children: calloutLabel.map((label, index) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Text, {
          as: "span",
          sx: {
            display: "block"
          },
          localizationKey: label
        }, index))
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Root, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.verifiedDomainPage.enrollmentTab.subtitle"),
          variant: "subtitle"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.Root, {
        onSubmit: updateEnrollmentMode,
        gap: 6,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.ControlRow, {
          elementId: enrollmentMode.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.RadioGroup, {
            ...enrollmentMode.props
          })
        }), allowsEdit && enrollmentMode.value === "manual_invitation" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.ControlRow, {
          elementId: deletePending.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.Checkbox, {
            ...deletePending.props
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_16__.FormButtons, {
          isDisabled: domainIsLoading || !domain,
          onReset
        })]
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainScreen.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainScreen.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VerifiedDomainScreen": () => (/* binding */ VerifiedDomainScreen)
/* harmony export */ });
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _VerifiedDomainForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VerifiedDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/VerifiedDomainScreen.tsx
const VerifiedDomainScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_VerifiedDomainForm_js__WEBPACK_IMPORTED_MODULE_2__.VerifiedDomainForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainForm.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainForm.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VerifyDomainForm": () => (/* binding */ VerifyDomainForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/CodeControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CodeControl.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _VerifiedDomainForm_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./VerifiedDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifiedDomainForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/OrganizationProfile/VerifyDomainForm.tsx
const VerifyDomainForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    domainId: id,
    onSuccess,
    onReset,
    skipToVerified
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    data: domain,
    isLoading: domainIsLoading
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_4__.useFetch)(!skipToVerified ? organization?.getDomain : void 0, {
    domainId: id
  });
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.title");
  const subtitle = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.subtitle", {
    domainName: domain?.name ?? ""
  });
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__.useWizard)({
    defaultStep: skipToVerified ? 2 : 0,
    onNextStep: () => card.setError(void 0)
  });
  const emailField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__.useFormControl)("affiliationEmailAddress", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__organizationDomainEmailAddress"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldInputPlaceholder__organizationDomainEmailAddress"),
    infoText: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__organizationDomainEmailAddressDescription"),
    isRequired: true
  });
  const affiliationEmailAddressRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const subtitleVerificationCodeScreen = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.subtitleVerificationCodeScreen", {
    emailAddress: affiliationEmailAddressRef.current || ""
  });
  const action = (code, resolve, reject) => {
    domain?.attemptAffiliationVerification?.({
      code
    }).then(async res => {
      await resolve();
      if (res.verification?.status === "verified") wizard.nextStep();else onSuccess?.();
    }).catch(err => reject(err));
  };
  const otp = (0,_elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_8__.useFieldOTP)({
    onCodeEntryFinished: (code, resolve, reject) => {
      action(code, resolve, reject);
    },
    onResendCodeClicked: () => {
      domain?.prepareAffiliationVerification({
        affiliationEmailAddress: emailField.value
      }).catch(err => {
        (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [emailField], card.setError);
      });
    }
  });
  if (!organization || !organizationSettings) return null;
  const canSubmit = organization.name !== emailField.value;
  const emailDomainSuffix = `@${domain?.name}`;
  const onSubmitPrepare = e => {
    e.preventDefault();
    if (!domain) return;
    affiliationEmailAddressRef.current = `${emailField.value}${emailDomainSuffix}`;
    return domain.prepareAffiliationVerification({
      affiliationEmailAddress: affiliationEmailAddressRef.current
    }).then(wizard.nextStep).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [emailField], card.setError);
    });
  };
  if ((domainIsLoading || !domain) && !skipToVerified) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
    direction: "row",
    align: "center",
    justify: "center",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Spinner, {
      size: "lg",
      colorScheme: "primary",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.spinner
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_6__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
      headerTitle: title,
      headerSubtitle: subtitle,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.Root, {
        onSubmit: onSubmitPrepare,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.ControlRow, {
          elementId: emailField.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.InputGroup, {
            ...emailField.props,
            autoFocus: true,
            groupSuffix: emailDomainSuffix,
            ignorePasswordManager: true
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_15__.FormButtons, {
          isDisabled: !canSubmit,
          onReset
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
      headerTitle: title,
      headerSubtitle: subtitleVerificationCodeScreen,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.OTPInput, {
        ...otp,
        label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.formTitle"),
        description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.formSubtitle"),
        resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("organizationProfile.verifyDomainPage.resendButton")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_15__.FormButtonContainer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Button, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.formButtonReset,
          block: false,
          variant: "ghost",
          textVariant: "buttonSmall",
          type: "reset",
          isDisabled: otp.isLoading || otp.otpControl.otpInputProps.feedbackType === "success",
          onClick: () => {
            otp.otpControl.otpInputProps.clearFeedback();
            otp.otpControl.reset();
            wizard.prevStep();
          },
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.formButtonReset")
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_VerifiedDomainForm_js__WEBPACK_IMPORTED_MODULE_16__.VerifiedDomainForm, {
      domainId: id,
      mode: "select",
      onSuccess,
      onReset
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainScreen.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainScreen.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VerifyDomainScreen": () => (/* binding */ VerifyDomainScreen)
/* harmony export */ });
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _VerifyDomainForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./VerifyDomainForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/VerifyDomainForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/OrganizationProfile/VerifyDomainScreen.tsx
const VerifyDomainScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_VerifyDomainForm_js__WEBPACK_IMPORTED_MODULE_2__.VerifyDomainForm, {
    onSuccess: close,
    onReset: close,
    skipToVerified: false,
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/index.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/index.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationProfile": () => (/* binding */ OrganizationProfile),
/* harmony export */   "OrganizationProfileModal": () => (/* binding */ OrganizationProfileModal)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var _OrganizationProfileNavbar_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./OrganizationProfileNavbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileNavbar.js");
/* harmony import */ var _OrganizationProfileRoutes_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./OrganizationProfileRoutes.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationProfileRoutes.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationProfile/index.tsx
const OrganizationProfileInternal = () => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Root, {
    flow: "organizationProfile",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_4__.Switch, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_6__.SubscriberTypeContext.Provider, {
            value: "organization",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AuthenticatedRoutes, {})
          })
        })
      })
    })
  });
};
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_7__.withCoreUserGuard)(() => {
  const contentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_8__.ProfileCard.Root, {
    sx: t => ({
      display: "grid",
      gridTemplateColumns: "1fr 3fr",
      height: t.sizes.$176,
      overflow: "hidden"
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_OrganizationProfileNavbar_js__WEBPACK_IMPORTED_MODULE_9__.OrganizationProfileNavbar, {
      contentRef,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_10__.NavbarMenuButtonRow, {
        navbarTitleLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("organizationProfile.navbar.title")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_8__.ProfileCard.Content, {
        contentRef,
        scrollBoxId: _constants_js__WEBPACK_IMPORTED_MODULE_12__.ORGANIZATION_PROFILE_CARD_SCROLLBOX_ID,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_OrganizationProfileRoutes_js__WEBPACK_IMPORTED_MODULE_13__.OrganizationProfileRoutes, {
          contentRef
        })
      })]
    })
  });
});
const OrganizationProfile = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_14__.withCardStateProvider)(OrganizationProfileInternal);
const InternalOrganizationProfile = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_14__.withCardStateProvider)(OrganizationProfileInternal);
const OrganizationProfileModal = props => {
  const organizationProfileProps = {
    ...props,
    routing: "virtual",
    componentName: "OrganizationProfile",
    mode: "modal"
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
    path: "organizationProfile",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_15__.OrganizationProfileContext.Provider, {
      value: organizationProfileProps,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(InternalOrganizationProfile, {
          ...organizationProfileProps
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityCapabilities.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityCapabilities.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSecurityCapabilities": () => (/* binding */ useSecurityCapabilities)
/* harmony export */ });
/* harmony import */ var _common_Gate_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/Gate.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Gate.js");
/* harmony import */ var _contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/components/OrganizationProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js");



//#region src/components/OrganizationProfile/useSecurityCapabilities.ts
const useSecurityCapabilities = () => {
  const {
    shouldShowSelfServeSSO,
    shouldShowSelfServeDirectorySync
  } = (0,_contexts_components_OrganizationProfile_js__WEBPACK_IMPORTED_MODULE_0__.useOrganizationProfileContext)();
  const canManageConnections = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_1__.useProtect)({
    permission: "org:sys_entconns:manage"
  });
  const canManageSSOBypass = (0,_common_Gate_js__WEBPACK_IMPORTED_MODULE_1__.useProtect)({
    permission: "org:sys_entconns_sso_bypass:manage"
  });
  return {
    canConfigureSso: shouldShowSelfServeSSO && canManageConnections,
    canConfigureDirectorySync: shouldShowSelfServeDirectorySync && canManageConnections,
    canManageSSOBypass
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityRouteAccess.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityRouteAccess.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSecurityRouteAccess": () => (/* binding */ useSecurityRouteAccess)
/* harmony export */ });
/* harmony import */ var _useSecurityCapabilities_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useSecurityCapabilities.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityCapabilities.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");



//#region src/components/OrganizationProfile/useSecurityRouteAccess.ts
const useSecurityRouteAccess = () => {
  const {
    canConfigureSso,
    canConfigureDirectorySync,
    canManageSSOBypass
  } = (0,_useSecurityCapabilities_js__WEBPACK_IMPORTED_MODULE_1__.useSecurityCapabilities)();
  const needsConnections = canManageSSOBypass && !canConfigureSso && !canConfigureDirectorySync;
  const {
    data: enterpriseConnections,
    isLoading
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.__internal_useOrganizationEnterpriseConnections)({
    enabled: needsConnections,
    keepPreviousData: false
  });
  return {
    allowed: canConfigureSso || canConfigureDirectorySync || canManageSSOBypass && (enterpriseConnections?.length ?? 0) > 0,
    pending: needsConnections && isLoading
  };
};

//#endregion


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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OrganizationProfile.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationProfileContext": () => (/* binding */ OrganizationProfileContext),
/* harmony export */   "useOrganizationProfileContext": () => (/* binding */ useOrganizationProfileContext)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _utils_createCustomPages_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/createCustomPages.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/createCustomPages.js");
/* harmony import */ var _Plans_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Plans.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Plans.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");








//#region src/contexts/components/OrganizationProfile.ts
const OrganizationProfileContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useOrganizationProfileContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(OrganizationProfileContext);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  const environment = (0,_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const organization = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationBase)();
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  if (!context || context.componentName !== "OrganizationProfile") throw new Error("Clerk: useOrganizationProfileContext called outside OrganizationProfile.");
  const {
    componentName,
    customPages,
    ...ctx
  } = context;
  const subscription = (0,_Plans_js__WEBPACK_IMPORTED_MODULE_4__.useSubscription)();
  const statements = (0,_Plans_js__WEBPACK_IMPORTED_MODULE_4__.useStatements)();
  const hasNonFreeSubscription = subscription.data?.subscriptionItems.some(item => item.plan.hasBaseFee);
  const shouldShowBilling = environment.commerceSettings.billing.organization.hasPaidPlans || hasNonFreeSubscription || Boolean(statements.data.length > 0);
  const shouldShowSelfServeSSO = environment.userSettings.enterpriseSSO.self_serve_sso && !!organization?.selfServeSSOEnabled;
  const shouldShowSelfServeDirectorySync = environment.userSettings.enterpriseSSO.self_serve_sso && environment.userSettings.enterpriseSSO.self_serve_directory_sync && !!organization?.selfServeDirectorySyncEnabled;
  const canManageSSOBypass = Boolean(session?.checkAuthorization({
    permission: "org:sys_entconns_sso_bypass:manage"
  }));
  const shouldShowSecurityPage = shouldShowSelfServeSSO || shouldShowSelfServeDirectorySync || canManageSSOBypass;
  const pages = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => (0,_utils_createCustomPages_js__WEBPACK_IMPORTED_MODULE_5__.createOrganizationProfileCustomPages)(customPages || [], clerk, shouldShowBilling, environment, shouldShowSecurityPage), [customPages, shouldShowBilling, shouldShowSecurityPage]);
  const navigateAfterLeaveOrganization = () => navigate(ctx.afterLeaveOrganizationUrl || environment.displayConfig.afterLeaveOrganizationUrl);
  const isMembersPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_6__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.MEMBERS;
  const isGeneralPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_6__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.GENERAL;
  const isBillingPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_6__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.BILLING;
  const isAPIKeysPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_6__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.API_KEYS;
  const isSecurityPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_6__.ORGANIZATION_PROFILE_NAVBAR_ROUTE_ID.SECURITY;
  const navigateToGeneralPageRoot = () => navigate(isGeneralPageRoot ? "../" : isMembersPageRoot ? "./organization-general" : "../organization-general");
  return {
    ...ctx,
    pages,
    navigateAfterLeaveOrganization,
    componentName,
    navigateToGeneralPageRoot,
    isMembersPageRoot,
    isGeneralPageRoot,
    isBillingPageRoot,
    isAPIKeysPageRoot,
    isSecurityPageRoot,
    shouldShowBilling,
    shouldShowSelfServeSSO,
    shouldShowSelfServeDirectorySync,
    shouldShowSecurityPage
  };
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationPreview.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationPreview": () => (/* binding */ OrganizationPreview)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _OrganizationAvatar_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./OrganizationAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/OrganizationAvatar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/OrganizationPreview.tsx
const OrganizationPreview = props => {
  const {
    organization,
    size = "md",
    icon,
    rounded = false,
    badge,
    sx,
    user,
    avatarSx,
    mainIdentifierSx,
    mainIdentifierVariant,
    elementId,
    ...rest
  } = props;
  const {
    localizeCustomRole
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizeCustomRoles)();
  const membership = user?.organizationMemberships.find(membership => membership.organization.id === organization.id);
  const unlocalizedRoleLabel = membership?.roleName;
  const roleLabel = localizeCustomRole(membership?.role) || unlocalizedRoleLabel;
  const mainTextSize = mainIdentifierVariant || {
    xs: "subtitle",
    sm: "caption",
    md: "subtitle",
    lg: "h1"
  }[size];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreview,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreview.setId(elementId),
    gap: 4,
    align: "center",
    as: "span",
    sx: [{
      minWidth: "0"
    }, sx],
    ...rest,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewAvatarContainer,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewAvatarContainer.setId(elementId),
      justify: "center",
      as: "span",
      sx: {
        position: "relative"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_OrganizationAvatar_js__WEBPACK_IMPORTED_MODULE_5__.OrganizationAvatar, {
        boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewAvatarBox,
        imageElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewAvatarImage,
        ...organization,
        size: t => ({
          xs: t.sizes.$5,
          sm: t.sizes.$8,
          md: t.sizes.$9,
          lg: t.sizes.$12
        })[size],
        sx: avatarSx,
        rounded
      }), icon && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
        sx: {
          position: "absolute",
          insetInlineStart: 0,
          bottom: 0
        },
        children: icon
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewTextContainer,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewTextContainer.setId(elementId),
      direction: "col",
      justify: "center",
      as: "span",
      sx: {
        minWidth: "0px",
        textAlign: "start"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewMainIdentifier,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewMainIdentifier.setId(elementId),
        variant: mainTextSize,
        as: "span",
        truncate: true,
        sx: mainIdentifierSx,
        title: organization.name,
        children: [organization.name, " ", badge]
      }), roleLabel && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewSecondaryIdentifier,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationPreviewSecondaryIdentifier.setId(elementId),
        as: "span",
        localizationKey: roleLabel,
        truncate: true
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Tooltip": () => (/* binding */ Tooltip)
/* harmony export */ });
/* harmony import */ var _hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../hooks/usePrefersReducedMotion.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs");










//#region src/elements/Tooltip.tsx
function useTooltip() {
  let {
    initialOpen = false,
    placement = "top",
    open: controlledOpen,
    onOpenChange: setControlledOpen
  } = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const [uncontrolledOpen, setUncontrolledOpen] = react__WEBPACK_IMPORTED_MODULE_0__.useState(initialOpen);
  const open = controlledOpen ?? uncontrolledOpen;
  const setOpen = setControlledOpen ?? setUncontrolledOpen;
  const prefersReducedMotion = (0,_hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_2__.usePrefersReducedMotion)();
  const {
    animations: layoutAnimations
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_3__.useAppearance)().parsedOptions;
  const isMotionSafe = !prefersReducedMotion && layoutAnimations === true;
  const nodeId = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useFloatingNodeId)();
  const data = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useFloating)({
    nodeId,
    placement,
    open,
    onOpenChange: setOpen,
    whileElementsMounted: _floating_ui_react__WEBPACK_IMPORTED_MODULE_5__.autoUpdate,
    middleware: [(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_6__.offset)(6), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_6__.flip)({
      crossAxis: placement.includes("-"),
      fallbackAxisSideDirection: "start",
      padding: 6
    }), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_6__.shift)({
      padding: 6
    })]
  });
  const context = data.context;
  const hover = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useHover)(context, {
    move: false,
    enabled: controlledOpen == null
  });
  const focus = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useFocus)(context, {
    enabled: controlledOpen == null
  });
  const dismiss = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useDismiss)(context);
  const role = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useRole)(context, {
    role: "tooltip"
  });
  const {
    isMounted,
    styles: transitionStyles
  } = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useTransitionStyles)(context, {
    duration: isMotionSafe ? 200 : 0,
    initial: _ref => {
      let {
        side
      } = _ref;
      return {
        opacity: 0,
        transform: side === "top" ? "translateY(4px)" : "translateY(-4px)"
      };
    },
    open: {
      opacity: 1,
      transform: "translate(0)"
    },
    close: _ref2 => {
      let {
        side
      } = _ref2;
      return {
        opacity: 0,
        transform: side === "top" ? "translateY(4px)" : "translateY(-4px)"
      };
    }
  });
  const interactions = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useInteractions)([hover, focus, dismiss, role]);
  return react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    open,
    setOpen,
    isMounted,
    nodeId,
    ...interactions,
    ...data,
    transitionStyles
  }), [open, setOpen, interactions, data, isMounted, transitionStyles, nodeId]);
}
const TooltipContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
const useTooltipContext = () => {
  const context = react__WEBPACK_IMPORTED_MODULE_0__.useContext(TooltipContext);
  if (context == null) throw new Error("Tooltip components must be wrapped in <Tooltip />");
  return context;
};
const Root = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.withFloatingTree)(_ref3 => {
  let {
    children,
    ...options
  } = _ref3;
  const tooltip = useTooltip(options);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(TooltipContext.Provider, {
    value: tooltip,
    children
  });
});
const Trigger = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef(function TooltipTrigger(_ref4, propRef) {
  let {
    children,
    sx,
    ...props
  } = _ref4;
  const context = useTooltipContext();
  const childrenRef = children.ref;
  const ref = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useMergeRefs)([context.refs.setReference, propRef, childrenRef]);
  if (!react__WEBPACK_IMPORTED_MODULE_0__.isValidElement(children)) return null;
  if (children.props.isDisabled || children.props.disabled) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Span, {
    ref,
    ...context.getReferenceProps({
      ...props
    }),
    "data-state": context.open ? "open" : "closed",
    sx: [{
      width: "fit-content",
      display: "inline-block",
      cursor: "not-allowed",
      outline: "none"
    }, sx],
    tabIndex: 0,
    children
  });
  return react__WEBPACK_IMPORTED_MODULE_0__.cloneElement(children, context.getReferenceProps({
    ref,
    ...props,
    ...children.props,
    "data-state": context.open ? "open" : "closed"
  }));
});
const Content = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef(function TooltipContent(_ref5, propRef) {
  let {
    style,
    text,
    sx,
    textSx,
    ...props
  } = _ref5;
  const context = useTooltipContext();
  const ref = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.useMergeRefs)([context.refs.setFloating, propRef]);
  const effectiveRoot = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.usePortalRoot)()?.() ?? void 0;
  if (!context.isMounted) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.FloatingNode, {
    id: context.nodeId,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_4__.FloatingPortal, {
      root: effectiveRoot,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Box, {
        ref,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.tooltip,
        style: {
          ...context.floatingStyles,
          ...style
        },
        ...context.getFloatingProps(props),
        sx: t => ({
          zIndex: t.zIndices.$tooltip
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Box, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.tooltipContent,
          style: context.transitionStyles,
          sx: [t => ({
            paddingBlock: t.space.$1,
            paddingInline: t.space.$1x5,
            borderRadius: t.radii.$md,
            backgroundColor: t.colors.$black,
            color: t.colors.$white,
            maxWidth: t.sizes.$60
          }), sx],
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Text, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.tooltipText,
            localizationKey: text,
            variant: "body",
            colorScheme: "inherit",
            sx: textSx
          })
        })
      })
    })
  });
});
const Tooltip = {
  Root,
  Trigger,
  Content
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useInView.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useInView": () => (/* binding */ useInView)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/useInView.ts
/**
* A custom React hook that provides the ability to track whether an element is in view
* based on the IntersectionObserver API.
*
* @param {IntersectionOptions} params - IntersectionObserver configuration options.
* @returns {{
*   inView: boolean,
*   ref: (element: HTMLElement | null) => void
* }} An object containing the current inView status and a ref function to attach to the target element.
*/
const useInView = params => {
  const [inView, setInView] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const observerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const thresholds = Array.isArray(params.threshold) ? params.threshold : [params.threshold || 0];
  const internalOnChange = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  internalOnChange.current = params.onChange;
  return {
    inView,
    ref: (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(element => {
      if (!element) {
        if (observerRef.current) observerRef.current.disconnect();
        return;
      }
      observerRef.current = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const _inView = entry.isIntersecting && thresholds.some(threshold => entry.intersectionRatio >= threshold);
          setInView(_inView);
          if (internalOnChange.current) internalOnChange.current(_inView, entry);
        });
      }, {
        root: params.root,
        rootMargin: params.rootMargin,
        threshold: thresholds
      });
      observerRef.current.observe(element);
    }, [])
  };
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


/***/ })

}]);
//# sourceMappingURL=organizationprofile.chunk.js.map