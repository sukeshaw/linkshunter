"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["oauthDeviceVerification"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/OAuthDeviceVerification.js":
/*!**********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/OAuthDeviceVerification.js ***!
  \**********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OAuthDeviceVerification": () => (/* binding */ OAuthDeviceVerification)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _primitives_Alert_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../primitives/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/Alert.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/ApplicationLogo.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ApplicationLogo.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../OAuthConsent/ListGroup.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/ListGroup.js");
/* harmony import */ var _OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../OAuthConsent/LogoGroup.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/LogoGroup.js");
/* harmony import */ var _OAuthConsent_OrgSelect_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../OAuthConsent/OrgSelect.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/OrgSelect.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/utils.js");
/* harmony import */ var _OAuthDeviceVerificationCodeInput_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./OAuthDeviceVerificationCodeInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/OAuthDeviceVerificationCodeInput.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


























//#region src/components/OAuthDeviceVerification/OAuthDeviceVerification.tsx
const USER_ORG_READ_SCOPE = "user:org:read";
const OFFLINE_ACCESS_SCOPE = "offline_access";
const PRIVATE_METADATA_SCOPE = "private_metadata";
function getErrorCode(error) {
  return (0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(error) ? error.errors?.[0]?.code : void 0;
}
function OAuthDeviceVerificationInternal() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const {
    displayConfig: {
      applicationName,
      logoImageUrl
    },
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const verification = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useOAuthDeviceVerification)();
  const [view, setView] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("entry");
  const [selectedOrg, setSelectedOrg] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const [submittingDecision, setSubmittingDecision] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const handledPrefill = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const decisionInProgress = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  const codeControl = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("userCode", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.start.userCodeLabel"),
    transformer: _utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode,
    isRequired: true
  });
  const showLookupError = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(error => {
    switch (getErrorCode(error)) {
      case "resource_not_found":
        setView("entry");
        codeControl.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.error.unknownCode")));
        break;
      case "oauth_device_code_expired":
        setView("expired");
        break;
      case "too_many_requests":
        setView("rateLimited");
        break;
      default:
        setView("error");
    }
  }, [codeControl, t]);
  const showLookupResult = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(info => {
    switch (info.status) {
      case "pending":
        setView("confirmation");
        break;
      case "approved":
        setView("alreadyApproved");
        break;
      case "denied":
        setView("alreadyDenied");
        break;
      case "consumed":
        setView("consumed");
        break;
      default:
        setView("error");
    }
  }, []);
  const lookup = (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async userCode => {
    codeControl.clearFeedback();
    setView("loading");
    try {
      showLookupResult(await verification.lookup({
        userCode
      }));
    } catch (error) {
      showLookupError(error);
    }
  }, [codeControl, showLookupError, showLookupResult, verification]);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (handledPrefill.current) return;
    handledPrefill.current = true;
    const userCode = (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.getOAuthDeviceUserCodeFromSearch)();
    if (!userCode) return;
    codeControl.setValue((0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(userCode));
    if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.isValidOAuthDeviceUserCode)(userCode)) {
      codeControl.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.error.invalidCode")));
      return;
    }
    lookup((0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(userCode));
  }, [codeControl, lookup, t]);
  const handleLookup = event => {
    event.preventDefault();
    const userCode = (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(codeControl.value);
    if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.isValidOAuthDeviceUserCode)(userCode)) {
      codeControl.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.error.invalidCode")));
      return;
    }
    lookup(userCode);
  };
  const data = verification.data;
  const orgSelectionEnabled = (data?.scopes.some(scope => scope.scope === USER_ORG_READ_SCOPE) ?? false) && organizationSettings.enabled;
  const orgOptions = orgSelectionEnabled ? (user?.organizationMemberships ?? []).map(membership => ({
    value: membership.organization.id,
    label: membership.organization.name,
    logoUrl: membership.organization.imageUrl
  })) : [];
  const lastActiveOrgId = clerk.session?.lastActiveOrganizationId;
  const defaultOrg = orgOptions.find(option => option.value === lastActiveOrgId)?.value ?? orgOptions[0]?.value ?? null;
  const effectiveOrg = selectedOrg ?? defaultOrg;
  const showDecisionError = error => {
    switch (getErrorCode(error)) {
      case "oauth_device_code_expired":
        setView("expired");
        break;
      case "too_many_requests":
        setView("rateLimited");
        break;
      case "bad_request":
        setView("alreadyDecided");
        break;
      default:
        setView("error");
    }
  };
  const handleApprove = async () => {
    if (decisionInProgress.current) return;
    decisionInProgress.current = true;
    const userCode = (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(codeControl.value);
    setSubmittingDecision("approve");
    try {
      await verification.approve({
        userCode,
        organizationId: effectiveOrg ?? void 0
      });
      setView("approved");
    } catch (error) {
      showDecisionError(error);
    } finally {
      decisionInProgress.current = false;
      setSubmittingDecision(null);
    }
  };
  const handleDeny = async () => {
    if (decisionInProgress.current) return;
    decisionInProgress.current = true;
    const userCode = (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(codeControl.value);
    setSubmittingDecision("deny");
    try {
      await verification.deny({
        userCode
      });
      setView("denied");
    } catch (error) {
      showDecisionError(error);
    } finally {
      decisionInProgress.current = false;
      setSubmittingDecision(null);
    }
  };
  const reset = () => {
    decisionInProgress.current = false;
    verification.reset();
    codeControl.setValue("");
    codeControl.clearFeedback();
    setSelectedOrg(null);
    setView("entry");
  };
  if (view === "loading") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_10__.LoadingCardContainer, {})
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
  });
  if (view === "entry") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Root, {
        showLogo: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.start.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.start.subtitle")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.Root, {
        onSubmit: handleLookup,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.ControlRow, {
          elementId: codeControl.id,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.CommonInputWrapper, {
            ...codeControl.props,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthDeviceVerificationCodeInput_js__WEBPACK_IMPORTED_MODULE_13__.OAuthDeviceVerificationCodeInput, {
              control: codeControl
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.SubmitButton, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.start.action__continue")
        })]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
  });
  if (view === "confirmation" && data) {
    const primaryIdentifier = user?.primaryEmailAddress?.emailAddress || user?.primaryPhoneNumber?.phoneNumber || "";
    const displayedScopes = data.scopes.filter(scope => scope.scope !== OFFLINE_ACCESS_SCOPE).map(scope => ({
      ...scope,
      description: scope.scope === PRIVATE_METADATA_SCOPE ? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthConsent.scopeList.privateMetadata", {
        applicationName
      })) : scope.description
    }));
    const hasOfflineAccess = data.scopes.some(scope => scope.scope === OFFLINE_ACCESS_SCOPE);
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(DeviceLogo, {
            applicationName: data.oauthApplicationName,
            logoUrl: data.oauthApplicationLogoUrl,
            showClerkLogo: Boolean(logoImageUrl)
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.title", {
              applicationName: data.oauthApplicationName
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.subtitle", {
              identifier: primaryIdentifier
            })
          })]
        }), orgSelectionEnabled && orgOptions.length > 0 && effectiveOrg && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_OrgSelect_js__WEBPACK_IMPORTED_MODULE_14__.OrgSelect, {
          options: orgOptions,
          value: effectiveOrg,
          onChange: setSelectedOrg
        }), displayedScopes.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroup, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroupHeader, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroupHeaderTitle, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.scopeListTitle", {
                applicationName: data.oauthApplicationName
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroupContent, {
            children: displayedScopes.map(scope => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroupItem, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_ListGroup_js__WEBPACK_IMPORTED_MODULE_15__.ListGroupItemLabel, {
                children: scope.description || scope.scope
              })
            }, scope.scope))
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_primitives_Alert_js__WEBPACK_IMPORTED_MODULE_16__.Alert, {
          colorScheme: "warning",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
            colorScheme: "warning",
            variant: "caption",
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.warning")
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Grid, {
          columns: 2,
          gap: 3,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Button, {
            colorScheme: "secondary",
            variant: "outline",
            isLoading: submittingDecision === "deny" && verification.isSubmitting,
            isDisabled: verification.isSubmitting,
            onClick: () => void handleDeny(),
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.action__deny")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Button, {
            isLoading: submittingDecision === "approve" && verification.isSubmitting,
            isDisabled: verification.isSubmitting,
            onClick: () => void handleApprove(),
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.confirmation.action__approve")
          }), hasOfflineAccess && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
            sx: {
              gridColumn: "span 2"
            },
            colorScheme: "secondary",
            variant: "caption",
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthConsent.offlineAccessNotice")
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
    });
  }
  if (view === "confirmation") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_10__.LoadingCardContainer, {})
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
  });
  const terminal = getTerminalContent(view);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
        gap: 6,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)(terminal.title)
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_11__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)(terminal.subtitle)
          })]
        }), terminal.canReset && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Button, {
          block: true,
          onClick: reset,
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("oauthDeviceVerification.action__tryAnotherCode")
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
  });
}
function DeviceLogo(_ref) {
  let {
    applicationName,
    logoUrl,
    showClerkLogo
  } = _ref;
  const applicationMark = logoUrl ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Image, {
    src: logoUrl,
    alt: applicationName,
    sx: {
      width: "100%",
      height: "100%",
      objectFit: "contain"
    }
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupIcon, {
    label: applicationName
  });
  if (!showClerkLogo) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroup, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupItemContainer, {
      children: applicationMark
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroup, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupItem, {
      justify: "end",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupItemContainer, {
        children: applicationMark
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupSeparator, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupItem, {
      justify: "start",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_OAuthConsent_LogoGroup_js__WEBPACK_IMPORTED_MODULE_18__.LogoGroupItemContainer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_19__.ApplicationLogo, {})
      })
    })]
  });
}
function getTerminalContent(view) {
  switch (view) {
    case "approved":
      return {
        title: "oauthDeviceVerification.status.approvedTitle",
        subtitle: "oauthDeviceVerification.status.approvedSubtitle",
        canReset: false
      };
    case "alreadyApproved":
      return {
        title: "oauthDeviceVerification.status.alreadyApprovedTitle",
        subtitle: "oauthDeviceVerification.status.alreadyApprovedSubtitle",
        canReset: false
      };
    case "denied":
      return {
        title: "oauthDeviceVerification.status.deniedTitle",
        subtitle: "oauthDeviceVerification.status.deniedSubtitle",
        canReset: false
      };
    case "alreadyDenied":
      return {
        title: "oauthDeviceVerification.status.alreadyDeniedTitle",
        subtitle: "oauthDeviceVerification.status.alreadyDeniedSubtitle",
        canReset: false
      };
    case "consumed":
      return {
        title: "oauthDeviceVerification.status.consumedTitle",
        subtitle: "oauthDeviceVerification.status.consumedSubtitle",
        canReset: false
      };
    case "expired":
      return {
        title: "oauthDeviceVerification.error.expiredTitle",
        subtitle: "oauthDeviceVerification.error.expiredSubtitle",
        canReset: false
      };
    case "rateLimited":
      return {
        title: "oauthDeviceVerification.error.rateLimitedTitle",
        subtitle: "oauthDeviceVerification.error.rateLimitedSubtitle",
        canReset: false
      };
    case "alreadyDecided":
      return {
        title: "oauthDeviceVerification.status.alreadyDecidedTitle",
        subtitle: "oauthDeviceVerification.status.alreadyDecidedSubtitle",
        canReset: false
      };
    case "error":
      return {
        title: "oauthDeviceVerification.error.genericTitle",
        subtitle: "oauthDeviceVerification.error.genericSubtitle",
        canReset: true
      };
  }
}
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_20__.withCoreUserGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_21__.withCardStateProvider)(OAuthDeviceVerificationInternal));
const OAuthDeviceVerification = () => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_22__.Flow.Root, {
  flow: "oauthDeviceVerification",
  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_22__.Flow.Part, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_23__.Switch, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_24__.Route, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(AuthenticatedRoutes, {})
      })
    })
  })
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/OAuthDeviceVerificationCodeInput.js":
/*!*******************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/OAuthDeviceVerificationCodeInput.js ***!
  \*******************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OAuthDeviceVerificationCodeInput": () => (/* binding */ OAuthDeviceVerificationCodeInput)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _primitives_hooks_useFormField_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../primitives/hooks/useFormField.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/hooks/useFormField.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/CodeControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CodeControl.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/utils.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var input_otp__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! input-otp */ "./node_modules/input-otp/dist/index.mjs");









