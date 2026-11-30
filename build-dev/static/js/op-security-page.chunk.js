"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["op-security-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/SecurityDirectorySyncSection.js":
/*!**************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/SecurityDirectorySyncSection.js ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecurityDirectorySyncSection": () => (/* binding */ SecurityDirectorySyncSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _ConfigureSSO_ResetConnectionDialog_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../ConfigureSSO/ResetConnectionDialog.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/ResetConnectionDialog.js");
/* harmony import */ var _ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../ConfigureSSO/domain/organizationEnterpriseConnection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/organizationEnterpriseConnection.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/ConfigureDirectorySync/SecurityDirectorySyncSection.tsx
const STATUS_BADGES = {
  active: {
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.badge__active")
  },
  inactive: {
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.badge__inactive")
  }
};
/**
* The Directory Sync entry point on the organization Security page, rendered
* beneath the SSO section.
*/
const SecurityDirectorySyncSection = _ref => {
  let {
    organizationName,
    contentRef,
    onConfigure
  } = _ref;
  const {
    data: connections,
    isLoading: isLoadingConnections,
    error: connectionsError
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationEnterpriseConnections)();
  const connection = (0,_ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_3__.sortEnterpriseConnections)(connections ?? [])[0];
  const hasSsoConnection = Boolean(connection);
  const {
    data: directory,
    isLoading: isLoadingDirectory,
    error: directoryError,
    updateDirectorySync,
    deleteDirectorySync
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationDirectorySync)({
    enterpriseConnectionId: connection?.id ?? null
  });
  const isLoading = isLoadingConnections || Boolean(connection) && isLoadingDirectory;
  const error = connectionsError ?? directoryError;
  const status = directory ? directory.enabled ? "active" : "inactive" : "unconfigured";
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.title"),
    id: "directorySync",
    centered: false,
    children: isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
      align: "center",
      justify: "center",
      sx: t => ({
        paddingBlock: t.space.$5
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Spinner, {
        size: "xs",
        colorScheme: "neutral",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.spinner
      })
    }) : error ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_8__.Alert, {
      variant: "danger",
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.error__load"),
      subtitle: (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.getAPIErrorMessage)(error)
    }) : status === "unconfigured" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
      align: "start",
      gap: 2,
      children: [!hasSsoConnection && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Badge, {
        colorScheme: "primary",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.badge__ssoRequired")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
        sx: {
          width: "100%"
        },
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.ArrowButton, {
          id: "directorySync",
          isDisabled: !hasSsoConnection,
          onClick: onConfigure,
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.primaryButton__configure")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Description, {
          sx: t => ({
            paddingInlineStart: `calc(${t.space.$2x5} + ${t.sizes.$4} + ${t.space.$2})`
          })
        })]
      })]
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.CardStateProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ConfiguredContent, {
        isActive: status === "active",
        updateEnabled: enabled => updateDirectorySync({
          enabled
        }),
        onDelete: deleteDirectorySync,
        organizationName,
        contentRef,
        onConfigure
      })
    })
  });
};
const ConfiguredContent = _ref2 => {
  let {
    isActive,
    updateEnabled,
    onDelete,
    organizationName,
    contentRef,
    onConfigure
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.useCardState)();
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const handleUpdateEnabled = async enabled => {
    if (card.isLoading) return;
    card.setError(void 0);
    card.setLoading();
    try {
      await updateEnabled(enabled);
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [], card.setError);
    } finally {
      card.setIdle();
    }
  };
  const badge = STATUS_BADGES[isActive ? "active" : "inactive"];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
    gap: 4,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Flex, {
      align: "center",
      justify: "between",
      gap: 3,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Badge, {
        colorScheme: badge.colorScheme,
        localizationKey: badge.label
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_11__.ThreeDotsMenu, {
        elementId: "directorySync",
        actions: [{
          label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.menuAction__edit"),
          onClick: onConfigure
        }, isActive ? {
          label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.menuAction__deactivate"),
          isDisabled: card.isLoading,
          onClick: () => void handleUpdateEnabled(false)
        } : {
          label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.menuAction__activate"),
          isDisabled: card.isLoading,
          onClick: () => void handleUpdateEnabled(true)
        }, {
          label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.menuAction__remove"),
          isDestructive: true,
          onClick: () => setIsRemoveDialogOpen(true)
        }]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_12__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ConfigureSSO_ResetConnectionDialog_js__WEBPACK_IMPORTED_MODULE_13__.ResetConnectionDialog, {
      isOpen: isRemoveDialogOpen,
      onClose: () => setIsRemoveDialogOpen(false),
      confirmationValue: organizationName,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.removeDialog.title"),
      subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.removeDialog.subtitle"),
      confirmButtonLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.removeDialog.confirmButton"),
      onDelete,
      contentRef
    })]
  });
};
const Description = _ref3 => {
  let {
    sx
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
    as: "p",
    colorScheme: "secondary",
    sx,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.directorySyncSection.description")
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js":
/*!***********************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js ***!
  \***********************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useOrganizationEnterpriseConnectionStatus": () => (/* binding */ useOrganizationEnterpriseConnectionStatus)
/* harmony export */ });
/* harmony import */ var _domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../domain/organizationEnterpriseConnection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/organizationEnterpriseConnection.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");



