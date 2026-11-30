"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["oauthConsent"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/oauthConsent.mjs":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/oauthConsent.mjs ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getRedirectDisplay": () => (/* binding */ getRedirectDisplay)
/* harmony export */ });
//#region src/internal/clerk-js/oauthConsent.ts
const IPV4_REGEX = /^(\d{1,3}\.){3}\d{1,3}$/;
function getRedirectDisplay(url) {
  let hostname;
  try {
    hostname = new URL(url).hostname;
  } catch {
    return "";
  }
  if (!hostname) return "";
  const host = hostname.startsWith("[") && hostname.endsWith("]") ? hostname.slice(1, -1) : hostname;
  if (IPV4_REGEX.test(host)) return host;
  if (host.includes(":")) return `[${host}]`;
  return host.split(".").slice(-2).join(".");
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/InlineAction.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/InlineAction.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InlineAction": () => (/* binding */ InlineAction)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Tooltip.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/OAuthConsent/InlineAction.tsx
function InlineAction(_ref) {
  let {
    text,
    actionText,
    onClick,
    tooltipText
  } = _ref;
  const idx = text.indexOf(actionText);
  if (idx === -1) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: text
  });
  let before = text.slice(0, idx);
  let after = text.slice(idx + actionText.length);
  let prefix = "";
  let suffix = "";
  if (before.endsWith("(")) {
    before = before.slice(0, -1);
    prefix = "(";
  }
  if (after.startsWith(")")) {
    after = after.slice(1);
    suffix = ")";
  }
  const actionContent = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_2__.Tooltip.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_2__.Tooltip.Trigger, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
        as: "span",
        role: "button",
        tabIndex: 0,
        "aria-label": tooltipText,
        variant: "caption",
        onClick,
        onKeyDown: e => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onClick();
          }
        },
        sx: t => ({
          textDecoration: "underline",
          textDecorationStyle: "dotted",
          cursor: "pointer",
          outline: "none",
          display: "inline-block",
          "&:focus-visible": {
            outline: "2px solid",
            outlineColor: t.colors.$colorRing
          }
        }),
        children: actionText
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_2__.Tooltip.Content, {
      text: tooltipText
    })]
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [before, prefix || suffix ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
      as: "span",
      sx: {
        whiteSpace: "nowrap"
      },
      children: [prefix, actionContent, suffix]
    }) : actionContent, after]
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/OAuthConsent.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/OAuthConsent.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OAuthConsent": () => (/* binding */ OAuthConsent)
/* harmony export */ });
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_OAuthConsent_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/OAuthConsent.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OAuthConsent.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _primitives_Alert_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../primitives/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/Alert.js");
/* harmony import */ var _primitives_Input_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../primitives/Input.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/Input.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Modal_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../elements/Modal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js");
/* harmony import */ var _elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/ApplicationLogo.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ApplicationLogo.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _clientIdentity_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./clientIdentity.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/clientIdentity.js");
/* harmony import */ var _InlineAction_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./InlineAction.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/InlineAction.js");
/* harmony import */ var _knownClients_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./knownClients.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/knownClients.js");
/* harmony import */ var _ListGroup_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./ListGroup.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/ListGroup.js");
/* harmony import */ var _LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./LogoGroup.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/LogoGroup.js");
/* harmony import */ var _OrgSelect_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./OrgSelect.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/OrgSelect.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/utils.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_oauthConsent__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/oauthConsent */ "./node_modules/@clerk/shared/dist/internal/clerk-js/oauthConsent.mjs");






