//#region src/components/OAuthDeviceVerification/OAuthDeviceVerificationCodeInput.tsx
const USER_CODE_LENGTH = 8;
const USER_CODE_GROUP_LENGTH = 4;
function CodeGroup(_ref) {
  let {
    slots,
    hasError
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    sx: t => ({
      gap: t.space.$1x5
    }),
    hasError,
    children: slots.map((slot, index) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_3__.OTPInputSlot, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.otpCodeFieldInput,
      hasError,
      sx: t => ({
        width: t.space.$8,
        height: t.space.$8
      }),
      ...slot
    }, index))
  });
}
function OAuthDeviceVerificationCodeInput(_ref2) {
  let {
    control
  } = _ref2;
  const {
    autoFocus
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_5__.useAppearance)().parsedOptions;
  const formField = (0,_primitives_hooks_useFormField_js__WEBPACK_IMPORTED_MODULE_6__.useFormField)();
  const hasError = formField.hasError ?? false;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.otpCodeFieldInputContainer,
    sx: {
      position: "relative"
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(input_otp__WEBPACK_IMPORTED_MODULE_0__.OTPInput, {
      id: formField.id,
      name: control.name,
      autoFocus,
      autoComplete: "one-time-code",
      autoCapitalize: "characters",
      "aria-describedby": formField.feedbackMessageId || void 0,
      "aria-invalid": hasError,
      "aria-required": formField.isRequired,
      disabled: formField.isDisabled,
      inputMode: "text",
      maxLength: USER_CODE_LENGTH,
      spellCheck: false,
      textAlign: "center",
      value: control.value,
      pasteTransformer: _utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode,
      onBlur: control.onBlur,
      onFocus: control.onFocus,
      onChange: value => {
        control.clearFeedback();
        control.setValue((0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.normalizeOAuthDeviceUserCode)(value));
      },
      render: _ref3 => {
        let {
          slots
        } = _ref3;
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
          align: "center",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.otpCodeFieldInputs,
          gap: 2,
          hasError,
          justify: "center",
          role: "group",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CodeGroup, {
            slots: slots.slice(0, USER_CODE_GROUP_LENGTH),
            hasError
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
            "aria-hidden": true,
            "data-testid": "device-code-separator",
            variant: "h2",
            children: "-"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CodeGroup, {
            slots: slots.slice(USER_CODE_GROUP_LENGTH),
            hasError
          })]
        });
      }
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/utils.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthDeviceVerification/utils.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getOAuthDeviceUserCodeFromSearch": () => (/* binding */ getOAuthDeviceUserCodeFromSearch),
/* harmony export */   "isValidOAuthDeviceUserCode": () => (/* binding */ isValidOAuthDeviceUserCode),
/* harmony export */   "normalizeOAuthDeviceUserCode": () => (/* binding */ normalizeOAuthDeviceUserCode)
/* harmony export */ });
//#region src/components/OAuthDeviceVerification/utils.ts
const USER_CODE_PATTERN = /^[BCDFGHJKLMNPQRSTVWXZ]{8}$/;
const USER_CODE_SEPARATOR_PATTERN = /[-\p{White_Space}]/gu;
const canReadLocation = () => typeof window !== "undefined" && !!window.location;
function normalizeOAuthDeviceUserCode(value) {
  return value.toUpperCase().replace(USER_CODE_SEPARATOR_PATTERN, "");
}
function isValidOAuthDeviceUserCode(value) {
  return USER_CODE_PATTERN.test(normalizeOAuthDeviceUserCode(value));
}
function getOAuthDeviceUserCodeFromSearch() {
  if (!canReadLocation()) return "";
  return new URLSearchParams(window.location.search).get("user_code") ?? "";
}

//#endregion


/***/ })

}]);
//# sourceMappingURL=oauthDeviceVerification.chunk.js.map