//#region src/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.ts
/** Same probe and query key as the umbrella hook, so react-query dedupes it for the scoped connection. */
const useOrganizationEnterpriseConnectionStatus = function (connection) {
  let {
    probe = true
  } = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
  const isConfigured = (0,_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_1__.isEnterpriseConnectionConfigured)(connection);
  const {
    data: successfulTestRuns
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.__internal_useOrganizationEnterpriseConnectionTestRuns)({
    enterpriseConnectionId: connection.id,
    params: {
      initialPage: 1,
      pageSize: 1,
      status: ["success"]
    },
    enabled: probe && isConfigured && !connection.active
  });
  return (0,_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_1__.organizationEnterpriseConnection)({
    connection,
    hasSuccessfulTestRun: probe ? (successfulTestRuns?.length ?? 0) > 0 : isConfigured
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionIcon.js":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionIcon.js ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnterpriseConnectionIcon": () => (/* binding */ EnterpriseConnectionIcon)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../ConfigureSSO/domain/providers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/providers.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/constants */ "./node_modules/@clerk/shared/dist/constants.mjs");






//#region src/components/OrganizationProfile/EnterpriseConnectionIcon.tsx
const EnterpriseConnectionIcon = _ref => {
  let {
    connection,
    size
  } = _ref;
  const iconId = (0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_1__.providerIconId)((0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_1__.toProviderCard)(connection.provider));
  const iconUrl = iconId ? (0,_clerk_shared_constants__WEBPACK_IMPORTED_MODULE_0__.iconImageUrl)(iconId) : connection.logoPublicUrl?.trim();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_3__.ProviderIcon, {
    id: (0,_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_3__.getEnterpriseProviderIconId)(connection.provider),
    iconUrl,
    name: connection.name,
    size,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationProfileSecuritySsoProviderIcon
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/DomainsSection.js":
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/DomainsSection.js ***!
  \**********************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DomainsSection": () => (/* binding */ DomainsSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/OrganizationProfile/EnterpriseConnectionPage/DomainsSection.tsx
const DomainsSection = _ref => {
  let {
    connection
  } = _ref;
  if (connection.domains.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.connectionPage.domains.title"),
    id: "ssoConnectionDomains",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.ItemList, {
      id: "ssoConnectionDomains",
      children: connection.domains.map(domain => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.Item, {
        id: "ssoConnectionDomains",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
          children: domain
        })
      }, domain))
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/IdentityProviderSection.js":
/*!*******************************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/IdentityProviderSection.js ***!
  \*******************************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IdentityProviderSection": () => (/* binding */ IdentityProviderSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_formatDate_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../utils/formatDate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js");
/* harmony import */ var _ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../ConfigureSSO/domain/organizationEnterpriseConnection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/organizationEnterpriseConnection.js");
/* harmony import */ var _ConfigureSSO_steps_ConfigureStep_shared_IdentityProviderConfigurationModes_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../ConfigureSSO/steps/ConfigureStep/shared/IdentityProviderConfigurationModes.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/steps/ConfigureStep/shared/IdentityProviderConfigurationModes.js");
/* harmony import */ var _ConfigureSSO_steps_ConfigureStep_oidc_shared_OidcEndpointsConfigurationForm_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../ConfigureSSO/steps/ConfigureStep/oidc/shared/OidcEndpointsConfigurationForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/steps/ConfigureStep/oidc/shared/OidcEndpointsConfigurationForm.js");
/* harmony import */ var _ConfigureSSO_domain_idpCertificates_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../ConfigureSSO/domain/idpCertificates.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/idpCertificates.js");
/* harmony import */ var _ConfigureSSO_steps_ConfigureStep_saml_shared_IdentityProviderConfigurationForm_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../ConfigureSSO/steps/ConfigureStep/saml/shared/IdentityProviderConfigurationForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/steps/ConfigureStep/saml/shared/IdentityProviderConfigurationForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




















//#region src/components/OrganizationProfile/EnterpriseConnectionPage/IdentityProviderSection.tsx
const SAML_MODES = ["metadataUrl", "manual"];
const OIDC_MODES = ["discoveryUrl", "manual"];
const samlDetails = connection => {
  const saml = connection.samlConnection;
  const details = saml?.idpMetadataUrl ? [{
    id: "idpMetadataUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.metadataUrl.label"),
    value: saml.idpMetadataUrl
  }] : [{
    id: "idpSsoUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signOnUrl.label"),
    value: saml?.idpSsoUrl ?? ""
  }, {
    id: "idpEntityId",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.issuer.label"),
    value: saml?.idpEntityId ?? ""
  }];
  const certificates = (0,_ConfigureSSO_domain_idpCertificates_js__WEBPACK_IMPORTED_MODULE_2__.toIdpCertificateEntries)(saml);
  if (certificates.length > 0) details.push(certificatesDetail(certificates));
  return details;
};
const toneFor = entry => {
  const status = (0,_ConfigureSSO_domain_idpCertificates_js__WEBPACK_IMPORTED_MODULE_2__.getIdpCertificateStatus)(entry);
  return status === "expired" ? "danger" : status === "expiring" ? "warning" : void 0;
};
const certificatesDetail = certificates => {
  const dated = certificates.filter(entry => entry.expiresAt !== null);
  const earliest = dated.length > 0 ? dated.reduce((a, b) => (b.expiresAt ?? 0) < (a.expiresAt ?? 0) ? b : a) : null;
  if (certificates.length === 1) {
    const [only] = certificates;
    return {
      id: "idpCertificateExpiresAt",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.certificateExpires"),
      value: only.expiresAt === null ? void 0 : (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_3__.formatDate)(new Date(only.expiresAt)),
      tone: toneFor(only)
    };
  }
  const count = certificates.length;
  if (!earliest || earliest.expiresAt === null) return {
    id: "idpCertificates",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.certificates"),
    valueKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.certificatesCount", {
      count
    })
  };
  const expired = (0,_ConfigureSSO_domain_idpCertificates_js__WEBPACK_IMPORTED_MODULE_2__.getIdpCertificateStatus)(earliest) === "expired";
  return {
    id: "idpCertificates",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.certificates"),
    valueKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)(expired ? "organizationProfile.securityPage.connectionPage.identityProvider.certificatesSummaryExpired" : "organizationProfile.securityPage.connectionPage.identityProvider.certificatesSummary", {
      count,
      date: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_3__.formatDate)(new Date(earliest.expiresAt))
    }),
    tone: toneFor(earliest)
  };
};
const oidcDetails = connection => {
  const oauthConfig = connection.oauthConfig;
  return [{
    id: "clientId",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.credentialsStep.clientId.label"),
    value: oauthConfig?.clientId ?? ""
  }, ...(oauthConfig?.discoveryUrl ? [{
    id: "discoveryUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.discoveryUrl.label"),
    value: oauthConfig.discoveryUrl
  }] : [{
    id: "authUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.authUrl.label"),
    value: oauthConfig?.authUrl ?? ""
  }, {
    id: "tokenUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.tokenUrl.label"),
    value: oauthConfig?.tokenUrl ?? ""
  }, {
    id: "userInfoUrl",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.userInfoUrl.label"),
    value: oauthConfig?.userInfoUrl ?? ""
  }])];
};
const IdentityProviderSection = props => {
  const isOidc = (0,_ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_4__.isOidcProvider)(props.connection.provider);
  const details = isOidc ? oidcDetails(props.connection) : samlDetails(props.connection);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.title"),
    id: "ssoConnectionIdentityProvider",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Closed, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Item, {
          id: "ssoConnectionIdentityProvider",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
            sx: t => ({
              gap: t.space.$3,
              minWidth: 0
            }),
            children: details.filter(detail => detail.value || detail.valueKey).map(detail => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
              sx: t => ({
                gap: t.space.$0x5
              }),
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
                colorScheme: "secondary",
                variant: "caption",
                localizationKey: detail.label
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
                sx: {
                  overflowWrap: "anywhere"
                },
                colorScheme: detail.tone,
                localizationKey: detail.valueKey,
                children: detail.value
              })]
            }, detail.id))
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Trigger, {
            value: "edit",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Button, {
              id: "ssoConnectionIdentityProvider",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.editButton")
            })
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(IdentityProviderScreen, {
            ...props,
            isOidc
          })
        })
      })]
    })
  });
};
const IdentityProviderScreen = _ref => {
  let {
    isOidc,
    ...props
  } = _ref;
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_9__.useActionContext)();
  return isOidc ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(OidcForm, {
    ...props,
    onSuccess: close,
    onReset: close
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(SamlForm, {
    ...props,
    onSuccess: close,
    onReset: close
  });
};
const SamlForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.withCardStateProvider)(_ref2 => {
  let {
    connection,
    updateConnection,
    onSuccess,
    onReset
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.useCardState)();
  const saml = connection.samlConnection;
  const initialCertificates = (0,_ConfigureSSO_domain_idpCertificates_js__WEBPACK_IMPORTED_MODULE_2__.toIdpCertificateEntries)(saml);
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(saml?.idpMetadataUrl ? "metadataUrl" : "manual");
  const [certificates, setCertificates] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(initialCertificates);
  const metadataUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("idpMetadataUrl", saml?.idpMetadataUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.metadataUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.metadataUrl.placeholder"),
    isRequired: true
  });
  const signOnUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("idpSsoUrl", saml?.idpSsoUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signOnUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signOnUrl.placeholder"),
    isRequired: true
  });
  const issuerField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("idpEntityId", saml?.idpEntityId ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.issuer.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.issuer.placeholder"),
    isRequired: true
  });
  const certificateField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("idpCertificate", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signingCertificate.label"),
    isRequired: true
  });
  const isValid = mode === "metadataUrl" ? metadataUrlField.value.trim().length > 0 : signOnUrlField.value.trim().length > 0 && issuerField.value.trim().length > 0 && certificates.length > 0;
  const formProps = mode === "metadataUrl" ? {
    mode: "metadataUrl",
    form: {
      field: metadataUrlField
    },
    labels: {
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.metadataUrl.description")
    }
  } : {
    mode: "manual",
    form: {
      signOnUrlField,
      issuerField,
      certificateField,
      certificates,
      onCertificatesChange: setCertificates,
      initialCertificates
    },
    labels: {
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.description"),
      uploadFile: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signingCertificate.uploadFile"),
      replaceFile: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signingCertificate.replaceFile"),
      removeFile: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signingCertificate.removeFile"),
      fileUploaded: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.manual.signingCertificate.fileUploaded")
    }
  };
  const onSubmit = async e => {
    e.preventDefault();
    if (!isValid || card.isLoading) return;
    card.setError(void 0);
    try {
      const payload = await (0,_ConfigureSSO_steps_ConfigureStep_saml_shared_IdentityProviderConfigurationForm_js__WEBPACK_IMPORTED_MODULE_12__.buildSamlConfigurationPayload)({
        mode,
        metadataUrl: {
          value: metadataUrlField.value
        },
        manual: {
          signOnUrl: signOnUrlField.value,
          issuer: issuerField.value,
          certificates,
          initialCertificates
        }
      });
      await updateConnection(connection.id, {
        saml: payload
      });
      onSuccess();
    } catch (err) {
      if (mode === "metadataUrl") (0,_ConfigureSSO_steps_ConfigureStep_saml_shared_IdentityProviderConfigurationForm_js__WEBPACK_IMPORTED_MODULE_12__.applySamlSubmitError)(err, card, metadataUrlField);else (0,_ConfigureSSO_steps_ConfigureStep_saml_shared_IdentityProviderConfigurationForm_js__WEBPACK_IMPORTED_MODULE_12__.applySamlSubmitError)(err, card, signOnUrlField, [issuerField, certificateField]);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.form.title"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.Root, {
      onSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ConfigureSSO_steps_ConfigureStep_shared_IdentityProviderConfigurationModes_js__WEBPACK_IMPORTED_MODULE_15__.IdentityProviderConfigurationModes, {
        modes: SAML_MODES,
        value: mode,
        onChange: next => {
          card.setError(void 0);
          setMode(next);
        },
        labels: {
          ariaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.modes.ariaLabel"),
          metadataUrl: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.modes.metadataUrl"),
          manual: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.samlCustom.identityProviderMetadataStep.modes.manual")
        }
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ConfigureSSO_steps_ConfigureStep_saml_shared_IdentityProviderConfigurationForm_js__WEBPACK_IMPORTED_MODULE_12__.IdentityProviderConfigurationForm, {
        ...formProps
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_16__.FormButtons, {
        isDisabled: !isValid || card.isLoading,
        onReset
      })]
    })
  });
});
const OidcForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.withCardStateProvider)(_ref3 => {
  let {
    connection,
    updateConnection,
    onSuccess,
    onReset
  } = _ref3;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_10__.useCardState)();
  const oauthConfig = connection.oauthConfig;
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(oauthConfig?.discoveryUrl ? "discoveryUrl" : "manual");
  const clientIdField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("clientId", oauthConfig?.clientId ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.credentialsStep.clientId.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.credentialsStep.clientId.placeholder"),
    isRequired: true
  });
  const clientSecretField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("clientSecret", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.credentialsStep.clientSecret.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.clientSecret.placeholder")
  });
  const discoveryUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("discoveryUrl", oauthConfig?.discoveryUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.discoveryUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.discoveryUrl.placeholder"),
    isRequired: true
  });
  const authUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("authUrl", oauthConfig?.authUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.authUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.authUrl.placeholder"),
    isRequired: true
  });
  const tokenUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("tokenUrl", oauthConfig?.tokenUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.tokenUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.tokenUrl.placeholder"),
    isRequired: true
  });
  const userInfoUrlField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("userInfoUrl", oauthConfig?.userInfoUrl ?? "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.userInfoUrl.label"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.userInfoUrl.placeholder")
  });
  const isValid = clientIdField.value.trim().length > 0 && (mode === "discoveryUrl" ? discoveryUrlField.value.trim().length > 0 : authUrlField.value.trim().length > 0 && tokenUrlField.value.trim().length > 0);
  const endpointsProps = mode === "discoveryUrl" ? {
    mode: "discoveryUrl",
    form: {
      discoveryUrlField
    },
    labels: {
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.discoveryUrl.description")
    }
  } : {
    mode: "manual",
    form: {
      authUrlField,
      tokenUrlField,
      userInfoUrlField
    },
    labels: {
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.manual.description")
    }
  };
  const onSubmit = async e => {
    e.preventDefault();
    if (!isValid || card.isLoading) return;
    card.setError(void 0);
    try {
      await updateConnection(connection.id, {
        oidc: {
          clientId: clientIdField.value.trim(),
          clientSecret: clientSecretField.value.trim() || void 0,
          ...(mode === "discoveryUrl" ? {
            discoveryUrl: discoveryUrlField.value.trim()
          } : {
            authUrl: authUrlField.value.trim(),
            tokenUrl: tokenUrlField.value.trim(),
            userInfoUrl: userInfoUrlField.value.trim()
          })
        }
      });
      onSuccess();
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_17__.handleError)(err, [clientIdField, clientSecretField], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.identityProvider.form.title"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.Root, {
      onSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.ControlRow, {
        elementId: clientIdField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.PlainInput, {
          ...clientIdField.props
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.ControlRow, {
        elementId: clientSecretField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.PasswordInput, {
          ...clientSecretField.props
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ConfigureSSO_steps_ConfigureStep_shared_IdentityProviderConfigurationModes_js__WEBPACK_IMPORTED_MODULE_15__.IdentityProviderConfigurationModes, {
        modes: OIDC_MODES,
        value: mode,
        onChange: next => {
          card.setError(void 0);
          setMode(next);
        },
        labels: {
          ariaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.modes.ariaLabel"),
          discoveryUrl: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.modes.discoveryUrl"),
          manual: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("configureSSO.configureStep.oidcCustom.endpointsStep.modes.manual")
        }
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_ConfigureSSO_steps_ConfigureStep_oidc_shared_OidcEndpointsConfigurationForm_js__WEBPACK_IMPORTED_MODULE_18__.OidcEndpointsConfigurationForm, {
        ...endpointsProps
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_16__.FormButtons, {
        isDisabled: !isValid || card.isLoading,
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/NameSection.js":
/*!*******************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/NameSection.js ***!
  \*******************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "NameSection": () => (/* binding */ NameSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/OrganizationProfile/EnterpriseConnectionPage/NameSection.tsx
const NameSection = _ref => {
  let {
    connection,
    updateConnection
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.connectionPage.name.title"),
    id: "ssoConnectionName",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__.Action.Closed, {
        value: "name",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.Item, {
          id: "ssoConnectionName",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
            children: connection.name
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__.Action.Trigger, {
            value: "name",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_1__.ProfileSection.Button, {
              id: "ssoConnectionName",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.connectionPage.name.editButton")
            })
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__.Action.Open, {
        value: "name",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_3__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(NameScreen, {
            connection,
            updateConnection
          })
        })
      })]
    })
  });
};
const NameScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_5__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(NameForm, {
    ...props,
    onSuccess: close,
    onReset: close
  });
};
const NameForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.withCardStateProvider)(_ref2 => {
  let {
    connection,
    updateConnection,
    onSuccess,
    onReset
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const nameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_7__.useFormControl)("name", connection.name, {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.connectionPage.name.title"),
    isRequired: true
  });
  const name = nameField.value.trim();
  const canSubmit = name.length > 0 && name !== connection.name;
  const onSubmit = async e => {
    e.preventDefault();
    if (!canSubmit || card.isLoading) return;
    try {
      await updateConnection(connection.id, {
        name
      });
      onSuccess();
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [nameField], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("organizationProfile.securityPage.connectionPage.name.form.title"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
      onSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
        elementId: nameField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...nameField.props,
          autoFocus: true,
          ignorePasswordManager: true
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtons, {
        isDisabled: !canSubmit || card.isLoading,
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/ServiceProviderSection.js":
/*!******************************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/ServiceProviderSection.js ***!
  \******************************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OidcServiceProviderSection": () => (/* binding */ OidcServiceProviderSection),
/* harmony export */   "SamlServiceProviderSection": () => (/* binding */ SamlServiceProviderSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../icons/clipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../elements/ClipboardInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/OrganizationProfile/EnterpriseConnectionPage/ServiceProviderSection.tsx
const SamlServiceProviderSection = _ref => {
  let {
    connection
  } = _ref;
  const saml = connection.samlConnection;
  if (!saml) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(ServiceProviderSectionRoot, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CopyableValue, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.serviceProvider.acsUrl"),
      value: saml.acsUrl
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CopyableValue, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.serviceProvider.entityId"),
      value: saml.spEntityId
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CopyableValue, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.serviceProvider.metadataUrl"),
      value: saml.spMetadataUrl
    })]
  });
};
const OidcServiceProviderSection = _ref2 => {
  let {
    connection
  } = _ref2;
  const redirectUri = connection.oauthConfig?.redirectUri;
  if (!redirectUri) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(ServiceProviderSectionRoot, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(CopyableValue, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.serviceProvider.redirectUri"),
      value: redirectUri
    })
  });
};
const ServiceProviderSectionRoot = _ref3 => {
  let {
    children
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_2__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.serviceProvider.title"),
    id: "ssoConnectionServiceProvider",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
      gap: 4,
      children
    })
  });
};
const CopyableValue = _ref4 => {
  let {
    label,
    value
  } = _ref4;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
    gap: 1,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
      colorScheme: "secondary",
      variant: "caption",
      localizationKey: label
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_5__.ClipboardInput, {
      value,
      readOnly: true,
      "aria-label": t(label),
      copyIcon: _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_6__["default"],
      copiedIcon: _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__["default"]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/SettingsSection.js":
/*!***********************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/SettingsSection.js ***!
  \***********************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SettingsSection": () => (/* binding */ SettingsSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/EnterpriseConnectionPage/SettingsSection.tsx
const SETTINGS = [{
  id: "syncUserAttributes",
  appliesTo: "all",
  isChecked: connection => Boolean(connection.syncUserAttributes),
  toParams: syncUserAttributes => ({
    syncUserAttributes
  })
}, {
  id: "allowAdditionalIdentifiers",
  appliesTo: "all",
  isChecked: connection => !connection.disableAdditionalIdentifications,
  toParams: checked => ({
    disableAdditionalIdentifications: !checked
  })
}, {
  id: "allowSubdomains",
  appliesTo: "saml",
  isChecked: connection => Boolean(connection.samlConnection?.allowSubdomains),
  toParams: allowSubdomains => ({
    saml: {
      allowSubdomains
    }
  })
}, {
  id: "allowIdpInitiated",
  appliesTo: "saml",
  isChecked: connection => Boolean(connection.samlConnection?.allowIdpInitiated),
  toParams: allowIdpInitiated => ({
    saml: {
      allowIdpInitiated
    }
  })
}, {
  id: "forceAuthn",
  appliesTo: "saml",
  isChecked: connection => Boolean(connection.samlConnection?.forceAuthn),
  toParams: forceAuthn => ({
    saml: {
      forceAuthn
    }
  })
}];
const mergeParams = params => params.reduce((merged, next) => ({
  ...merged,
  ...next,
  ...(merged.saml || next.saml ? {
    saml: {
      ...merged.saml,
      ...next.saml
    }
  } : {})
}), {});
const settingById = id => SETTINGS.find(setting => setting.id === id);
const useSettingField = (id, connection) => (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_0__.useFormControl)(id, "", {
  type: "checkbox",
  label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)(`organizationProfile.securityPage.connectionPage.settings.${id}.label`),
  defaultChecked: settingById(id).isChecked(connection)
});
const settingsSignature = connection => SETTINGS.map(setting => setting.isChecked(connection) ? "1" : "0").join("");
const settingDescription = id => (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)(`organizationProfile.securityPage.connectionPage.settings.${id}.description`);
const SettingsSection = _ref => {
  let {
    connection,
    family,
    updateConnection
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("organizationProfile.securityPage.connectionPage.settings.title"),
    id: "ssoConnectionSettings",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.CardStateProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SettingsForm, {
        connection,
        family,
        updateConnection
      }, settingsSignature(connection))
    })
  });
};
const SettingsForm = _ref2 => {
  let {
    connection,
    family,
    updateConnection
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const fields = {
    syncUserAttributes: useSettingField("syncUserAttributes", connection),
    allowAdditionalIdentifiers: useSettingField("allowAdditionalIdentifiers", connection),
    allowSubdomains: useSettingField("allowSubdomains", connection),
    allowIdpInitiated: useSettingField("allowIdpInitiated", connection),
    forceAuthn: useSettingField("forceAuthn", connection)
  };
  const applicable = SETTINGS.filter(setting => setting.appliesTo === "all" || setting.appliesTo === family);
  const changed = applicable.filter(setting => Boolean(fields[setting.id].checked) !== setting.isChecked(connection));
  const onReset = () => {
    card.setError(void 0);
    applicable.forEach(setting => fields[setting.id].setChecked(setting.isChecked(connection)));
  };
  const onSubmit = async e => {
    e.preventDefault();
    if (changed.length === 0 || card.isLoading) return;
    card.setError(void 0);
    card.setLoading();
    try {
      await updateConnection(connection.id, mergeParams(changed.map(setting => setting.toParams(Boolean(fields[setting.id].checked)))));
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], card.setError);
    } finally {
      card.setIdle();
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_6__.Form.Root, {
    onSubmit,
    children: [applicable.map(setting => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_6__.Form.ControlRow, {
      elementId: setting.id,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_6__.Form.Checkbox, {
        ...fields[setting.id].props,
        description: settingDescription(setting.id)
      })
    }, setting.id)), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_8__.FormButtons, {
      isDisabled: changed.length === 0 || card.isLoading,
      onReset
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/index.js":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/index.js ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnterpriseConnectionPage": () => (/* binding */ EnterpriseConnectionPage)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../ConfigureSSO/domain/organizationEnterpriseConnection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/organizationEnterpriseConnection.js");
/* harmony import */ var _ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../ConfigureSSO/domain/providers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/providers.js");
/* harmony import */ var _ConfigureSSO_hooks_useOrganizationEnterpriseConnectionStatus_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js");
/* harmony import */ var _EnterpriseConnectionIcon_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../EnterpriseConnectionIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionIcon.js");
/* harmony import */ var _enterpriseConnectionStatusBadges_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../enterpriseConnectionStatusBadges.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/enterpriseConnectionStatusBadges.js");
/* harmony import */ var _SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../SecurityBackControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecurityBackControl.js");
/* harmony import */ var _DomainsSection_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./DomainsSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/DomainsSection.js");
/* harmony import */ var _IdentityProviderSection_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./IdentityProviderSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/IdentityProviderSection.js");
/* harmony import */ var _NameSection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./NameSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/NameSection.js");
/* harmony import */ var _ServiceProviderSection_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./ServiceProviderSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/ServiceProviderSection.js");
/* harmony import */ var _SettingsSection_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SettingsSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/SettingsSection.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/OrganizationProfile/EnterpriseConnectionPage/index.tsx
const EnterpriseConnectionPage = _ref => {
  let {
    connection,
    enterpriseConnectionMutations: {
      updateConnection
    },
    onBack
  } = _ref;
  const isOidc = (0,_ConfigureSSO_domain_organizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_0__.isOidcProvider)(connection.provider);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
      elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.page, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationProfileSecuritySsoConnectionPage],
      sx: t => ({
        gap: t.space.$8
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.profilePage,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.profilePage.setId("organizationSecurity"),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(ConnectionHeader, {
          connection,
          onBack
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_NameSection_js__WEBPACK_IMPORTED_MODULE_5__.NameSection, {
          connection,
          updateConnection
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_DomainsSection_js__WEBPACK_IMPORTED_MODULE_6__.DomainsSection, {
          connection
        }), isOidc ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ServiceProviderSection_js__WEBPACK_IMPORTED_MODULE_7__.OidcServiceProviderSection, {
          connection
        }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ServiceProviderSection_js__WEBPACK_IMPORTED_MODULE_7__.SamlServiceProviderSection, {
          connection
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_IdentityProviderSection_js__WEBPACK_IMPORTED_MODULE_8__.IdentityProviderSection, {
          connection,
          updateConnection
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SettingsSection_js__WEBPACK_IMPORTED_MODULE_9__.SettingsSection, {
          connection,
          family: isOidc ? "oidc" : "saml",
          updateConnection
        })]
      })
    })
  });
};
const ConnectionHeader = _ref2 => {
  let {
    connection,
    onBack
  } = _ref2;
  const {
    status
  } = (0,_ConfigureSSO_hooks_useOrganizationEnterpriseConnectionStatus_js__WEBPACK_IMPORTED_MODULE_10__.useOrganizationEnterpriseConnectionStatus)(connection);
  const badge = _enterpriseConnectionStatusBadges_js__WEBPACK_IMPORTED_MODULE_11__.STATUS_BADGES[status];
  const label = (0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_12__.providerLabel)((0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_12__.toProviderCard)(connection.provider));
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
    sx: t => ({
      gap: t.space.$4,
      marginBottom: t.space.$4
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_13__.SecurityBackControl, {
        onClick: onBack
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Flex, {
      align: "center",
      wrap: "wrap",
      sx: t => ({
        gap: t.space.$2
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_EnterpriseConnectionIcon_js__WEBPACK_IMPORTED_MODULE_14__.EnterpriseConnectionIcon, {
        connection
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Col, {
        sx: {
          minWidth: 0
        },
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_15__.Header.Title, {
          textVariant: "h2",
          children: connection.name
        }), label && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
          colorScheme: "secondary",
          variant: "caption",
          localizationKey: label
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Badge, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationProfileSecuritySsoBadge,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.organizationProfileSecuritySsoBadge.setId(badge.id),
        colorScheme: badge.colorScheme,
        localizationKey: badge.label
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationSecurityPage.js":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/OrganizationSecurityPage.js ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OrganizationSecurityPage": () => (/* binding */ OrganizationSecurityPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _ConfigureSSO_ConfigureSSOWizard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../ConfigureSSO/ConfigureSSOWizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/ConfigureSSOWizard.js");
/* harmony import */ var _ConfigureSSO_hooks_useOrganizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../ConfigureSSO/hooks/useOrganizationEnterpriseConnection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnection.js");
/* harmony import */ var _ConfigureDirectorySync_ConfigureDirectorySyncWizard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ConfigureDirectorySync/ConfigureDirectorySyncWizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/ConfigureDirectorySyncWizard.js");
/* harmony import */ var _ConfigureDirectorySync_SecurityDirectorySyncSection_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../ConfigureDirectorySync/SecurityDirectorySyncSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureDirectorySync/SecurityDirectorySyncSection.js");
/* harmony import */ var _SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SecurityBackControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecurityBackControl.js");
/* harmony import */ var _EnterpriseConnectionPage_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./EnterpriseConnectionPage/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionPage/index.js");
/* harmony import */ var _SecuritySSOBypassSection_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./SecuritySSOBypassSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySSOBypassSection.js");
/* harmony import */ var _SecuritySsoSection_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./SecuritySsoSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySsoSection.js");
/* harmony import */ var _SSOBypassAllowlistPage_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SSOBypassAllowlistPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SSOBypassAllowlistPage.js");
/* harmony import */ var _useSecurityCapabilities_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./useSecurityCapabilities.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/useSecurityCapabilities.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/OrganizationProfile/OrganizationSecurityPage.tsx
const OrganizationSecurityPage = _ref => {
  let {
    contentRef
  } = _ref;
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  if (!organization) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(OrganizationSecurityPageContent, {
    contentRef
  });
};
const OrganizationSecurityPageContent = _ref2 => {
  let {
    contentRef
  } = _ref2;
  const {
    canConfigureSso,
    canConfigureDirectorySync,
    canManageSSOBypass
  } = (0,_useSecurityCapabilities_js__WEBPACK_IMPORTED_MODULE_3__.useSecurityCapabilities)();
  const {
    organization,
    isLoading,
    enterpriseConnection,
    enterpriseConnections,
    selectConnection,
    connectionDomains,
    setConnectionDomains,
    claimedDomains,
    organizationEnterpriseConnection,
    testRuns,
    enterpriseConnectionMutations,
    organizationDomains,
    organizationDomainMutations
  } = (0,_ConfigureSSO_hooks_useOrganizationEnterpriseConnection_js__WEBPACK_IMPORTED_MODULE_4__.useOrganizationEnterpriseConnection)({
    manage: canConfigureSso
  });
  const showSSOBypass = canManageSSOBypass && enterpriseConnections.length > 0;
  const [requestedView, setRequestedView] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    kind: "overview"
  });
  const exitToOverview = () => setRequestedView({
    kind: "overview"
  });
  const openWizard = function (scope) {
    let forceInitialStep = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    selectConnection(scope);
    setRequestedView({
      kind: "wizard",
      forceInitialStep
    });
  };
  const openConnection = id => setRequestedView({
    kind: "connection",
    id
  });
  const openedConnection = requestedView.kind === "connection" ? enterpriseConnections.find(connection => connection.id === requestedView.id) : void 0;
  const view = requestedView.kind === "connection" && !openedConnection ? {
    kind: "overview"
  } : requestedView;
  if (isLoading && view.kind === "overview") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SecurityPageOverview, {
    fillHeight: true,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
      align: "center",
      justify: "center",
      sx: t => ({
        flex: 1,
        paddingBlock: t.space.$5
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Spinner, {
        size: "xs",
        colorScheme: "neutral",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.spinner
      })
    })
  });
  if (view.kind === "directorySync") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ConfigureDirectorySync_ConfigureDirectorySyncWizard_js__WEBPACK_IMPORTED_MODULE_7__.ConfigureDirectorySyncWizard, {
    title: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_8__.SecurityBackControl, {
      onClick: exitToOverview
    }),
    contentRef,
    onExit: exitToOverview
  });
  if (view.kind === "ssoBypass") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SSOBypassAllowlistPage_js__WEBPACK_IMPORTED_MODULE_9__.SSOBypassAllowlistPage, {
    onBack: exitToOverview
  });
  if (view.kind === "connection" && openedConnection) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_EnterpriseConnectionPage_index_js__WEBPACK_IMPORTED_MODULE_10__.EnterpriseConnectionPage, {
    connection: openedConnection,
    enterpriseConnectionMutations,
    onBack: exitToOverview
  });
  if (view.kind === "wizard") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ConfigureSSO_ConfigureSSOWizard_js__WEBPACK_IMPORTED_MODULE_11__.ConfigureSSOWizard, {
    organizationEnterpriseConnection,
    testRuns,
    enterpriseConnection,
    connectionDomains,
    setConnectionDomains,
    claimedDomains,
    contentRef,
    enterpriseConnectionMutations,
    organizationDomainMutations,
    organizationDomains,
    forceInitialStep: view.forceInitialStep,
    title: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_8__.SecurityBackControl, {
      onClick: exitToOverview
    }),
    onExit: exitToOverview
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(SecurityPageOverview, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SecuritySsoSection_js__WEBPACK_IMPORTED_MODULE_12__.SecuritySsoSection, {
      enterpriseConnections,
      enterpriseConnectionMutations,
      organizationName: organization?.name ?? "",
      contentRef,
      onConfigure: canConfigureSso ? openWizard : void 0,
      onOpenConnection: canConfigureSso ? openConnection : void 0
    }), showSSOBypass && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SecuritySSOBypassSection_js__WEBPACK_IMPORTED_MODULE_13__.SecuritySSOBypassSection, {
      onManage: () => setRequestedView({
        kind: "ssoBypass"
      })
    }), canConfigureDirectorySync && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ConfigureDirectorySync_SecurityDirectorySyncSection_js__WEBPACK_IMPORTED_MODULE_14__.SecurityDirectorySyncSection, {
      organizationName: organization?.name ?? "",
      contentRef,
      onConfigure: () => setRequestedView({
        kind: "directorySync"
      })
    })]
  });
};
/**
* The overview's stable page chrome — the security `ProfileCard.Page` and its
* "Security" header. Both the settled overview and the on-mount loading state
* render through this, so the section body is the only thing that swaps in.
*
* `fillHeight` grows the page to the scroll box so the loading state's spinner
* can center in the remaining height beneath the header.
*/
const SecurityPageOverview = _ref3 => {
  let {
    children,
    fillHeight = false
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_15__.ProfileCard.Page, {
    sx: fillHeight ? {
      flex: 1
    } : void 0,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.page,
      sx: t => ({
        gap: t.space.$8,
        ...(fillHeight && {
          flex: 1
        })
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.profilePage,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.profilePage.setId("organizationSecurity"),
        sx: fillHeight ? {
          flex: 1
        } : void 0,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Root, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_17__.localizationKeys)("organizationProfile.securityPage.title"),
            sx: t => ({
              marginBottom: t.space.$4
            }),
            textVariant: "h2"
          })
        }), children]
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SSOBypassAllowlistPage.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SSOBypassAllowlistPage.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SSOBypassAllowlistPage": () => (/* binding */ SSOBypassAllowlistPage)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_exclamation_triangle_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../icons/exclamation-triangle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/exclamation-triangle.js");
/* harmony import */ var _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../icons/information-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/information-circle.js");
/* harmony import */ var _icons_user_plus_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../icons/user-plus.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/user-plus.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_SearchInput_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/SearchInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SearchInput.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _elements_SegmentedControl_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../elements/SegmentedControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SegmentedControl.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _MemberListTable_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./MemberListTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/MemberListTable.js");
/* harmony import */ var _elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../elements/SuccessPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SuccessPage.js");
/* harmony import */ var _elements_IconCircle_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../elements/IconCircle.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/IconCircle.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _elements_DataTable_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/DataTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/DataTable.js");
/* harmony import */ var _SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./SecurityBackControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecurityBackControl.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





