//#region src/components/OAuthConsent/OAuthConsent.tsx
const OFFLINE_ACCESS_SCOPE = "offline_access";
const PRIVATE_METADATA_SCOPE = "private_metadata";
const USER_ORG_READ_SCOPE = "user:org:read";
function _OAuthConsent() {
  const ctx = (0,_contexts_components_OAuthConsent_js__WEBPACK_IMPORTED_MODULE_3__.useOAuthConsentContext)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    displayConfig: {
      applicationName,
      logoImageUrl
    },
    organizationSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)();
  const [isUriModalOpen, setIsUriModalOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [selectedOrg, setSelectedOrg] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [uncheckedScopes, setUncheckedScopes] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const hasContextCallbacks = Boolean(ctx.onAllow || ctx.onDeny);
  const fromUrl = (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.getOAuthConsentFromSearch)();
  const oauthClientId = ctx.oauthClientId ?? fromUrl.oauthClientId;
  const scope = ctx.scope ?? fromUrl.scope;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setUncheckedScopes([]);
  }, [oauthClientId, scope]);
  const redirectUri = ctx.redirectUrl ?? (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.getRedirectUriFromSearch)();
  const {
    data,
    isLoading,
    error
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useOAuthConsent)({
    oauthClientId,
    scope,
    redirectUri: redirectUri || void 0,
    enabled: !hasContextCallbacks
  });
  const mappedHookScopes = data?.scopes?.map(s => ({
    scope: s.scope,
    description: s.description,
    requires_consent: s.requiresConsent
  }));
  const scopes = ctx.scopes ?? mappedHookScopes ?? [];
  const selectedScopes = scopes.filter(item => !uncheckedScopes.includes(item.scope));
  const selectedScope = selectedScopes.map(item => item.scope).join(" ") || OFFLINE_ACCESS_SCOPE;
  const oauthApplicationName = ctx.oauthApplicationName ?? data?.oauthApplicationName ?? "";
  const oauthApplicationLogoUrl = ctx.oauthApplicationLogoUrl ?? data?.oauthApplicationLogoUrl;
  const oauthApplicationUrl = ctx.oauthApplicationUrl ?? data?.oauthApplicationUrl;
  const redirectUrl = ctx.redirectUrl ?? redirectUri;
  const orgSelectionEnabled = !!(selectedScopes.some(s => s.scope === USER_ORG_READ_SCOPE) && organizationSettings.enabled);
  const orgOptions = orgSelectionEnabled ? (user?.organizationMemberships ?? []).map(m => ({
    value: m.organization.id,
    label: m.organization.name,
    logoUrl: m.organization.imageUrl
  })) : [];
  const lastActiveOrgId = clerk.session?.lastActiveOrganizationId;
  const defaultOrg = orgOptions.find(o => o.value === lastActiveOrgId)?.value ?? orgOptions[0]?.value ?? null;
  const effectiveOrg = selectedOrg ?? defaultOrg;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_6__.useLocalizations)();
  const domainAction = data?.redirectDomain ?? (0,_clerk_shared_internal_clerk_js_oauthConsent__WEBPACK_IMPORTED_MODULE_2__.getRedirectDisplay)(redirectUrl);
  const viewFullUrlText = t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.viewFullUrl"));
  const knownClient = oauthApplicationLogoUrl ? void 0 : (0,_knownClients_js__WEBPACK_IMPORTED_MODULE_8__.getKnownOAuthClient)(domainAction);
  const clientIdentityNotice = (0,_clientIdentity_js__WEBPACK_IMPORTED_MODULE_9__.getClientIdentityNotice)(data?.clientRegistration, data?.clientMetadataHost, oauthApplicationName || applicationName);
  if (!hasContextCallbacks) {
    const errorMessage = !oauthClientId ? "The client ID is missing." : !redirectUrl ? "The redirect URI is missing." : error ? error.message ?? "Failed to load consent information." : void 0;
    if (errorMessage) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Alert, {
          children: errorMessage
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Footer, {})]
    });
    if (isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_12__.LoadingCardContainer, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Footer, {})]
    });
  }
  const actionUrl = clerk.oauthApplication.buildConsentActionUrl({
    clientId: oauthClientId
  });
  const forwardedParams = (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.getForwardedParams)().filter(_ref => {
    let [key] = _ref;
    return !["scope", "organization_id", "consented"].includes(key);
  });
  const handleSubmit = e => {
    if (!hasContextCallbacks) return;
    e.preventDefault();
    if (e.nativeEvent.submitter?.value === "true") ctx.onAllow?.();else ctx.onDeny?.();
  };
  const primaryIdentifier = user?.primaryEmailAddress?.emailAddress || user?.primaryPhoneNumber?.phoneNumber;
  const displayedScopes = scopes.map(item => ({
    ...item,
    description: item.scope === PRIVATE_METADATA_SCOPE ? t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.scopeList.privateMetadata", {
      applicationName
    })) : item.description
  }));
  const hasOfflineAccess = scopes.some(item => item.scope === OFFLINE_ACCESS_SCOPE);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)("form", {
      method: "POST",
      action: actionUrl,
      onSubmit: handleSubmit,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Root, {
            children: [oauthApplicationLogoUrl && logoImageUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroup, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItem, {
                justify: "end",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_15__.ApplicationLogo, {
                    src: oauthApplicationLogoUrl,
                    alt: oauthApplicationName,
                    href: oauthApplicationUrl,
                    isExternal: true
                  })
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupSeparator, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItem, {
                justify: "start",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_15__.ApplicationLogo, {})
                })
              })]
            }), oauthApplicationLogoUrl && !logoImageUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroup, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Box, {
                sx: {
                  position: "relative"
                },
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_15__.ApplicationLogo, {
                    src: oauthApplicationLogoUrl,
                    alt: oauthApplicationName,
                    href: oauthApplicationUrl,
                    isExternal: true
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  size: "sm",
                  sx: t => ({
                    position: "absolute",
                    bottom: `calc(${t.space.$2x5} * -1)`,
                    insetInlineEnd: `calc(${t.space.$2x5} * -1)`
                  }),
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupIcon, {})
                })]
              })
            }), !oauthApplicationLogoUrl && logoImageUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroup, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItem, {
                justify: "end",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupIcon, {
                    icon: knownClient?.icon,
                    iconSx: knownClient?.iconSx,
                    label: knownClient?.name
                  })
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupSeparator, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItem, {
                justify: "start",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_ApplicationLogo_js__WEBPACK_IMPORTED_MODULE_15__.ApplicationLogo, {})
                })
              })]
            }), !oauthApplicationLogoUrl && !logoImageUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroup, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupItemContainer, {
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_LogoGroup_js__WEBPACK_IMPORTED_MODULE_14__.LogoGroupIcon, {
                  icon: knownClient?.icon,
                  iconSx: knownClient?.iconSx,
                  label: knownClient?.name
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Title, {
              localizationKey: oauthApplicationName
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Subtitle, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.subtitle", {
                applicationName,
                identifier: primaryIdentifier || ""
              })
            })]
          }), orgSelectionEnabled && orgOptions.length > 0 && effectiveOrg && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_OrgSelect_js__WEBPACK_IMPORTED_MODULE_17__.OrgSelect, {
            options: orgOptions,
            value: effectiveOrg,
            onChange: setSelectedOrg
          }), displayedScopes.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_ListGroup_js__WEBPACK_IMPORTED_MODULE_18__.ListGroup, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_ListGroup_js__WEBPACK_IMPORTED_MODULE_18__.ListGroupHeader, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_ListGroup_js__WEBPACK_IMPORTED_MODULE_18__.ListGroupHeaderTitle, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.scopeList.title", {
                  applicationName: oauthApplicationName
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_ListGroup_js__WEBPACK_IMPORTED_MODULE_18__.ListGroupContent, {
              children: displayedScopes.map(item => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_ListGroup_js__WEBPACK_IMPORTED_MODULE_18__.ListGroupCheckboxItem, {
                value: item.scope,
                checked: !uncheckedScopes.includes(item.scope),
                isDisabled: hasContextCallbacks || item.scope === OFFLINE_ACCESS_SCOPE,
                onChange: e => {
                  const checked = e.target.checked;
                  setUncheckedScopes(previous => checked ? previous.filter(scope => scope !== item.scope) : [...previous, item.scope]);
                },
                children: item.description || item.scope || ""
              }, item.scope))
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_primitives_Alert_js__WEBPACK_IMPORTED_MODULE_19__.Alert, {
            colorScheme: "warning",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Text, {
              colorScheme: "warning",
              variant: "caption",
              children: [clientIdentityNotice && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.Fragment, {
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Text, {
                  elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_20__.descriptors.oauthConsentClientIdentity,
                  as: "span",
                  colorScheme: "warning",
                  variant: "caption",
                  sx: t => ({
                    fontWeight: t.fontWeights.$semibold
                  }),
                  localizationKey: clientIdentityNotice
                }), " "]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_InlineAction_js__WEBPACK_IMPORTED_MODULE_21__.InlineAction, {
                text: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.warning", {
                  applicationName: oauthApplicationName || applicationName,
                  domainAction
                })),
                actionText: domainAction,
                onClick: () => setIsUriModalOpen(true),
                tooltipText: viewFullUrlText
              })]
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Grid, {
            columns: 2,
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Button, {
              type: "submit",
              name: "consented",
              value: "false",
              colorScheme: "secondary",
              variant: "outline",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.action__deny")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Button, {
              type: "submit",
              name: "consented",
              value: "true",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.action__allow")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Text, {
              sx: {
                gridColumn: "span 2"
              },
              colorScheme: "secondary",
              variant: "caption",
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_InlineAction_js__WEBPACK_IMPORTED_MODULE_21__.InlineAction, {
                text: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.redirectNotice", {
                  domainAction
                })),
                actionText: domainAction,
                onClick: () => setIsUriModalOpen(true),
                tooltipText: viewFullUrlText
              }), hasOfflineAccess && t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.offlineAccessNotice"))]
            })]
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Footer, {})]
      }), !hasContextCallbacks && forwardedParams.map(_ref2 => {
        let [key, value] = _ref2;
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
          type: "hidden",
          name: key,
          value
        }, key);
      }), !hasContextCallbacks && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
        type: "hidden",
        name: "scope",
        value: selectedScope
      }), !hasContextCallbacks && orgSelectionEnabled && effectiveOrg && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
        type: "hidden",
        name: "organization_id",
        value: effectiveOrg
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(RedirectUriModal, {
      isOpen: isUriModalOpen,
      onOpen: () => setIsUriModalOpen(true),
      onClose: () => setIsUriModalOpen(false),
      redirectUri: redirectUrl,
      oauthApplicationName
    })]
  });
}
function RedirectUriModal(_ref3) {
  let {
    onOpen,
    onClose,
    isOpen,
    redirectUri,
    oauthApplicationName
  } = _ref3;
  if (!isOpen) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Modal_js__WEBPACK_IMPORTED_MODULE_22__.Modal, {
    handleOpen: onOpen,
    handleClose: onClose,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.redirectUriModal.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_13__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("oauthConsent.redirectUriModal.subtitle", {
              applicationName: oauthApplicationName
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_primitives_Input_js__WEBPACK_IMPORTED_MODULE_23__.Textarea, {
          style: {
            maxHeight: "none"
          },
          cols: 50,
          rows: 6,
          defaultValue: redirectUri,
          readOnly: true
        })]
      })
    })
  });
}
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_24__.withCoreUserGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_25__.withCardStateProvider)(_OAuthConsent));
const OAuthConsentInternal = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_26__.Flow.Root, {
    flow: "oauthConsent",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_26__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_27__.Switch, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_28__.Route, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(AuthenticatedRoutes, {})
        })
      })
    })
  });
};
const OAuthConsent = OAuthConsentInternal;

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/claude.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/claude.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgClaude)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/components/OAuthConsent/claude.svg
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
var SvgClaude = function SvgClaude(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#d97757",
    d: "m4.714 15.956 4.718-2.648.079-.23-.08-.128h-.23l-.79-.048-2.695-.073-2.337-.097-2.265-.122-.57-.121-.535-.704.055-.353.48-.321.685.06 1.518.104 2.277.157 1.651.098 2.447.255h.389l.054-.158-.133-.097-.103-.098-2.356-1.596-2.55-1.688-1.336-.972-.722-.491L2 6.223l-.158-1.008.656-.722.88.06.224.061.893.686 1.906 1.476 2.49 1.833.364.304.146-.104.018-.072-.164-.274-1.354-2.446-1.445-2.49-.644-1.032-.17-.619a3 3 0 0 1-.103-.729L6.287.133 6.7 0l.995.134.42.364.619 1.415L9.735 4.14l1.555 3.03.455.898.243.832.09.255h.159V9.01l.127-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.583.28.48.685-.067.444-.286 1.851-.558 2.903-.365 1.942h.213l.243-.242.983-1.306 1.652-2.064.728-.82.85-.904.547-.431h1.032l.759 1.129-.34 1.166-1.063 1.347-.88 1.142-1.263 1.7-.79 1.36.074.11.188-.02 2.853-.606 1.542-.28 1.84-.315.832.388.09.395-.327.807-1.967.486-2.307.462-3.436.813-.043.03.049.061 1.548.146.662.036h1.62l3.018.225.79.522.473.638-.08.485-1.213.62-1.64-.389-3.825-.91-1.31-.329h-.183v.11l1.093 1.068 2.003 1.81 2.508 2.33.127.578-.321.455-.34-.049-2.204-1.657-.85-.747-1.925-1.62h-.127v.17l.443.649 2.343 3.521.122 1.08-.17.353-.607.213-.668-.122-1.372-1.924-1.415-2.168-1.141-1.943-.14.08-.674 7.254-.316.37-.728.28-.607-.461-.322-.747.322-1.476.388-1.924.316-1.53.285-1.9.17-.632-.012-.042-.14.018-1.432 1.967-2.18 2.945-1.724 1.845-.413.164-.716-.37.066-.662.401-.589 2.386-3.036 1.439-1.882.929-1.086-.006-.158h-.055L4.138 18.56l-1.13.146-.485-.456.06-.746.231-.243 1.907-1.312Z"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/clientIdentity.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/clientIdentity.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getClientIdentityNotice": () => (/* binding */ getClientIdentityNotice)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");