//#region src/components/OrganizationProfile/SSOBypassAllowlistPage.tsx
const MEMBER_LOOKUP_PAGE_SIZE = 10;
const ROLE_MEMBERS_PAGE_SIZE = 100;
const DOMAIN_NOT_SERVED = "sso_bypass_domain_not_served";
const NOT_A_MEMBER = "resource_not_found";
const findMemberByEmail = async (organization, email) => {
  const wanted = email.toLowerCase();
  let fetched = 0;
  for (let page = 1;; page++) {
    const {
      data,
      total_count
    } = await organization.getMemberships({
      query: email,
      pageSize: MEMBER_LOOKUP_PAGE_SIZE,
      initialPage: page
    });
    const match = data.find(membership => membership.publicUserData?.identifier?.toLowerCase() === wanted);
    fetched += data.length;
    if (match || data.length === 0 || fetched >= total_count) return match;
  }
};
const useRoleMemberCounts = (roles, enabled) => {
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const roleKeys = (roles ?? []).map(role => role.value);
  const fetchCounts = async _ref => {
    let {
      keys
    } = _ref;
    if (!organization) return {};
    const entries = await Promise.all(keys.map(async role => {
      const {
        total_count
      } = await organization.getMemberships({
        role: [role],
        pageSize: 1
      });
      return [role, total_count];
    }));
    return Object.fromEntries(entries);
  };
  const shouldFetch = enabled && Boolean(organization?.id) && roleKeys.length > 0;
  const {
    data
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_2__.useFetch)(shouldFetch ? fetchCounts : void 0, {
    keys: roleKeys,
    orgId: organization?.id,
    enabled: shouldFetch
  });
  return data ?? {};
};
const collectUserIdsByRole = async (organization, role) => {
  const userIds = [];
  let fetched = 0;
  for (let page = 1;; page++) {
    const {
      data,
      total_count
    } = await organization.getMemberships({
      role: [role],
      pageSize: ROLE_MEMBERS_PAGE_SIZE,
      initialPage: page
    });
    fetched += data.length;
    data.forEach(membership => {
      const userId = membership.publicUserData?.userId;
      if (userId) userIds.push(userId);
    });
    if (data.length === 0 || fetched >= total_count) return userIds;
  }
};
const sharedCode = codes => codes.length > 0 && codes.every(code => code === codes[0]) ? codes[0] : null;
const skippedText = (skipped, code) => {
  const reason = code === DOMAIN_NOT_SERVED ? "domainNotServed" : code === NOT_A_MEMBER ? "notMember" : "unknown";
  return skipped === 1 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)(`organizationProfile.securityPage.ssoBypassPage.bulkResult.${reason}__one`) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)(`organizationProfile.securityPage.ssoBypassPage.bulkResult.${reason}`, {
    count: String(skipped)
  });
};
const InlineMessage = props => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
  elementDescriptor: props.elementDescriptor,
  align: "center",
  gap: 2,
  children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Icon, {
    icon: props.icon,
    size: "sm",
    colorScheme: "neutral",
    sx: {
      flexShrink: 0
    }
  }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
    as: "span",
    colorScheme: "secondary",
    variant: "caption",
    ...(typeof props.text === "string" ? {
      children: props.text
    } : {
      localizationKey: props.text
    })
  })]
});
const matchesSearch = (entry, term) => {
  const {
    firstName,
    lastName,
    identifier,
    username
  } = entry.publicUserData;
  return [firstName, lastName, identifier, username].filter(Boolean).join(" ").toLowerCase().includes(term);
};
const SSOBypassAllowlistPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.withCardStateProvider)(_ref2 => {
  let {
    onBack
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_7__.useLocalizations)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    data,
    isLoading,
    error,
    addUser,
    addUsers,
    removeUser
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationSSOBypassAllowlist)();
  const [search, setSearch] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const term = search.trim().toLowerCase();
  const entries = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => term ? (data ?? []).filter(entry => matchesSearch(entry, term)) : data ?? [], [data, term]);
  const allowlistedUserIds = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => new Set((data ?? []).map(entry => entry.userId)), [data]);
  const handleRemove = userId => card.runAsync(() => removeUser(userId)).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [], card.setError));
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_9__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
      elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.page, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassPage],
      sx: t => ({
        gap: t.space.$8
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.profilePage,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.profilePage.setId("organizationSecurity"),
        gap: 4,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SecurityBackControl_js__WEBPACK_IMPORTED_MODULE_11__.SecurityBackControl, {
              onClick: onBack
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Root, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Title, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.title"),
              textVariant: "h2"
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Root, {
          animate: false,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_14__.Animated, {
            asChild: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
              justify: "between",
              gap: 2,
              sx: t => ({
                width: "100%",
                padding: `${t.space.$none} ${t.space.$1}`
              }),
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
                sx: {
                  width: "50%",
                  [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_15__.mqu.sm]: {
                    width: "auto"
                  }
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_SearchInput_js__WEBPACK_IMPORTED_MODULE_16__.SearchInput, {
                  value: search,
                  "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.action__search")),
                  placeholder: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.action__search")),
                  elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassSearchInput,
                  leftIconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassSearchInputIcon,
                  onChange: e => setSearch(e.target.value),
                  onClear: () => setSearch("")
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Trigger, {
                value: "add",
                hideOnActive: false,
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Button, {
                  elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassAddButton,
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.action__add")
                })
              })]
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Open, {
            value: "add",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
              sx: t => ({
                padding: `${t.space.$none} ${t.space.$1} ${t.space.$6} ${t.space.$1}`
              }),
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Card, {
                sx: {
                  width: "100%"
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(AddMemberScreen, {
                  allowlistedUserIds,
                  addUser,
                  addUsers
                })
              })
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Alert, {
          children: card.error
        }), error ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_18__.Alert, {
          variant: "danger",
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.error__load"),
          subtitle: error.message
        }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_DataTable_js__WEBPACK_IMPORTED_MODULE_19__.DataTable, {
          page: 1,
          onPageChange: () => {},
          itemCount: entries.length,
          pageCount: 1,
          itemsPerPage: Math.max(entries.length, 1),
          isLoading,
          emptyStateLocalizationKey: term ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.table.emptyState__search") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.table.emptyState"),
          headers: [{
            key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.table.header__user")
          }, {
            key: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.table.header__actions"),
            align: "right"
          }],
          rows: entries.map(entry => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(AllowlistRow, {
            entry,
            isCurrentUser: user?.id === entry.userId,
            onRemove: () => void handleRemove(entry.userId)
          }, entry.userId))
        })]
      })
    })
  });
});
const AllowlistRow = _ref3 => {
  let {
    entry,
    isCurrentUser,
    onRemove
  } = _ref3;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_DataTable_js__WEBPACK_IMPORTED_MODULE_19__.DataTableRow, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_20__.UserPreview, {
        sx: {
          maxWidth: "30ch"
        },
        user: entry.publicUserData,
        subtitle: entry.publicUserData.identifier,
        subtitleProps: {
          variant: "caption"
        },
        badge: isCurrentUser ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Badge, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("badge__you")
        }) : void 0
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Td, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
        justify: "end",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_21__.ThreeDotsMenu, {
          elementId: "ssoBypass",
          actions: [{
            label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.table.menuAction__remove"),
            isDestructive: true,
            isDisabled: card.isLoading,
            onClick: onRemove
          }]
        })
      })
    })]
  });
};
const addedText = result => {
  if (result?.mode === "email") return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.bulkResult.addedMember");
  return result?.added === 1 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.bulkResult.added__one") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.bulkResult.added", {
    count: String(result?.added ?? 0)
  });
};
const AddMemberScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_22__.useActionContext)();
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_23__.useWizard)();
  const [bulkResult, setBulkResult] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_23__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(AddMemberForm, {
      ...props,
      onReset: close,
      onResult: result => {
        setBulkResult(result);
        wizard.nextStep();
      }
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_24__.SuccessPage, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassBulkResult,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.title"),
      contents: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
        gap: 4,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
          direction: "col",
          center: true,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_IconCircle_js__WEBPACK_IMPORTED_MODULE_25__.IconCircle, {
            icon: _icons_user_plus_js__WEBPACK_IMPORTED_MODULE_26__["default"]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
            localizationKey: addedText(bulkResult),
            sx: {
              textAlign: "center"
            }
          })]
        }), bulkResult && bulkResult.skipped > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_18__.Alert, {
          variant: "warning",
          title: skippedText(bulkResult.skipped, bulkResult.skippedCode)
        })]
      }),
      onFinish: close
    })]
  });
};
const AddMemberForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.withCardStateProvider)(_ref4 => {
  let {
    allowlistedUserIds,
    addUser,
    addUsers,
    onResult,
    onReset
  } = _ref4;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const {
    t,
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_7__.useLocalizations)();
  const [mode, setMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("email");
  const [role, setRole] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [failure, setFailure] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    organization
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOrganization)();
  const {
    options: roles
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_27__.useFetchRoles)();
  const roleCounts = useRoleMemberCounts(roles, mode === "role");
  const emailField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_28__.useFormControl)("emailAddress", "", {
    type: "email",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("formFieldLabel__emailAddress"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.emailPlaceholder"),
    isRequired: true
  });
  const formatRoleLabel = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((label, role) => {
    const count = roleCounts[role.value];
    return count === void 0 ? label : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.roleOption", {
      role: label,
      count: String(count)
    }));
  }, [roleCounts, t]);
  const email = emailField.value.trim();
  const canSubmit = !card.isLoading && (mode === "email" ? email !== "" : Boolean(role));
  const changeMode = next => {
    setFailure(null);
    setMode(next);
  };
  const addByEmail = async () => {
    if (!organization) return;
    const userId = (await findMemberByEmail(organization, email))?.publicUserData?.userId;
    if (!userId) {
      setFailure((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.error__memberNotFound"));
      return;
    }
    if (allowlistedUserIds.has(userId)) {
      setFailure((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.error__alreadyAdded"));
      return;
    }
    await addUser({
      userId
    });
    return {
      mode: "email",
      added: 1,
      skipped: 0,
      skippedCode: null
    };
  };
  const addByRole = async () => {
    if (!organization) return;
    const userIds = (await collectUserIdsByRole(organization, role)).filter(userId => !allowlistedUserIds.has(userId));
    if (userIds.length === 0) {
      setFailure((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.error__allAlreadyAdded"));
      return;
    }
    const result = await addUsers({
      userIds
    });
    const added = result?.data.length ?? 0;
    const skipped = result?.errors ?? [];
    const skippedCode = sharedCode(skipped.map(error => error.code));
    if (added === 0) {
      setFailure(skippedText(skipped.length, skippedCode));
      return;
    }
    return {
      mode: "role",
      added,
      skipped: skipped.length,
      skippedCode
    };
  };
  const onSubmit = async e => {
    e.preventDefault();
    if (!canSubmit) return;
    setFailure(null);
    try {
      const result = await card.runAsync(mode === "email" ? addByEmail : addByRole);
      if (result) onResult(result);
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [emailField], error => setFailure(translateError(error)));
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_29__.FormContainer, {
    gap: 4,
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.title"),
    headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.subtitle"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.Root, {
      gap: 4,
      onSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_SegmentedControl_js__WEBPACK_IMPORTED_MODULE_31__.SegmentedControl.Root, {
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.modeLabel")),
        value: mode,
        onChange: next => changeMode(next),
        size: "lg",
        sx: {
          alignSelf: "flex-start"
        },
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_SegmentedControl_js__WEBPACK_IMPORTED_MODULE_31__.SegmentedControl.Button, {
          value: "email",
          text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.mode__email")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_SegmentedControl_js__WEBPACK_IMPORTED_MODULE_31__.SegmentedControl.Button, {
          value: "role",
          text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.mode__role")
        })]
      }), mode === "email" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
        gap: 2,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.ControlRow, {
          elementId: emailField.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PlainInput, {
            ...emailField.props,
            autoFocus: true,
            ignorePasswordManager: true,
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassEmailInput
          })
        }), failure && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InlineMessage, {
          icon: _icons_exclamation_triangle_js__WEBPACK_IMPORTED_MODULE_32__["default"],
          text: failure,
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassFailure
        })]
      }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
        gap: 2,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MemberListTable_js__WEBPACK_IMPORTED_MODULE_33__.RoleSelect, {
          roles,
          value: role,
          formatLabel: formatRoleLabel,
          onChange: setRole,
          isDisabled: card.isLoading,
          triggerSx: t => ({
            width: "100%",
            justifyContent: "space-between",
            color: t.colors.$colorForeground
          })
        }), failure && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InlineMessage, {
          icon: _icons_exclamation_triangle_js__WEBPACK_IMPORTED_MODULE_32__["default"],
          text: failure,
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassFailure
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InlineMessage, {
          icon: _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_34__["default"],
          text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.roleWarning"),
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.organizationProfileSecuritySsoBypassRoleWarning
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_35__.FormButtons, {
        isDisabled: !canSubmit,
        submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoBypassPage.addForm.submitButton"),
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecurityBackControl.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecurityBackControl.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecurityBackControl": () => (/* binding */ SecurityBackControl)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_chevron_left_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../icons/chevron-left.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-left.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/OrganizationProfile/SecurityBackControl.tsx
const SecurityBackControl = _ref => {
  let {
    onClick
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.SimpleButton, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.configureSSOHeaderBackButton,
    variant: "unstyled",
    onClick,
    sx: t => ({
      gap: t.space.$1,
      padding: 0,
      color: t.colors.$colorMutedForeground,
      "&:hover": {
        color: t.colors.$colorForeground
      }
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      icon: _icons_chevron_left_js__WEBPACK_IMPORTED_MODULE_3__["default"]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      variant: "body",
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.navbar.security")
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySSOBypassSection.js":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySSOBypassSection.js ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecuritySSOBypassSection": () => (/* binding */ SecuritySSOBypassSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/OrganizationProfile/SecuritySSOBypassSection.tsx
const isFeatureNotEnabledError = error => error !== null && (0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(error) && error.errors.some(e => e.code === "feature_not_enabled");
const SecuritySSOBypassSection = _ref => {
  let {
    onManage
  } = _ref;
  const {
    data,
    isLoading,
    error
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useOrganizationSSOBypassAllowlist)();
  if (isFeatureNotEnabledError(error)) return null;
  const count = data?.length ?? 0;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.title"),
    id: "ssoBypass",
    centered: false,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
      gap: 4,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
        align: "center",
        justify: "between",
        gap: 3,
        children: [isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Spinner, {
          size: "xs",
          colorScheme: "neutral",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.spinner
        }) : error ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_7__.Alert, {
          variant: "danger",
          title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.error__load"),
          subtitle: error.message
        }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
          align: "center",
          gap: 2,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
            as: "span",
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoBypassCountLabel,
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.allowlistLabel")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Badge, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoBypassCountBadge,
            localizationKey: count === 1 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.allowlistCount__one") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.allowlistCount", {
              count: String(count)
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_8__.ThreeDotsMenu, {
          elementId: "ssoBypass",
          actions: [{
            label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.menuAction__manage"),
            onClick: onManage
          }]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
        as: "p",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoBypassDescription,
        colorScheme: "secondary",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("organizationProfile.securityPage.ssoBypassSection.description")
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySsoSection.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/SecuritySsoSection.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecuritySsoSection": () => (/* binding */ SecuritySsoSection)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../icons/information-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/information-circle.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/Tooltip.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js");
/* harmony import */ var _ConfigureSSO_ResetConnectionDialog_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../ConfigureSSO/ResetConnectionDialog.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/ResetConnectionDialog.js");
/* harmony import */ var _ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../ConfigureSSO/domain/providers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/domain/providers.js");
/* harmony import */ var _hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../hooks/useFetchRoles.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetchRoles.js");
/* harmony import */ var _ConfigureSSO_hooks_useOrganizationEnterpriseConnectionStatus_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ConfigureSSO/hooks/useOrganizationEnterpriseConnectionStatus.js");
/* harmony import */ var _EnterpriseConnectionIcon_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./EnterpriseConnectionIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/EnterpriseConnectionIcon.js");
/* harmony import */ var _enterpriseConnectionStatusBadges_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./enterpriseConnectionStatusBadges.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/enterpriseConnectionStatusBadges.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





















//#region src/components/OrganizationProfile/SecuritySsoSection.tsx
const SecuritySsoSection = _ref => {
  let {
    enterpriseConnections,
    enterpriseConnectionMutations,
    organizationName,
    contentRef,
    onConfigure,
    onOpenConnection
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_2__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.title"),
    id: "sso",
    centered: false,
    badge: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(SsoInfoTooltip, {}),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
      gap: 4,
      children: [enterpriseConnections.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_2__.ProfileSection.ItemList, {
        id: "sso",
        children: enterpriseConnections.map(connection => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.CardStateProvider, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(ConnectionRow, {
            connection,
            enterpriseConnectionMutations,
            organizationName,
            contentRef,
            onConfigure,
            onOpenConnection
          })
        }, connection.id))
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
        sx: {
          width: "100%"
        },
        children: [onConfigure && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_2__.ProfileSection.ArrowButton, {
          id: "sso",
          elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.profileSectionPrimaryButton, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoConfigureButton],
          localizationKey: enterpriseConnections.length === 0 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.primaryButton__configure") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.primaryButton__addConnection"),
          onClick: () => onConfigure({
            kind: "new"
          }, true)
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(SsoDescription, {
          sx: onConfigure ? t => ({
            paddingInlineStart: `calc(${t.space.$2x5} + ${t.sizes.$4} + ${t.space.$2})`
          }) : void 0
        })]
      })]
    })
  });
};
const ConnectionRow = _ref2 => {
  let {
    connection,
    enterpriseConnectionMutations: {
      setConnectionActive,
      deleteConnection
    },
    organizationName,
    contentRef,
    onConfigure,
    onOpenConnection
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const [isRemoveDialogOpen, setIsRemoveDialogOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const {
    status
  } = (0,_ConfigureSSO_hooks_useOrganizationEnterpriseConnectionStatus_js__WEBPACK_IMPORTED_MODULE_7__.useOrganizationEnterpriseConnectionStatus)(connection, {
    probe: false
  });
  const badge = _enterpriseConnectionStatusBadges_js__WEBPACK_IMPORTED_MODULE_8__.STATUS_BADGES[status];
  const label = (0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_9__.providerLabel)((0,_ConfigureSSO_domain_providers_js__WEBPACK_IMPORTED_MODULE_9__.toProviderCard)(connection.provider));
  const onSetActive = async active => {
    if (card.isLoading) return;
    card.setError(void 0);
    card.setLoading();
    try {
      await setConnectionActive(connection.id, active);
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError);
    } finally {
      card.setIdle();
    }
  };
  const actions = onConfigure && onOpenConnection ? [{
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.menuAction__edit"),
    onClick: () => onOpenConnection(connection.id)
  }, ...(status === "in_progress" ? [{
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.menuAction__continue"),
    onClick: () => onConfigure({
      kind: "existing",
      id: connection.id
    })
  }] : []), ...(status === "active" ? [{
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.menuAction__deactivate"),
    isDisabled: card.isLoading,
    onClick: () => void onSetActive(false)
  }] : []), ...(status === "inactive" ? [{
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.menuAction__activate"),
    isDisabled: card.isLoading,
    onClick: () => void onSetActive(true)
  }] : []), {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.menuAction__remove"),
    isDestructive: true,
    onClick: () => setIsRemoveDialogOpen(true)
  }] : void 0;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoConnectionRow,
    gap: 2,
    sx: {
      width: "100%"
    },
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_2__.ProfileSection.Item, {
      id: "sso",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
        align: "center",
        sx: t => ({
          minWidth: 0,
          flex: 1,
          gap: t.space.$3
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
          align: "center",
          justify: "center",
          sx: t => ({
            flexShrink: 0,
            width: t.sizes.$10,
            height: t.sizes.$10,
            borderRadius: t.radii.$md,
            borderWidth: t.borderWidths.$normal,
            borderStyle: t.borderStyles.$solid,
            borderColor: t.colors.$borderAlpha150,
            backgroundColor: t.colors.$colorBackground
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_EnterpriseConnectionIcon_js__WEBPACK_IMPORTED_MODULE_11__.EnterpriseConnectionIcon, {
            connection,
            size: "$6"
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
          sx: {
            minWidth: 0
          },
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
            as: "span",
            children: connection.name
          }), connection.domains.length > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
            as: "span",
            colorScheme: "secondary",
            variant: "caption",
            sx: {
              overflowWrap: "anywhere"
            },
            children: connection.domains.join(", ")
          }) : label && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
            as: "span",
            colorScheme: "secondary",
            variant: "caption",
            localizationKey: label
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
        align: "center",
        sx: t => ({
          gap: t.space.$2
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Badge, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoBadge,
          elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoBadge.setId(badge.id),
          colorScheme: badge.colorScheme,
          localizationKey: badge.label
        }), actions && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_12__.ThreeDotsMenu, {
          elementId: "sso",
          actions
        })]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Alert, {
      children: card.error
    }), actions && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ConfigureSSO_ResetConnectionDialog_js__WEBPACK_IMPORTED_MODULE_14__.ResetConnectionDialog, {
      isOpen: isRemoveDialogOpen,
      onClose: () => setIsRemoveDialogOpen(false),
      confirmationValue: organizationName,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.removeDialog.title"),
      subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.removeDialog.subtitle", {
        name: connection.name
      }),
      confirmButtonLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.removeDialog.confirmButton"),
      onDelete: () => deleteConnection(connection.id),
      contentRef
    })]
  });
};
const SsoDescription = _ref3 => {
  let {
    sx
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
    as: "p",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.organizationProfileSecuritySsoDescription,
    colorScheme: "secondary",
    sx,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.descriptionLine1")
  });
};
const SsoInfoTooltip = () => {
  const roleName = useEnrollmentRoleName();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_15__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_16__.Tooltip.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_16__.Tooltip.Trigger, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Button, {
        variant: "unstyled",
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.tooltipLabel")),
        sx: t => ({
          display: "inline-flex",
          alignItems: "center",
          padding: 0,
          height: "fit-content",
          borderRadius: t.radii.$sm,
          color: t.colors.$colorMutedForeground
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Icon, {
          icon: _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_17__["default"],
          "aria-hidden": true,
          sx: t => ({
            width: t.sizes.$4,
            height: t.sizes.$4
          })
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_16__.Tooltip.Content, {
      text: roleName ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.tooltip", {
        role: roleName
      }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("organizationProfile.securityPage.ssoSection.tooltip__noRole")
    })]
  });
};
/**
* The display name of the role SSO-enrolled members are assigned — the environment's
* default member role, name-mapped when the roles list is readable.
*/
const useEnrollmentRoleName = () => {
  const {
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_18__.useEnvironment)();
  const {
    options
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_19__.useFetchRoles)();
  const {
    localizeCustomRole
  } = (0,_hooks_useFetchRoles_js__WEBPACK_IMPORTED_MODULE_19__.useLocalizeCustomRoles)();
  let roleKey = organizationSettings.domains.defaultRole ?? void 0;
  if (!roleKey && options?.length === 1) roleKey = options[0].value;
  if (!roleKey) return;
  return localizeCustomRole(roleKey) || options?.find(option => option.value === roleKey)?.label || humanizeRoleKey(roleKey);
};
/** `org:billing_admin` → `billing admin`. */
const humanizeRoleKey = roleKey => {
  return (roleKey.split(":").pop() ?? roleKey).replace(/[_-]+/g, " ").trim() || roleKey;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/enterpriseConnectionStatusBadges.js":
/*!***************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OrganizationProfile/enterpriseConnectionStatusBadges.js ***!
  \***************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "STATUS_BADGES": () => (/* binding */ STATUS_BADGES)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");