//#region src/components/OAuthConsent/clientIdentity.ts
function getClientIdentityNotice(registration, metadataHost, applicationName) {
  switch (registration) {
    case void 0:
    case "preregistered":
      return null;
    case "dynamic":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("oauthConsent.clientIdentity.dynamic", {
        applicationName
      });
    case "metadata_document":
      if (!metadataHost) return null;
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)("oauthConsent.clientIdentity.metadataDocument", {
        metadataHost
      });
    default:
      return null;
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/knownClients.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/knownClients.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getKnownOAuthClient": () => (/* binding */ getKnownOAuthClient)
/* harmony export */ });
/* harmony import */ var _claude_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./claude.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/claude.js");
/* harmony import */ var _openai_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./openai.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/openai.js");



//#region src/components/OAuthConsent/knownClients.ts
const KNOWN_OAUTH_CLIENTS = [{
  name: "Claude",
  icon: _claude_js__WEBPACK_IMPORTED_MODULE_0__["default"],
  domains: ["claude.ai", "claude.com", "anthropic.com"]
}, {
  name: "ChatGPT",
  icon: _openai_js__WEBPACK_IMPORTED_MODULE_1__["default"],
  iconSx: t => ({
    color: t.colors.$colorForeground
  }),
  domains: ["chatgpt.com", "openai.com"]
}];
/**
* Resolves a known OAuth client from its registrable redirect domain, or
* `undefined` when the domain is empty or unrecognized.
*/
function getKnownOAuthClient(domain) {
  if (!domain) return;
  const normalized = domain.trim().toLowerCase();
  return KNOWN_OAUTH_CLIENTS.find(client => client.domains.includes(normalized));
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/openai.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/openai.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgOpenai)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/components/OAuthConsent/openai.svg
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
var SvgOpenai = function SvgOpenai(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "180 180 356 356"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "currentColor",
    d: "M508.749 317.399c8.028-30.085.242-63.515-23.36-87.117-23.601-23.601-57.029-31.387-87.116-23.359-22.042-21.995-54.883-31.967-87.125-23.327-32.242 8.638-55.698 33.696-63.788 63.765-30.069 8.09-55.127 31.549-63.765 63.788-8.638 32.242 1.332 65.083 23.329 87.125-8.028 30.085-.241 63.515 23.36 87.117 23.601 23.601 57.029 31.388 87.117 23.359 22.041 21.995 54.885 31.967 87.124 23.329 32.242-8.638 55.698-33.695 63.788-63.764 30.07-8.091 55.127-31.549 63.765-63.789s-1.331-65.083-23.329-87.124zm-37.85-72.623c15.993 15.994 22.589 37.825 19.788 58.636l-75.11-43.366a10.23 10.23 0 0 0-10.232 0l-87.944 50.774v-33.294a6.59 6.59 0 0 1 3.275-5.689l66.968-38.663c26.534-14.821 60.702-10.951 83.257 11.602zm-113.062 66.368 40.438 23.347v46.694l-40.438 23.347-40.439-23.347v-46.694zm-93.061-41.451c.431-30.388 20.868-58.044 51.677-66.3 21.847-5.853 44.052-.649 60.674 12.18l-75.113 43.364a10.23 10.23 0 0 0-5.116 8.861v101.548l-28.833-16.647a6.59 6.59 0 0 1-3.289-5.682v-77.326zm-61.385 46.761c5.853-21.846 21.463-38.476 40.885-46.455v86.731c0 3.654 1.95 7.033 5.116 8.861l87.945 50.774-28.834 16.648a6.59 6.59 0 0 1-6.564.007l-66.968-38.663c-26.103-15.568-39.833-47.096-31.58-77.903M244.775 470.9c-15.994-15.994-22.589-37.825-19.789-58.636l75.11 43.366a10.24 10.24 0 0 0 10.232 0l87.945-50.774v33.293a6.59 6.59 0 0 1-3.276 5.69l-66.968 38.663c-26.534 14.82-60.702 10.95-83.257-11.602zm206.122-24.918c-.431 30.389-20.868 58.045-51.677 66.301-21.847 5.853-44.052.649-60.673-12.181l75.112-43.364a10.23 10.23 0 0 0 5.116-8.861V346.329l28.834 16.648a6.59 6.59 0 0 1 3.288 5.682v77.326zm61.385-46.761c-5.853 21.847-21.463 38.476-40.885 46.455v-86.73a10.23 10.23 0 0 0-5.116-8.861l-87.945-50.774 28.834-16.648a6.59 6.59 0 0 1 6.564-.008l66.968 38.663c26.103 15.569 39.834 47.097 31.58 77.903"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/utils.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/OAuthConsent/utils.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getForwardedParams": () => (/* binding */ getForwardedParams),
/* harmony export */   "getOAuthConsentFromSearch": () => (/* binding */ getOAuthConsentFromSearch),
/* harmony export */   "getRedirectUriFromSearch": () => (/* binding */ getRedirectUriFromSearch)
/* harmony export */ });
//#region src/components/OAuthConsent/utils.ts
const canReadLocation = () => typeof window !== "undefined" && !!window.location;
function getRedirectUriFromSearch() {
  if (!canReadLocation()) return "";
  return new URL(window.location.href).searchParams.get("redirect_uri") ?? "";
}
function getOAuthConsentFromSearch() {
  if (!canReadLocation()) return {
    oauthClientId: ""
  };
  const sp = new URLSearchParams(window.location.search);
  const oauthClientId = sp.get("client_id") ?? "";
  const scope = sp.get("scope") ?? void 0;
  return scope !== void 0 ? {
    oauthClientId,
    scope
  } : {
    oauthClientId
  };
}
function getForwardedParams() {
  if (!canReadLocation()) return [];
  return Array.from(new URLSearchParams(window.location.search).entries());
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OAuthConsent.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/OAuthConsent.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OAuthConsentContext": () => (/* binding */ OAuthConsentContext),
/* harmony export */   "useOAuthConsentContext": () => (/* binding */ useOAuthConsentContext)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/contexts/components/OAuthConsent.ts
const OAuthConsentContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useOAuthConsentContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(OAuthConsentContext);
  if (context === null) throw new Error("Clerk: useOAuthConsentContext called outside of the mounted OAuthConsent component.");
  return context;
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


/***/ })

}]);
//# sourceMappingURL=oauthConsent.chunk.js.map