//#region src/components/OrganizationProfile/enterpriseConnectionStatusBadges.ts
const STATUS_BADGES = {
  unconfigured: {
    id: "unconfigured",
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.securityPage.ssoSection.badge__unconfigured")
  },
  in_progress: {
    id: "inProgress",
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.securityPage.ssoSection.badge__inProgress")
  },
  active: {
    id: "active",
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.securityPage.ssoSection.badge__active")
  },
  inactive: {
    id: "inactive",
    colorScheme: "primary",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("organizationProfile.securityPage.ssoSection.badge__inactive")
  }
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/DataTable.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/DataTable.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DataTable": () => (/* binding */ DataTable),
/* harmony export */   "DataTableRow": () => (/* binding */ DataTableRow)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Pagination_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Pagination.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Pagination.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/DataTable.tsx
const DataTable = props => {
  const {
    headers,
    page,
    onPageChange,
    rows,
    isLoading,
    itemCount,
    itemsPerPage,
    pageCount,
    emptyStateLocalizationKey
  } = props;
  const startingRow = itemCount > 0 ? Math.max(0, (page - 1) * itemsPerPage) + 1 : 0;
  const endingRow = Math.min(page * itemsPerPage, itemCount);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
    gap: 4,
    sx: {
      width: "100%"
    },
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      sx: t => ({
        overflowX: "auto",
        padding: t.space.$1
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Table, {
        sx: {
          tableLayout: "fixed"
        },
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Thead, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Tr, {
            children: headers.map((h, index) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Th, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.tableHead,
              localizationKey: h.key,
              sx: [{
                width: index === 0 ? "auto" : "25%"
              }, h.align ? {
                textAlign: h.align
              } : void 0]
            }, index))
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Tbody, {
          children: isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Tr, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Td, {
              colSpan: 4,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
                colorScheme: "primary",
                sx: {
                  margin: "auto",
                  display: "block"
                },
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.spinner
              })
            })
          }) : !rows.length ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(DataTableEmptyRow, {
            localizationKey: emptyStateLocalizationKey
          }, "empty") : rows
        })]
      })
    }), pageCount > 1 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Pagination_js__WEBPACK_IMPORTED_MODULE_4__.Pagination, {
      count: pageCount,
      page,
      onChange: onPageChange,
      siblingCount: 1,
      rowInfo: {
        allRowsCount: itemCount,
        startingRow,
        endingRow
      }
    })]
  });
};
const DataTableEmptyRow = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Tr, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Td, {
      colSpan: 4,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
        localizationKey: props.localizationKey,
        sx: {
          margin: "auto",
          display: "block",
          width: "fit-content"
        }
      })
    })
  });
};
const DataTableRow = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Tr, {
    ...props,
    sx: t => ({
      ":hover": {
        backgroundColor: t.colors.$neutralAlpha50
      }
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/user-plus.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/user-plus.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgUserPlus)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/user-plus.svg
var _path, _path2, _path3;
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var SvgUserPlus = function SvgUserPlus(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M7.917 12.667h-2.48c-.644 0-1.18-.528-1.05-1.16C4.783 9.58 6.187 8 8.5 8"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M8.5 8a2.48 2.48 0 1 0 0-4.958A2.48 2.48 0 0 0 8.5 8Z"
  })), _path3 || (_path3 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeWidth: 1.5,
    d: "M12 9.167v3.5m1.75-1.75h-3.5"
  })));
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=op-security-page.chunk.js.map