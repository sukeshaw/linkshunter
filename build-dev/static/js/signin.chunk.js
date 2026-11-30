"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["signin"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getEnterpriseConnectionFactors": () => (/* binding */ getEnterpriseConnectionFactors),
/* harmony export */   "hasMultipleEnterpriseConnections": () => (/* binding */ hasMultipleEnterpriseConnections)
/* harmony export */ });
//#region src/internal/clerk-js/enterpriseSSOFactors.ts
function getEnterpriseConnectionFactors(factors) {
  return (factors ?? []).filter(factor => factor.strategy === "enterprise_sso" && "enterpriseConnectionId" in factor && "enterpriseConnectionName" in factor);
}
function hasMultipleEnterpriseConnections(factors) {
  return getEnterpriseConnectionFactors(factors).length > 1;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/localStorage.mjs":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/localStorage.mjs ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CLERK_ENVIRONMENT_STORAGE_ENTRY": () => (/* binding */ CLERK_ENVIRONMENT_STORAGE_ENTRY),
/* harmony export */   "PASSWORD_CONFIRMATION_ERROR_STORAGE_ENTRY": () => (/* binding */ PASSWORD_CONFIRMATION_ERROR_STORAGE_ENTRY),
/* harmony export */   "SafeLocalStorage": () => (/* binding */ SafeLocalStorage)
/* harmony export */ });
//#region src/internal/clerk-js/localStorage.ts
const CLERK_PREFIX = "__clerk_";
const CLERK_ENVIRONMENT_STORAGE_ENTRY = "environment";
const PASSWORD_CONFIRMATION_ERROR_STORAGE_ENTRY = "password_confirmation_error";
const serialize = JSON.stringify;
const parse = JSON.parse;
/**
* Safe wrapper around localStorage that automatically prefixes keys with 'clerk_'
* and handles potential errors and entry expiration
*/
var SafeLocalStorage = class {
  static _key(key) {
    return `${CLERK_PREFIX}${key}`;
  }
  static isExpired(entry) {
    return !!entry.exp && Date.now() > entry.exp;
  }
  static setItem(key, value, expiresInMs) {
    try {
      const entry = {
        value,
        ...(expiresInMs && {
          exp: Date.now() + expiresInMs
        })
      };
      window.localStorage.setItem(this._key(key), serialize(entry));
    } catch {}
  }
  static getItem(key, defaultValue) {
    try {
      const item = window.localStorage.getItem(this._key(key));
      if (!item) return defaultValue;
      const entry = parse(item);
      if (!entry) return defaultValue;
      if (this.isExpired(entry)) {
        this.removeItem(key);
        return defaultValue;
      }
      return entry?.value ?? defaultValue;
    } catch {
      return defaultValue;
    }
  }
  static removeItem(key) {
    try {
      window.localStorage.removeItem(this._key(key));
    } catch {}
  }
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/navigateToNextStepSignUp.mjs":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/navigateToNextStepSignUp.mjs ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "navigateToNextStepSignUp": () => (/* binding */ navigateToNextStepSignUp)
/* harmony export */ });
/* harmony import */ var _completeSignUpFlow_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./completeSignUpFlow.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/completeSignUpFlow.mjs");


//#region src/internal/clerk-js/navigateToNextStepSignUp.ts
/**
* Routes a sign-up that's still in `missing_requirements` to the appropriate
* next step:
*
* - If the sign-up is protect-gated, go to the protect-check challenge.
* - Otherwise, if `enterpriseConnectionsUrl` is set and `enterprise_sso` is
*   missing, go to the enterprise connection chooser.
* - Otherwise, if there are missing fields, go straight to the continue page so
*   the user can fill them in.
* - Otherwise, hand off to `completeSignUpFlow` which routes unverified email
*   or phone identifications to their respective verify pages.
*
* Used by both the OAuth callback handler and the sign-in `signUpIfMissing`
* transfer flow so they stay in lockstep.
*
* @internal
*/
const navigateToNextStepSignUp = _ref => {
  let {
    signUp,
    continueSignUpUrl,
    verifyEmailAddressUrl,
    verifyPhoneNumberUrl,
    signUpProtectCheckUrl,
    enterpriseConnectionsUrl,
    navigate
  } = _ref;
  if (signUp.protectCheck || signUp.missingFields.includes("protect_check")) return navigate(signUpProtectCheckUrl);
  if (enterpriseConnectionsUrl && signUp.missingFields.includes("enterprise_sso")) return navigate(enterpriseConnectionsUrl);
  if (signUp.missingFields.length) return navigate(continueSignUpUrl);
  return (0,_completeSignUpFlow_mjs__WEBPACK_IMPORTED_MODULE_0__.completeSignUpFlow)({
    signUp,
    verifyEmailPath: verifyEmailAddressUrl,
    verifyPhonePath: verifyPhoneNumberUrl,
    protectCheckPath: signUpProtectCheckUrl,
    navigate
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/AlternativeMethods.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/AlternativeMethods.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlternativeMethods": () => (/* binding */ AlternativeMethods)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_envelope_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../icons/envelope.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/envelope.js");
/* harmony import */ var _icons_fingerprint_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../icons/fingerprint.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/fingerprint.js");
/* harmony import */ var _icons_link_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../icons/link.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/link.js");
/* harmony import */ var _icons_lock_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../icons/lock.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/lock.js");
/* harmony import */ var _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../icons/lock-arrow.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/lock-arrow.js");
/* harmony import */ var _icons_speech_bubble_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../icons/speech-bubble.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/speech-bubble.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Divider_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Divider.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Divider.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/ArrowBlockButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ArrowBlockButton.js");
/* harmony import */ var _utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../utils/formatSafeIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js");
/* harmony import */ var _elements_BackLink_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/BackLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/BackLink.js");
/* harmony import */ var _hooks_useAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useAlternativeStrategies.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useAlternativeStrategies.js");
/* harmony import */ var _SignInSocialButtons_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./SignInSocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSocialButtons.js");
/* harmony import */ var _useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./useResetPasswordFactor.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useResetPasswordFactor.js");
/* harmony import */ var _withHavingTrouble_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./withHavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/withHavingTrouble.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

























//#region src/components/SignIn/AlternativeMethods.tsx
const AlternativeMethods = props => {
  return (0,_withHavingTrouble_js__WEBPACK_IMPORTED_MODULE_1__.withHavingTrouble)(AlternativeMethodsList, {
    ...props
  });
};
const AlternativeMethodsList = props => {
  const {
    onBackLinkClick,
    onHavingTroubleClick,
    onFactorSelected,
    mode = "default"
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const resetPasswordFactor = (0,_useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_3__.useResetPasswordFactor)();
  const {
    supportedFirstFactors
  } = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__.useCoreSignIn)();
  const {
    firstPartyFactors,
    hasAnyStrategy
  } = (0,_hooks_useAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_5__.useAlternativeStrategies)({
    filterOutFactor: props?.currentFactor,
    supportedFirstFactors
  });
  const flowPart = determineFlowPart(mode);
  const cardTitleKey = determineTitle(mode);
  const isReset = determineIsReset(mode);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Part, {
    part: flowPart,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Title, {
            localizationKey: cardTitleKey
          }), !isReset && mode !== "passwordCompromised" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.main,
          gap: 6,
          children: [isReset && resetPasswordFactor && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Button, {
            localizationKey: getButtonLabel(resetPasswordFactor),
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.alternativeMethodsBlockButton,
            isDisabled: card.isLoading,
            onClick: () => {
              card.setError(void 0);
              onFactorSelected(resetPasswordFactor);
            }
          }), isReset && hasAnyStrategy && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Divider_js__WEBPACK_IMPORTED_MODULE_13__.Divider, {
            dividerText: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.forgotPasswordAlternativeMethods.label__alternativeMethods")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Col, {
            gap: 4,
            children: [hasAnyStrategy && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.alternativeMethods,
              direction: "col",
              gap: 2,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SignInSocialButtons_js__WEBPACK_IMPORTED_MODULE_14__.SignInSocialButtons, {
                enableWeb3Providers: true,
                enableOAuthProviders: true,
                enableAlternativePhoneCodeProviders: false
              }), firstPartyFactors && firstPartyFactors.map((factor, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_15__.ArrowBlockButton, {
                leftIcon: getButtonIcon(factor),
                textLocalizationKey: getButtonLabel(factor),
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.alternativeMethodsBlockButton,
                textElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.alternativeMethodsBlockButtonText,
                arrowElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.alternativeMethodsBlockButtonArrow,
                textVariant: "buttonLarge",
                isDisabled: card.isLoading,
                onClick: () => {
                  card.setError(void 0);
                  onFactorSelected(factor);
                }
              }, i))]
            }), onBackLinkClick && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_BackLink_js__WEBPACK_IMPORTED_MODULE_16__.BackLink, {
              boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.backRow,
              linkElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.backLink,
              onClick: onBackLinkClick
            })]
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Action, {
          elementId: "havingTrouble",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.actionLink"),
            onClick: onHavingTroubleClick
          })]
        })
      })]
    })
  });
};
function getButtonLabel(factor) {
  switch (factor.strategy) {
    case "email_link":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.blockButton__emailLink", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_17__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "email_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.blockButton__emailCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_17__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "phone_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.blockButton__phoneCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_17__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "password":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.blockButton__password");
    case "passkey":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.blockButton__passkey");
    case "reset_password_email_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.forgotPasswordAlternativeMethods.blockButton__resetPassword");
    case "reset_password_phone_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.forgotPasswordAlternativeMethods.blockButton__resetPassword");
    default:
      throw new Error(`Invalid sign in strategy: "${factor.strategy}"`);
  }
}
function getButtonIcon(factor) {
  return {
    email_link: _icons_link_js__WEBPACK_IMPORTED_MODULE_18__["default"],
    email_code: _icons_envelope_js__WEBPACK_IMPORTED_MODULE_19__["default"],
    phone_code: _icons_speech_bubble_js__WEBPACK_IMPORTED_MODULE_20__["default"],
    reset_password_email_code: _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__["default"],
    reset_password_phone_code: _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__["default"],
    password: _icons_lock_js__WEBPACK_IMPORTED_MODULE_22__["default"],
    passkey: _icons_fingerprint_js__WEBPACK_IMPORTED_MODULE_23__["default"]
  }[factor.strategy];
}
function determineFlowPart(mode) {
  switch (mode) {
    case "forgot":
      return "forgotPasswordMethods";
    case "pwned":
      return "passwordPwnedMethods";
    case "passwordCompromised":
      return "passwordCompromisedMethods";
    default:
      return "alternativeMethods";
  }
}
function determineTitle(mode) {
  switch (mode) {
    case "forgot":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.forgotPasswordAlternativeMethods.title");
    case "pwned":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.passwordPwned.title");
    case "passwordCompromised":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.passwordCompromised.title");
    default:
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.alternativeMethods.title");
  }
}
function determineIsReset(mode) {
  switch (mode) {
    case "forgot":
    case "pwned":
      return true;
    case "passwordCompromised":
      return false;
    default:
      return false;
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPassword.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPassword.js ***!
  \*******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ResetPassword": () => (/* binding */ ResetPassword)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../hooks/usePassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePassword.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





















//#region src/components/SignIn/ResetPassword.tsx
const ResetPasswordInternal = () => {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__.useCoreSignIn)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_5__.useSupportEmail)();
  const {
    userSettings: {
      passwordSettings
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__.useEnvironment)();
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_7__.useLocalizations)();
  const requiresNewPassword = signIn.status === "needs_new_password" && signIn.firstFactorVerification.strategy !== "reset_password_email_code" && signIn.firstFactorVerification.strategy !== "reset_password_phone_code";
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    if (requiresNewPassword) card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signIn.resetPassword.requiredMessage")));
  }, []);
  const passwordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__.useFormControl)("password", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("formFieldLabel__newPassword"),
    isRequired: true,
    validatePassword: true,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_10__.createPasswordError)(errors, {
      t,
      locale,
      passwordSettings
    })
  });
  const confirmField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__.useFormControl)("confirmPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("formFieldLabel__confirmPassword"),
    isRequired: true
  });
  const sessionsField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__.useFormControl)("signOutOfOtherSessions", "", {
    type: "checkbox",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("formFieldLabel__signOutOfOtherSessions"),
    defaultChecked: true
  });
  const {
    setConfirmPasswordFeedback,
    isPasswordMatch
  } = (0,_hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_11__.useConfirmPassword)({
    passwordField,
    confirmPasswordField: confirmField
  });
  const canSubmit = isPasswordMatch;
  const validateForm = () => {
    if (passwordField.value) setConfirmPasswordFeedback(confirmField.value);
  };
  const resetPassword = async () => {
    if (!canSubmit) return;
    passwordField.clearFeedback();
    confirmField.clearFeedback();
    try {
      const res = await signIn.resetPassword({
        password: passwordField.value,
        signOutOfOtherSessions: sessionsField.checked
      });
      const {
        status,
        createdSessionId
      } = res;
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (status) {
        case "complete":
          if (createdSessionId) {
            const queryParams = new URLSearchParams();
            queryParams.set("createdSessionId", createdSessionId);
            return navigate(`../reset-password-success?${queryParams.toString()}`);
          }
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidFAPIResponse)(status, supportEmail));
        case "needs_second_factor":
          return navigate("../factor-two");
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidFAPIResponse)(status, supportEmail));
      }
    } catch (e) {
      return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__.handleError)(e, [passwordField, confirmField], card.setError);
    }
  };
  const goBack = () => {
    return navigate("../");
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Root, {
        showLogo: true,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signIn.resetPassword.title")
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__.descriptors.main,
        gap: 8,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.Root, {
          onSubmit: resetPassword,
          onBlur: validateForm,
          gap: 8,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
            gap: 6,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("input", {
              readOnly: true,
              "data-testid": "hidden-identifier",
              id: "identifier-field",
              name: "identifier",
              value: signIn.identifier || "",
              style: {
                display: "none"
              }
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
              elementId: passwordField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.PasswordInput, {
                ...passwordField.props,
                isRequired: true,
                autoFocus: true,
                autoComplete: "new-password"
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
              elementId: confirmField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.PasswordInput, {
                ...confirmField.props,
                onChange: e => {
                  if (e.target.value) setConfirmPasswordFeedback(e.target.value);
                  return confirmField.props.onChange(e);
                },
                autoComplete: "new-password"
              })
            }), !requiresNewPassword && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
              elementId: sessionsField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.Checkbox, {
                ...sessionsField.props
              })
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.SubmitButton, {
              isDisabled: !canSubmit,
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signIn.resetPassword.formButtonPrimary")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Action, {
              elementId: "alternativeMethods",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.ActionLink, {
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__.descriptors.backLink,
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("backButton"),
                onClick: goBack
              })
            })]
          })]
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Footer, {})]
  });
};
const ResetPassword = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(ResetPasswordInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPasswordSuccess.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPasswordSuccess.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ResetPasswordSuccess": () => (/* binding */ ResetPasswordSuccess)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _primitives_Flex_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../primitives/Flex.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/Flex.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _hooks_useSetSessionWithTimeout_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useSetSessionWithTimeout.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSetSessionWithTimeout.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/SignIn/ResetPasswordSuccess.tsx
const ResetPasswordSuccessInternal = () => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  (0,_hooks_useSetSessionWithTimeout_js__WEBPACK_IMPORTED_MODULE_1__.useSetSessionWithTimeout)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Root, {
        showLogo: true,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signIn.resetPassword.title")
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.main,
        gap: 8,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Text, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signIn.resetPassword.successMessage")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_primitives_Flex_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          direction: "row",
          center: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_6__.Spinner, {
            size: "xl",
            colorScheme: "primary",
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.spinner
          })
        })]
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Footer, {})]
  });
};
const ResetPasswordSuccess = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(ResetPasswordSuccessInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAccountSwitcher.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAccountSwitcher.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInAccountSwitcher": () => (/* binding */ SignInAccountSwitcher)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_add_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../icons/add.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/add.js");
/* harmony import */ var _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../icons/arrow-right.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/SignOut.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _elements_Actions_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Actions.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Actions.js");
/* harmony import */ var _elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/PreviewButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/PreviewButton.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _UserButton_SessionActions_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../UserButton/SessionActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/SessionActions.js");
/* harmony import */ var _UserButton_useMultisessionActions_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../UserButton/useMultisessionActions.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserButton/useMultisessionActions.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




















//#region src/components/SignIn/SignInAccountSwitcher.tsx
const SignInAccountSwitcherInternal = () => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  const {
    userProfileUrl
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().displayConfig;
  const {
    afterSignInUrl,
    path: signInPath,
    signInUrl,
    taskUrl
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__.useSignInContext)();
  const {
    afterSignOutUrl,
    navigateAfterSignOut
  } = (0,_contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_3__.useSignOutContext)();
  const {
    handleSignOutAllClicked,
    handleSessionClicked,
    signedInSessions,
    handleAddAccountClicked
  } = (0,_UserButton_useMultisessionActions_js__WEBPACK_IMPORTED_MODULE_4__.useMultisessionActions)({
    taskUrl,
    afterSignOutUrl,
    navigateAfterSignOut,
    afterSwitchSessionUrl: afterSignInUrl,
    userProfileUrl,
    signInUrl: signInPath ?? signInUrl,
    user: void 0
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Part, {
    part: "accountSwitcher",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Content, {
        sx: t => ({
          padding: `${t.space.$8} ${t.space.$none} ${t.space.$none}`
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.accountSwitcher.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.accountSwitcher.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.main,
          gap: 8,
          sx: t => ({
            borderTopWidth: t.borderWidths.$normal,
            borderTopStyle: t.borderStyles.$solid,
            borderTopColor: t.colors.$borderAlpha100
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_12__.Actions, {
            children: [signedInSessions.map(s => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_PreviewButton_js__WEBPACK_IMPORTED_MODULE_13__.PreviewButton, {
              onClick: handleSessionClicked(s),
              sx: theme => ({
                height: theme.sizes.$16,
                justifyContent: "flex-start",
                borderRadius: 0
              }),
              icon: _icons_arrow_right_js__WEBPACK_IMPORTED_MODULE_14__["default"],
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_15__.UserPreview, {
                user: s.user,
                sx: {
                  width: "100%"
                }
              })
            }, s.id)), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Actions_js__WEBPACK_IMPORTED_MODULE_12__.Action, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButton,
              elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButton.setId("addAccount"),
              iconBoxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIconBox,
              iconBoxElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIconBox.setId("addAccount"),
              iconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIcon,
              iconElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIcon.setId("addAccount"),
              icon: _icons_add_js__WEBPACK_IMPORTED_MODULE_16__["default"],
              label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.accountSwitcher.action__addAccount"),
              onClick: handleAddAccountClicked,
              iconSx: t => ({
                width: t.sizes.$9,
                height: t.sizes.$6
              }),
              iconBoxSx: t => ({
                minHeight: t.sizes.$9,
                minWidth: t.sizes.$6,
                alignItems: "center"
              }),
              spinnerSize: "md"
            })]
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Footer, {
        sx: t => ({
          ">:first-of-type": {
            padding: `${t.space.$1}`,
            width: "100%"
          }
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Action, {
          sx: {
            width: "100%",
            ">:first-of-type": {
              width: "100%",
              borderBottomWidth: 0
            }
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_UserButton_SessionActions_js__WEBPACK_IMPORTED_MODULE_17__.SignOutAllActions, {
            handleSignOutAllClicked,
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButton,
            elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButton.setId("signOutAll"),
            iconBoxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIconBox,
            iconBoxElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIconBox.setId("signOutAll"),
            iconElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIcon,
            iconElementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.accountSwitcherActionButtonIcon.setId("signOutAll"),
            label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.accountSwitcher.action__signOutAll"),
            actionSx: t => ({
              padding: `${t.space.$2} ${t.space.$2}`
            })
          })
        })
      })]
    })
  });
};
const SignInAccountSwitcher = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_18__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(SignInAccountSwitcherInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAlternativePhoneCodePhoneNumberCard.js":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAlternativePhoneCodePhoneNumberCard.js ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInAlternativePhoneCodePhoneNumberCard": () => (/* binding */ SignInAlternativePhoneCodePhoneNumberCard)
/* harmony export */ });
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/CaptchaElement.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/SignIn/SignInAlternativePhoneCodePhoneNumberCard.tsx
const SignInAlternativePhoneCodePhoneNumberCard = props => {
  const {
    handleSubmit,
    phoneNumberFormState,
    onUseAnotherMethod,
    phoneCodeProvider
  } = props;
  const {
    providerToDisplayData,
    strategyToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_0__.useEnabledThirdPartyProviders)();
  const provider = phoneCodeProvider.name;
  const channel = phoneCodeProvider.channel;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const strategyData = strategyToDisplayData[channel];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Root, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Root, {
        showLogo: true,
        showDivider: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
          center: true,
          children: providerToDisplayData[channel] && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_6__.ProviderIcon, {
            id: channel,
            iconUrl: providerToDisplayData[channel].iconUrl,
            name: strategyData?.name || channel || provider,
            alt: `${strategyData?.name || channel || provider} logo`,
            size: "$7",
            sx: theme => ({
              marginBottom: theme.sizes.$6
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.start.alternativePhoneCodeProvider.title", {
            provider
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.start.alternativePhoneCodeProvider.subtitle", {
            provider
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
        direction: "col",
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.main,
        gap: 6,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.Root, {
          onSubmit: handleSubmit,
          gap: 8,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
            gap: 6,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
              elementId: "phoneNumber",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.PhoneInput, {
                ...phoneNumberFormState.props,
                label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.start.alternativePhoneCodeProvider.label", {
                  provider
                }),
                isRequired: true,
                isOptional: false,
                actionLabel: void 0,
                onActionClicked: void 0
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
            center: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_10__.CaptchaElement, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
              gap: 6,
              sx: {
                width: "100%"
              },
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.SubmitButton, {
                hasArrow: true,
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("formButtonPrimary")
              })
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
            center: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Button, {
              variant: "link",
              colorScheme: "neutral",
              onClick: onUseAnotherMethod,
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.start.alternativePhoneCodeProvider.actionLink")
            })
          })]
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInClientTrust.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInClientTrust.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInClientTrust": () => (/* binding */ SignInClientTrust)
/* harmony export */ });
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _SignInFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./SignInFactorTwoAlternativeMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoAlternativeMethods.js");
/* harmony import */ var _SignInFactorTwoEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SignInFactorTwoEmailCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailCodeCard.js");
/* harmony import */ var _SignInFactorTwoEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SignInFactorTwoEmailLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailLinkCard.js");
/* harmony import */ var _SignInFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./SignInFactorTwoPasskeyCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPasskeyCard.js");
/* harmony import */ var _SignInFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./SignInFactorTwoPhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPhoneCodeCard.js");
/* harmony import */ var _useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useSecondFactorSelection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useSecondFactorSelection.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/SignIn/SignInClientTrust.tsx
function SignInClientTrustInternal() {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__.useCoreSignIn)();
  const {
    currentFactor,
    factorAlreadyPrepared,
    handleFactorPrepare,
    selectFactor,
    showAllStrategies,
    toggleAllStrategies
  } = (0,_useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_1__.useSecondFactorSelection)(signIn.supportedSecondFactors);
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_2__.useIsWebAuthnSupported)();
  const onShowAlternativeMethodsClicked = (signIn.supportedSecondFactors?.filter(f => (0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.isOfferableSecondFactor)(f, webAuthnSupported)).length ?? 0) > 1 ? toggleAllStrategies : void 0;
  if (!currentFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_5__.LoadingCard, {});
  if (showAllStrategies) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_6__.SignInFactorTwoAlternativeMethods, {
    onBackLinkClick: toggleAllStrategies,
    onFactorSelected: selectFactor
  });
  switch (currentFactor?.strategy) {
    case "phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_7__.SignInFactorTwoPhoneCodeCard, {
        showClientTrustNotice: true,
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "email_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwoEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_8__.SignInFactorTwoEmailCodeCard, {
        showClientTrustNotice: true,
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "email_link":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwoEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_9__.SignInFactorTwoEmailLinkCard, {
        showClientTrustNotice: true,
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "passkey":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_10__.SignInFactorTwoPasskeyCard, {
        onShowAlternativeMethodsClicked
      });
    default:
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_5__.LoadingCard, {});
  }
}
const SignInClientTrust = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_11__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_11__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_12__.withCardStateProvider)(SignInClientTrustInternal)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInEmailLinkVerify.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInEmailLinkVerify.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInEmailLinkVerify": () => (/* binding */ SignInEmailLinkVerify)
/* harmony export */ });
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/EmailLinkCompleteFlowCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkCompleteFlowCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/SignIn/SignInEmailLinkVerify.tsx
/**
* The SignIn tree's email-link verify route: the tab the verification link opened in.
*
* A `transferable` verification is consumed by the polling tab, never here. The banked account
* transfer can be consumed exactly once and no signal available to this tab says whether the
* polling tab is about to do it — `verifiedAtClient` does not match on a development instance
* even when both tabs share a client. Two consumers means the loser's rejected create detaches
* the winner's sign-up server-side, so this tab only points the user back to the original.
*/
const SignInEmailLinkVerify = () => {
  const {
    afterSignInUrl
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_0__.useSignInContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_2__.SignInEmailLinkFlowComplete, {
    redirectUrlComplete: afterSignInUrl,
    redirectUrl: "../factor-two"
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOne.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOne.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOne": () => (/* binding */ SignInFactorOne)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/enterpriseSSOFactors.js");
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs");
/* harmony import */ var _elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/ErrorCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ErrorCard.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js");
/* harmony import */ var _hooks_useAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/useAlternativeStrategies.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useAlternativeStrategies.js");
/* harmony import */ var _useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./useResetPasswordFactor.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useResetPasswordFactor.js");
/* harmony import */ var _AlternativeMethods_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./AlternativeMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/AlternativeMethods.js");
/* harmony import */ var _SignInFactorOneAlternativePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./SignInFactorOneAlternativePhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativePhoneCodeCard.js");
/* harmony import */ var _SignInFactorOneEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./SignInFactorOneEmailCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailCodeCard.js");
/* harmony import */ var _SignInFactorOneEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./SignInFactorOneEmailLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailLinkCard.js");
/* harmony import */ var _SignInFactorOneEnterpriseConnections_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./SignInFactorOneEnterpriseConnections.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEnterpriseConnections.js");
/* harmony import */ var _SignInFactorOneForgotPasswordCard_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./SignInFactorOneForgotPasswordCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneForgotPasswordCard.js");
/* harmony import */ var _SignInFactorOnePasskey_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ./SignInFactorOnePasskey.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasskey.js");
/* harmony import */ var _SignInFactorOnePasswordCard_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ./SignInFactorOnePasswordCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasswordCard.js");
/* harmony import */ var _SignInFactorOnePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./SignInFactorOnePhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePhoneCodeCard.js");
/* harmony import */ var _SignInFactorOneSSOBypass_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./SignInFactorOneSSOBypass.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSSOBypass.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




























//#region src/components/SignIn/SignInFactorOne.tsx
const factorKey = factor => {
  if (!factor) return "";
  let key = factor.strategy;
  if ("emailAddressId" in factor) key += factor.emailAddressId;
  if ("phoneNumberId" in factor) key += factor.phoneNumberId;
  if ("channel" in factor) key += factor.channel;
  return key;
};
function determineAlternativeMethodsMode(showForgotPasswordStrategies, passwordErrorCode) {
  if (!showForgotPasswordStrategies) return "default";
  if (passwordErrorCode === "pwned") return "pwned";
  if (passwordErrorCode === "compromised") return "passwordCompromised";
  return "forgot";
}
function removeSignInResetPasswordIntentParam() {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  if (url.searchParams.has("__clerk_reset_password")) {
    url.searchParams.delete(_shared_js__WEBPACK_IMPORTED_MODULE_2__.SIGN_IN_RESET_PASSWORD_INTENT_PARAM);
    window.history.replaceState(window.history.state, "", url);
  }
}
function SignInFactorOneInternal() {
  const {
    __internal_setActiveInProgress
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__.useCoreSignIn)();
  const {
    preferredSignInStrategy
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)().displayConfig;
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_5__.useIsWebAuthnSupported)();
  const availableFactors = signIn.supportedFirstFactors;
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__.useRouter)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.useCardState)();
  const {
    supportedFirstFactors,
    firstFactorVerification
  } = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__.useCoreSignIn)();
  const [{
    currentFactor,
    prevCurrentFactor
  }, setFactor] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => {
    const factor = (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.determineStartingSignInFactor)(availableFactors, signIn.identifier, preferredSignInStrategy, webAuthnSupported);
    if (factor?.strategy === "phone_code" && !!firstFactorVerification.channel && firstFactorVerification.channel !== "sms") factor.channel = firstFactorVerification.channel;
    return {
      currentFactor: factor,
      prevCurrentFactor: void 0
    };
  });
  const lastPreparedFactorKeyRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(firstFactorVerification.status === "unverified" ? factorKey(currentFactor) : "");
  const {
    hasAnyStrategy
  } = (0,_hooks_useAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_9__.useAlternativeStrategies)({
    filterOutFactor: currentFactor,
    supportedFirstFactors
  });
  const ssoBypassFactor = react__WEBPACK_IMPORTED_MODULE_0__.useRef((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_10__.getSSOBypassFactor)(signIn)).current;
  const resetPasswordFactor = (0,_useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_11__.useResetPasswordFactor)();
  const resetPasswordIntent = router.queryParams[_shared_js__WEBPACK_IMPORTED_MODULE_2__.SIGN_IN_RESET_PASSWORD_INTENT_PARAM] === "true";
  const [showAllStrategies, setShowAllStrategies] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => {
    return !currentFactor || !(0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.factorHasLocalStrategy)(currentFactor) || resetPasswordIntent && !resetPasswordFactor;
  });
  const [showForgotPasswordStrategies, setShowForgotPasswordStrategies] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => resetPasswordIntent && !!resetPasswordFactor);
  const [passwordErrorCode, setPasswordErrorCode] = react__WEBPACK_IMPORTED_MODULE_0__.useState(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (__internal_setActiveInProgress) return;
    if (signIn.status === "needs_identifier" || signIn.status === null) router.navigate("../");
  }, [__internal_setActiveInProgress]);
  if (!currentFactor) return signIn.status ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_13__.ErrorCard, {
    cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("signIn.noAvailableMethods.title"),
    cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("signIn.noAvailableMethods.subtitle"),
    message: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("signIn.noAvailableMethods.message")
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__.LoadingCard, {});
  const toggleAllStrategies = hasAnyStrategy ? () => setShowAllStrategies(s => !s) : void 0;
  const toggleForgotPasswordStrategies = () => setShowForgotPasswordStrategies(s => !s);
  const handleFactorPrepare = () => {
    lastPreparedFactorKeyRef.current = factorKey(currentFactor);
  };
  const selectFactor = factor => {
    setFactor(prev => ({
      currentFactor: factor,
      prevCurrentFactor: prev.currentFactor
    }));
  };
  if (ssoBypassFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneSSOBypass_js__WEBPACK_IMPORTED_MODULE_16__.SignInFactorOneSSOBypass, {
    bypassFactor: ssoBypassFactor
  });
  /**
  * Prompt to choose between a list of enterprise connections as supported first factors
  * @experimental
  */
  if ((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_17__.hasMultipleEnterpriseConnections)(signIn.supportedFirstFactors)) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneEnterpriseConnections_js__WEBPACK_IMPORTED_MODULE_18__.SignInFactorOneEnterpriseConnections, {});
  if (showAllStrategies || showForgotPasswordStrategies) {
    const canGoBack = (0,_utils_js__WEBPACK_IMPORTED_MODULE_8__.factorHasLocalStrategy)(currentFactor) && !passwordErrorCode;
    const toggle = showAllStrategies ? toggleAllStrategies : toggleForgotPasswordStrategies;
    const leaveAlternativeMethods = () => {
      removeSignInResetPasswordIntentParam();
      toggle?.();
    };
    const backHandler = () => {
      card.setError(void 0);
      setPasswordErrorCode(null);
      leaveAlternativeMethods();
    };
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_AlternativeMethods_js__WEBPACK_IMPORTED_MODULE_19__.AlternativeMethods, {
      mode: determineAlternativeMethodsMode(showForgotPasswordStrategies, passwordErrorCode),
      onBackLinkClick: canGoBack ? backHandler : void 0,
      onFactorSelected: f => {
        selectFactor(f);
        leaveAlternativeMethods();
      },
      currentFactor
    });
  }
  if (!currentFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__.LoadingCard, {});
  switch (currentFactor?.strategy) {
    case "passkey":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOnePasskey_js__WEBPACK_IMPORTED_MODULE_20__.SignInFactorOnePasskey, {
        onFactorPrepare: handleFactorPrepare,
        onShowAlternativeMethodsClick: toggleAllStrategies
      });
    case "password":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOnePasswordCard_js__WEBPACK_IMPORTED_MODULE_21__.SignInFactorOnePasswordCard, {
        onForgotPasswordMethodClick: resetPasswordFactor ? toggleForgotPasswordStrategies : toggleAllStrategies,
        onShowAlternativeMethodsClick: toggleAllStrategies,
        onPasswordError: errorCode => {
          setPasswordErrorCode(errorCode);
          toggleForgotPasswordStrategies();
        }
      });
    case "email_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_22__.SignInFactorOneEmailCodeCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        isInitialFactor: !prevCurrentFactor,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies
      });
    case "phone_code":
      if (currentFactor.channel && currentFactor.channel !== "sms") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneAlternativePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_23__.SignInFactorOneAlternativePhoneCodeCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onChangePhoneCodeChannel: selectFactor
      });else return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOnePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_24__.SignInFactorOnePhoneCodeCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        isInitialFactor: !prevCurrentFactor,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies
      });
    case "email_link":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_25__.SignInFactorOneEmailLinkCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies
      });
    case "reset_password_phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneForgotPasswordCard_js__WEBPACK_IMPORTED_MODULE_26__.SignInFactorOneForgotPasswordCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        isInitialFactor: !prevCurrentFactor,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        onBackLinkClicked: () => {
          setFactor(prev => ({
            currentFactor: prev.prevCurrentFactor,
            prevCurrentFactor: prev.currentFactor
          }));
          toggleForgotPasswordStrategies();
        },
        cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("signIn.forgotPassword.subtitle_phone")
      });
    case "reset_password_email_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_SignInFactorOneForgotPasswordCard_js__WEBPACK_IMPORTED_MODULE_26__.SignInFactorOneForgotPasswordCard, {
        factorAlreadyPrepared: lastPreparedFactorKeyRef.current === factorKey(currentFactor),
        isInitialFactor: !prevCurrentFactor,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        onBackLinkClicked: () => {
          setFactor(prev => ({
            currentFactor: prev.prevCurrentFactor,
            prevCurrentFactor: prev.currentFactor
          }));
          toggleForgotPasswordStrategies();
        },
        cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_14__.localizationKeys)("signIn.forgotPassword.subtitle_email")
      });
    default:
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__.LoadingCard, {});
  }
}
const SignInFactorOne = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_27__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_27__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.withCardStateProvider)(SignInFactorOneInternal)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativeChannelCodeForm.js":
/*!***********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativeChannelCodeForm.js ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneAlternativeChannelCodeForm": () => (/* binding */ SignInFactorOneAlternativeChannelCodeForm)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/SignIn/SignInFactorOneAlternativeChannelCodeForm.tsx
const SignInFactorOneAlternativeChannelCodeForm = props => {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__.useCoreSignIn)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__.useSignInContext)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__.useSupportEmail)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const channel = props.factor.channel;
  const shouldAvoidPrepare = signIn.firstFactorVerification.status === "verified" && props.factorAlreadyPrepared;
  const goBack = () => {
    return navigate("../");
  };
  const prepare = () => {
    if (shouldAvoidPrepare) return;
    signIn.prepareFirstFactor({
      ...props.factor,
      channel
    }).then(() => props.onFactorPrepare()).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [], card.setError));
  };
  const action = (code, resolve, reject) => {
    signIn.attemptFirstFactor({
      strategy: props.factor.strategy,
      code
    }).then(async res => {
      await resolve();
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_9__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (res.status) {
        case "complete":
          return setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        case "needs_second_factor":
          return navigate("../factor-two");
        case "needs_new_password":
          return navigate("../reset-password");
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      return reject(err);
    });
  };
  const prepareWithSMS = () => {
    card.setError(void 0);
    props.onChangePhoneCodeChannel({
      ...props.factor,
      channel: void 0
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_11__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: props.cardSubtitle,
    inputLabel: props.inputLabel,
    resendButton: props.resendButton,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: prepare,
    safeIdentifier: props.factor.safeIdentifier,
    profileImageUrl: signIn.userData.imageUrl,
    identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("identityPreviewEditButton__phoneNumber"),
    alternativeMethodsLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("footerActionLink__alternativePhoneCodeProvider"),
    onShowAlternativeMethodsClicked: prepareWithSMS,
    showAlternativeMethods: true,
    onIdentityPreviewEditClicked: goBack,
    onBackLinkClicked: props.onBackLinkClicked
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativePhoneCodeCard.js":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativePhoneCodeCard.js ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneAlternativePhoneCodeCard": () => (/* binding */ SignInFactorOneAlternativePhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorOneAlternativeChannelCodeForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SignInFactorOneAlternativeChannelCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneAlternativeChannelCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/alternativePhoneCode */ "./node_modules/@clerk/shared/dist/alternativePhoneCode.mjs");






//#region src/components/SignIn/SignInFactorOneAlternativePhoneCodeCard.tsx
const SignInFactorOneAlternativePhoneCodeCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Part, {
    part: "phoneCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SignInFactorOneAlternativeChannelCodeForm_js__WEBPACK_IMPORTED_MODULE_3__.SignInFactorOneAlternativeChannelCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.alternativePhoneCodeProvider.title", {
        provider: (0,_clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_0__.getAlternativePhoneCodeProviderData)(props.factor.channel)?.name || ""
      }),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.alternativePhoneCodeProvider.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.alternativePhoneCodeProvider.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.alternativePhoneCodeProvider.resendButton")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneCodeForm": () => (/* binding */ SignInFactorOneCodeForm)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _handleSignUpIfMissingTransfer_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./handleSignUpIfMissingTransfer.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleSignUpIfMissingTransfer.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/SignIn/SignInFactorOneCodeForm.tsx
const SignInFactorOneCodeForm = props => {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__.useCoreSignIn)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__.useRouter)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__.useSignInContext)();
  const {
    afterSignInUrl,
    afterSignUpUrl,
    signUpIfMissingEnabled,
    navigateOnSetActive
  } = ctx;
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_8__.useSupportEmail)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const factorChannel = "channel" in props.factor ? props.factor.channel : void 0;
  const normalizedFactorChannel = factorChannel === "sms" ? void 0 : factorChannel;
  const normalizedVerificationChannel = signIn.firstFactorVerification.channel === "sms" ? void 0 : signIn.firstFactorVerification.channel;
  const hasPendingFactorVerification = (props.factorAlreadyPrepared || props.isInitialFactor) && signIn.firstFactorVerification.status === "unverified" && signIn.firstFactorVerification.strategy === props.factor.strategy && normalizedFactorChannel === normalizedVerificationChannel;
  const shouldAvoidPrepare = signIn.firstFactorVerification.status === "verified" && props.factorAlreadyPrepared;
  const shouldAvoidInitialPrepare = shouldAvoidPrepare || hasPendingFactorVerification;
  const cacheKey = (0,react__WEBPACK_IMPORTED_MODULE_2__.useMemo)(() => {
    const factor = props.factor;
    let factorKey = factor.strategy;
    if ("emailAddressId" in factor) factorKey += `_${factor.emailAddressId}`;
    if ("phoneNumberId" in factor) factorKey += `_${factor.phoneNumberId}`;
    if ("channel" in factor && factor.channel) factorKey += `_${factor.channel}`;
    return {
      name: "signIn.prepareFirstFactor",
      factorKey
    };
  }, [props.factor.strategy, "emailAddressId" in props.factor ? props.factor.emailAddressId : void 0, "phoneNumberId" in props.factor ? props.factor.phoneNumberId : void 0, "channel" in props.factor ? props.factor.channel : void 0]);
  const goBack = () => {
    return navigate("../");
  };
  const handlePrepareResult = res => {
    if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_9__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
    props.onFactorPrepare();
  };
  const prepare = () => {
    if (shouldAvoidPrepare) return;
    signIn.prepareFirstFactor(props.factor).then(handlePrepareResult).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError));
  };
  (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_11__.useFetch)(shouldAvoidInitialPrepare ? void 0 : () => signIn?.prepareFirstFactor(props.factor), cacheKey, {
    staleTime: 100,
    onSuccess: handlePrepareResult,
    onError: err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError)
  });
  const action = (code, resolve, reject) => {
    signIn.attemptFirstFactor({
      strategy: props.factor.strategy,
      code
    }).then(async res => {
      await resolve();
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_9__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (res.status) {
        case "complete":
          return setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        case "needs_second_factor":
          return navigate("../factor-two");
        case "needs_new_password":
          return navigate("../reset-password");
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      if (signUpIfMissingEnabled && signIn.firstFactorVerification.status === "transferable") return resolve().then(() => (0,_handleSignUpIfMissingTransfer_js__WEBPACK_IMPORTED_MODULE_12__.handleSignUpIfMissingTransfer)({
        clerk,
        navigate,
        afterSignUpUrl,
        navigateOnSetActive,
        unsafeMetadata: ctx.unsafeMetadata
      })).catch(reject);
      return reject(err);
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_14__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: props.cardSubtitle,
    cardNotice: props.cardNotice,
    inputLabel: props.inputLabel,
    resendButton: props.resendButton,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: prepare,
    safeIdentifier: props.factor.safeIdentifier,
    profileImageUrl: signIn.userData.imageUrl,
    identityPreviewEditButtonAriaLabel: props.identityPreviewEditButtonAriaLabel,
    onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked,
    showAlternativeMethods: props.showAlternativeMethods,
    onIdentityPreviewEditClicked: goBack,
    onBackLinkClicked: props.onBackLinkClicked
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailCodeCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailCodeCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneEmailCodeCard": () => (/* binding */ SignInFactorOneEmailCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SignInFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/SignIn/SignInFactorOneEmailCodeCard.tsx
const SignInFactorOneEmailCodeCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "emailCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.SignInFactorOneCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.emailCode.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.emailCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.emailCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.emailCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__emailAddress")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailLinkCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEmailLinkCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneEmailLinkCard": () => (/* binding */ SignInFactorOneEmailLinkCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useEmailLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEmailLink.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_redirects_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/redirects.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/redirects.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/EmailLinkStatusCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkStatusCard.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../elements/VerificationLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationLinkCard.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _handleSignUpIfMissingTransfer_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./handleSignUpIfMissingTransfer.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleSignUpIfMissingTransfer.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/SignIn/SignInFactorOneEmailLinkCard.tsx
const SignInFactorOneEmailLinkCard = props => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__.useCoreSignIn)();
  const signInContext = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__.useSignInContext)();
  const {
    signInUrl,
    afterSignInUrl,
    afterSignUpUrl,
    signUpIfMissingEnabled,
    navigateOnSetActive
  } = signInContext;
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_7__.useRouter)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    startEmailLinkFlow,
    cancelEmailLinkFlow
  } = (0,_hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_8__.useEmailLink)(signIn);
  const [switchTabStatus, setSwitchTabStatus] = react__WEBPACK_IMPORTED_MODULE_1__.useState(null);
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const restartVerification = () => {
    cancelEmailLinkFlow();
    startEmailLinkVerification();
  };
  const startEmailLinkVerification = () => {
    startEmailLinkFlow({
      emailAddressId: props.factor.emailAddressId,
      redirectUrl: (0,_common_redirects_js__WEBPACK_IMPORTED_MODULE_9__.buildVerificationRedirectUrl)({
        ctx: signInContext,
        baseUrl: signInUrl,
        intent: "sign-in"
      })
    }).then(res => handleVerificationResult(res)).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError);
    });
  };
  const handleVerificationResult = async si => {
    const ver = si.firstFactorVerification;
    if (ver.status === "expired") card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("formFieldError__verificationLinkExpired")));else if (signUpIfMissingEnabled && ver.status === "transferable") return (0,_handleSignUpIfMissingTransfer_js__WEBPACK_IMPORTED_MODULE_12__.handleSignUpIfMissingTransfer)({
      clerk,
      navigate,
      afterSignUpUrl,
      navigateOnSetActive,
      unsafeMetadata: signInContext.unsafeMetadata
    });else if (ver.verifiedFromTheSameClient()) setSwitchTabStatus("verified_switch_tab");else await completeSignInFlow(si);
  };
  const completeSignInFlow = async si => {
    if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_13__.navigateOnSignInProtectGate)(si, navigate, "../protect-check")) return;
    if (si.status === "complete") return setActive({
      session: si.createdSessionId,
      redirectUrl: afterSignInUrl
    });else if (si.status === "needs_second_factor") return navigate("../factor-two");
  };
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    startEmailLinkVerification();
  }, []);
  if (switchTabStatus) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_15__.EmailLinkStatusCard, {
    title: switchTabStatus === "transferable" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.verifiedTransferable.title") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.verifiedSwitchTab.titleNewTab"),
    subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.verifiedSwitchTab.subtitleNewTab"),
    status: switchTabStatus
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_16__.Flow.Part, {
    part: "emailLink",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_17__.VerificationLinkCard, {
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.subtitle"),
      formTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.formTitle"),
      formSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.formSubtitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("identityPreviewEditButton__emailAddress"),
      onResendCodeClicked: restartVerification,
      safeIdentifier: props.factor.safeIdentifier,
      profileImageUrl: signIn.userData.imageUrl,
      onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEnterpriseConnections.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneEnterpriseConnections.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneEnterpriseConnections": () => (/* binding */ SignInFactorOneEnterpriseConnections)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../common/ChooseEnterpriseConnectionCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ChooseEnterpriseConnectionCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");













//#region src/components/SignIn/SignInFactorOneEnterpriseConnections.tsx
/**
* @experimental
*/
const SignInFactorOneEnterpriseConnectionsInternal = () => {
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_1__.useSignInContext)();
  const clerk = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  const signIn = clerk.client.signIn;
  if (!(0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_3__.hasMultipleEnterpriseConnections)(signIn.supportedFirstFactors)) return null;
  const enterpriseConnections = (0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_3__.getEnterpriseConnectionFactors)(signIn.supportedFirstFactors).map(ff => ({
    id: ff.enterpriseConnectionId,
    name: ff.enterpriseConnectionName,
    logoPublicUrl: ff.enterpriseConnectionLogoPublicUrl,
    provider: ff.enterpriseConnectionProvider
  }));
  const handleEnterpriseSSO = async enterpriseConnectionId => {
    const redirectUrl = ctx.ssoCallbackUrl;
    const redirectUrlComplete = ctx.afterSignInUrl || "/";
    try {
      await signIn.authenticateWithRedirect({
        strategy: "enterprise_sso",
        redirectUrl,
        redirectUrlComplete,
        oidcPrompt: ctx.oidcPrompt,
        continueSignIn: true,
        enterpriseConnectionId
      });
    } catch (err) {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_4__.isProtectCheckRequiredError)(err) && (0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_4__.navigateOnSignInProtectGate)(signIn, navigate, "../protect-check")) return;
      throw err;
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Part, {
    part: "enterpriseConnections",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_7__.ChooseEnterpriseConnectionCard, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signIn.enterpriseConnections.title"),
      subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signIn.enterpriseConnections.subtitle"),
      onClick: handleEnterpriseSSO,
      enterpriseConnections
    })
  });
};
const withEnterpriseConnectionsGuard = Component => {
  const displayName = Component.displayName || Component.name || "Component";
  Component.displayName = displayName;
  const HOC = props => {
    const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__.useCoreSignIn)();
    const signInCtx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_1__.useSignInContext)();
    return (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_10__.withRedirect)(Component, () => !(0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_3__.hasMultipleEnterpriseConnections)(signIn.supportedFirstFactors), _ref => {
      let {
        clerk
      } = _ref;
      return signInCtx.signInUrl || clerk.buildSignInUrl();
    }, "There are no enterprise connections available to sign-in. Clerk is redirecting to the `signInUrl` instead.")(props);
  };
  HOC.displayName = `withEnterpriseConnectionsGuard(${displayName})`;
  return HOC;
};
const SignInFactorOneEnterpriseConnections = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.withCardStateProvider)(withEnterpriseConnectionsGuard(SignInFactorOneEnterpriseConnectionsInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneForgotPasswordCard.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneForgotPasswordCard.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneForgotPasswordCard": () => (/* binding */ SignInFactorOneForgotPasswordCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SignInFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/SignIn/SignInFactorOneForgotPasswordCard.tsx
const SignInFactorOneForgotPasswordCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "resetPassword",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.SignInFactorOneCodeForm, {
      ...props,
      showAlternativeMethods: false,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.forgotPassword.title"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.forgotPassword.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.forgotPassword.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__identifier")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasskey.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasskey.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOnePasskey": () => (/* binding */ SignInFactorOnePasskey)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_IdentityPreview_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/IdentityPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/IdentityPreview.js");
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/HavingTrouble.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/SignIn/SignInFactorOnePasskey.tsx
const SignInFactorOnePasskey = props => {
  const {
    onShowAlternativeMethodsClick
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__.useCoreSignIn)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  const onSecondFactor = () => navigate("../factor-two");
  const authenticateWithPasskey = (0,_shared_js__WEBPACK_IMPORTED_MODULE_4__.useHandleAuthenticateWithPasskey)(onSecondFactor);
  const goBack = () => {
    return navigate("../");
  };
  const handleSubmit = e => {
    e.preventDefault();
    return authenticateWithPasskey();
  };
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_6__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_7__.Flow.Part, {
    part: "password",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.passkey.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.passkey.subtitle")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_IdentityPreview_js__WEBPACK_IMPORTED_MODULE_11__.IdentityPreview, {
            identifier: signIn.identifier,
            avatarUrl: signIn.userData.imageUrl,
            onClick: goBack,
            editButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("identityPreviewEditButton__identifier")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.main,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.Root, {
            onSubmit: handleSubmit,
            gap: 8,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.SubmitButton, {
              hasArrow: true
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Action, {
            elementId: onShowAlternativeMethodsClick ? "alternativeMethods" : "havingTrouble",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)(onShowAlternativeMethodsClick ? "footerActionLink__useAnotherMethod" : "signIn.alternativeMethods.actionLink"),
              onClick: onShowAlternativeMethodsClick || toggleHavingTrouble
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {})]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasswordCard.js":
/*!*********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePasswordCard.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOnePasswordCard": () => (/* binding */ SignInFactorOnePasswordCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_IdentityPreview_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/IdentityPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/IdentityPreview.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/HavingTrouble.js");
/* harmony import */ var _useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useResetPasswordFactor.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useResetPasswordFactor.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
























//#region src/components/SignIn/SignInFactorOnePasswordCard.tsx
const usePasswordControl = props => {
  const {
    onForgotPasswordMethodClick,
    onShowAlternativeMethodsClick
  } = props;
  const resetPasswordFactor = (0,_useResetPasswordFactor_js__WEBPACK_IMPORTED_MODULE_4__.useResetPasswordFactor)();
  const passwordControl = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("password", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldLabel__password"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldInputPlaceholder__password")
  });
  return {
    ...passwordControl,
    props: {
      ...passwordControl.props,
      actionLabel: resetPasswordFactor || onShowAlternativeMethodsClick ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldAction__forgotPassword") : "",
      onActionClicked: onForgotPasswordMethodClick ? onForgotPasswordMethodClick : onShowAlternativeMethodsClick ? onShowAlternativeMethodsClick : () => null
    }
  };
};
const SignInFactorOnePasswordCard = props => {
  const {
    onShowAlternativeMethodsClick,
    onPasswordError
  } = props;
  const passwordInputRef = react__WEBPACK_IMPORTED_MODULE_2__.useRef(null);
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.useCardState)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_8__.useCoreSignIn)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_9__.useSignInContext)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_10__.useSupportEmail)();
  const passwordControl = usePasswordControl(props);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_11__.useRouter)();
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_2__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_2__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const goBack = () => {
    navigate("../");
  };
  const handlePasswordSubmit = e => {
    e.preventDefault();
    signIn.attemptFirstFactor({
      strategy: "password",
      password: passwordControl.value
    }).then(res => {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (res.status) {
        case "complete":
          return setActive({
            session: res.createdSessionId,
            navigate: _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              return navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        case "needs_second_factor":
          return navigate("../factor-two");
        case "needs_client_trust":
          return navigate("../client-trust");
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      if (onPasswordError) {
        if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isPasswordPwnedError)(err)) {
          card.setError({
            ...err.errors[0],
            code: "form_password_pwned__sign_in"
          });
          onPasswordError("pwned");
          return;
        }
        if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isPasswordCompromisedError)(err)) {
          card.setError({
            ...err.errors[0],
            code: "form_password_compromised__sign_in"
          });
          onPasswordError("compromised");
          return;
        }
      }
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__.handleError)(err, [passwordControl], card.setError);
      setTimeout(() => passwordInputRef.current?.focus(), 0);
    });
  };
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_15__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_16__.Flow.Part, {
    part: "password",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_18__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_18__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signIn.password.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_18__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signIn.password.subtitle")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_IdentityPreview_js__WEBPACK_IMPORTED_MODULE_19__.IdentityPreview, {
            identifier: signIn.identifier,
            avatarUrl: signIn.userData.imageUrl,
            onClick: goBack,
            editButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("identityPreviewEditButton__identifier")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_20__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_21__.descriptors.main,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_22__.Form.Root, {
            onSubmit: handlePasswordSubmit,
            gap: 8,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)("input", {
              readOnly: true,
              id: "identifier-field",
              name: "identifier",
              value: signIn.identifier || "",
              style: {
                display: "none"
              }
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_22__.Form.ControlRow, {
              elementId: passwordControl.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_22__.Form.PasswordInput, {
                ...passwordControl.props,
                ref: passwordInputRef,
                autoFocus: true
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_22__.Form.SubmitButton, {
              hasArrow: true
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Action, {
            elementId: onShowAlternativeMethodsClick ? "alternativeMethods" : "havingTrouble",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)(onShowAlternativeMethodsClick ? "signIn.password.actionLink" : "signIn.alternativeMethods.actionLink"),
              onClick: onShowAlternativeMethodsClick || toggleHavingTrouble
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_17__.Card.Footer, {})]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePhoneCodeCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOnePhoneCodeCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOnePhoneCodeCard": () => (/* binding */ SignInFactorOnePhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SignInFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/SignIn/SignInFactorOnePhoneCodeCard.tsx
const SignInFactorOnePhoneCodeCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "phoneCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.SignInFactorOneCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.phoneCode.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.phoneCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.phoneCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.phoneCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__phoneNumber")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSSOBypass.js":
/*!******************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSSOBypass.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneSSOBypass": () => (/* binding */ SignInFactorOneSSOBypass)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SignInFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneCodeForm.js");
/* harmony import */ var _common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/ChooseEnterpriseConnectionCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ChooseEnterpriseConnectionCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/SignIn/SignInFactorOneSSOBypass.tsx
/**
* Enterprise-routed sign-in for a user the instance has allowlisted for a bypass.
*
* Replaces the automatic redirect to the identity provider with a screen the user can act on,
* since the bypass is only reachable from one.
* @experimental
*/
const SignInFactorOneSSOBypass = props => {
  const {
    bypassFactor
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__.useSignInContext)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__.useCoreSignIn)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const [step, setStep] = react__WEBPACK_IMPORTED_MODULE_0__.useState("sso");
  const [isRedirecting, setIsRedirecting] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const goToStep = next => {
    card.setError(void 0);
    setStep(next);
  };
  const authenticateWithEnterpriseSSO = async enterpriseConnectionId => {
    try {
      await signIn.authenticateWithRedirect({
        strategy: "enterprise_sso",
        redirectUrl: ctx.ssoCallbackUrl,
        redirectUrlComplete: ctx.afterSignInUrl || "/",
        oidcPrompt: ctx.oidcPrompt,
        continueSignIn: true,
        ...(enterpriseConnectionId && {
          enterpriseConnectionId
        })
      });
    } catch (err) {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_5__.isProtectCheckRequiredError)(err) && (0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_5__.navigateOnSignInProtectGate)(signIn, navigate, "../protect-check")) return;
      throw err;
    }
  };
  const handleSSOError = err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError);
  const handleContinueWithSSO = () => {
    setIsRedirecting(true);
    authenticateWithEnterpriseSSO().catch(err => {
      setIsRedirecting(false);
      handleSSOError(err);
    });
  };
  const handleSelectEnterpriseConnection = enterpriseConnectionId => authenticateWithEnterpriseSSO(enterpriseConnectionId).catch(err => {
    handleSSOError(err);
    throw err;
  });
  if (step === "code") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__.Flow.Part, {
    part: "ssoBypass",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_SignInFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_9__.SignInFactorOneCodeForm, {
      factor: bypassFactor,
      factorAlreadyPrepared: false,
      isInitialFactor: true,
      onFactorPrepare: () => {},
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.ssoBypass.code.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.ssoBypass.code.subtitle"),
      cardNotice: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.ssoBypass.notice"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.emailCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.ssoBypass.code.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("identityPreviewEditButton__emailAddress"),
      onShowAlternativeMethodsClicked: () => goToStep("sso")
    })
  });
  const bypassAction = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Action, {
    elementId: "ssoBypass",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.ActionLink, {
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.ssoBypass.actionLink"),
      onClick: () => goToStep("code")
    })
  });
  if ((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_12__.hasMultipleEnterpriseConnections)(signIn.supportedFirstFactors)) {
    const enterpriseConnections = (0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_12__.getEnterpriseConnectionFactors)(signIn.supportedFirstFactors).map(factor => ({
      id: factor.enterpriseConnectionId,
      name: factor.enterpriseConnectionName,
      logoPublicUrl: factor.enterpriseConnectionLogoPublicUrl,
      provider: factor.enterpriseConnectionProvider
    }));
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__.Flow.Part, {
      part: "ssoBypass",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_13__.ChooseEnterpriseConnectionCard, {
        title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.enterpriseConnections.title"),
        subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.enterpriseConnections.subtitle"),
        onClick: handleSelectEnterpriseConnection,
        enterpriseConnections,
        children: bypassAction
      })
    });
  }
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__.Flow.Part, {
    part: "ssoBypass",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.start.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.start.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_16__.descriptors.main,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Button, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_16__.descriptors.formButtonPrimary,
            block: true,
            hasArrow: true,
            isLoading: isRedirecting,
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.enterpriseSSO.formButtonPrimary"),
            onClick: handleContinueWithSSO
          }), bypassAction]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Footer, {})]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSolanaWalletsCard.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSolanaWalletsCard.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorOneSolanaWalletsCard": () => (/* binding */ SignInFactorOneSolanaWalletsCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _elements_BackLink_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/BackLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/BackLink.js");
/* harmony import */ var _utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/web3CallbackErrorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/web3CallbackErrorHandler.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/SignIn/SignInFactorOneSolanaWalletsCard.tsx
const Web3SolanaWalletButtons = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | web3-solana-wallet-buttons */ "web3-solana-wallet-buttons").then(__webpack_require__.bind(__webpack_require__, /*! ../../elements/Web3SolanaWalletButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Web3SolanaWalletButtons.js")).then(m => ({
  default: m.Web3SolanaWalletButtons
})));
const SignInFactorOneSolanaWalletsCardInner = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_4__.useSignInContext)();
  const onBackLinkClick = () => {
    router.navigate("../");
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Part, {
    part: "chooseWallet",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.web3Solana.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.web3Solana.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
          direction: "col",
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
            fallback: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
              direction: "row",
              align: "center",
              justify: "center",
              sx: t => ({
                height: "100%",
                minHeight: t.sizes.$32
              }),
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Spinner, {
                size: "lg",
                colorScheme: "primary",
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.spinner
              })
            }),
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Web3SolanaWalletButtons, {
              web3AuthCallback: _ref => {
                let {
                  walletName
                } = _ref;
                return clerk.authenticateWithWeb3({
                  customNavigate: router.navigate,
                  redirectUrl: ctx.afterSignInUrl || "/",
                  secondFactorUrl: "../factor-two",
                  protectCheckUrl: "../protect-check",
                  signUpProtectCheckUrl: ctx.isCombinedFlow ? "../create/protect-check" : void 0,
                  signUpContinueUrl: ctx.isCombinedFlow ? "../create/continue" : ctx.signUpContinueUrl,
                  strategy: "web3_solana_signature",
                  walletName
                }).catch(err => (0,_utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_12__.web3CallbackErrorHandler)(err, card.setError));
              }
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_BackLink_js__WEBPACK_IMPORTED_MODULE_13__.BackLink, {
            boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.backRow,
            linkElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.backLink,
            onClick: onBackLinkClick
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Footer, {})]
    })
  });
};
const SignInFactorOneSolanaWalletsCard = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(SignInFactorOneSolanaWalletsCardInner)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwo.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwo.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwo": () => (/* binding */ SignInFactorTwo)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _SignInFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./SignInFactorTwoAlternativeMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoAlternativeMethods.js");
/* harmony import */ var _SignInFactorTwoEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./SignInFactorTwoEmailCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailCodeCard.js");
/* harmony import */ var _SignInFactorTwoEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./SignInFactorTwoEmailLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailLinkCard.js");
/* harmony import */ var _SignInFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./SignInFactorTwoPasskeyCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPasskeyCard.js");
/* harmony import */ var _SignInFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./SignInFactorTwoPhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPhoneCodeCard.js");
/* harmony import */ var _useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./useSecondFactorSelection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useSecondFactorSelection.js");
/* harmony import */ var _SignInFactorTwoBackupCodeCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./SignInFactorTwoBackupCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoBackupCodeCard.js");
/* harmony import */ var _SignInFactorTwoTOTPCard_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./SignInFactorTwoTOTPCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoTOTPCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




















//#region src/components/SignIn/SignInFactorTwo.tsx
function SignInFactorTwoInternal() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__.useCoreSignIn)();
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const {
    afterSignInUrl
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_4__.useSignInContext)();
  const {
    currentFactor,
    factorAlreadyPrepared,
    handleFactorPrepare,
    selectFactor,
    showAllStrategies,
    toggleAllStrategies
  } = (0,_useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_5__.useSecondFactorSelection)(signIn.supportedSecondFactors);
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_6__.useIsWebAuthnSupported)();
  const onShowAlternativeMethodsClicked = (signIn.supportedSecondFactors?.filter(f => (0,_utils_js__WEBPACK_IMPORTED_MODULE_7__.isOfferableSecondFactor)(f, webAuthnSupported)).length ?? 0) > 1 ? toggleAllStrategies : void 0;
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (clerk.__internal_setActiveInProgress) return;
    if (signIn.status === null || signIn.status === "needs_identifier" || signIn.status === "needs_first_factor") if (clerk.isSignedIn) router.navigate(afterSignInUrl);else router.navigate("../");
  }, [clerk.__internal_setActiveInProgress]);
  if (!currentFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCard, {});
  if (showAllStrategies) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_10__.SignInFactorTwoAlternativeMethods, {
    onBackLinkClick: toggleAllStrategies,
    onFactorSelected: selectFactor
  });
  switch (currentFactor?.strategy) {
    case "phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_11__.SignInFactorTwoPhoneCodeCard, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "totp":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoTOTPCard_js__WEBPACK_IMPORTED_MODULE_12__.SignInFactorTwoTOTPCard, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "backup_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoBackupCodeCard_js__WEBPACK_IMPORTED_MODULE_13__.SignInFactorTwoBackupCodeCard, {
        onShowAlternativeMethodsClicked
      });
    case "passkey":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_14__.SignInFactorTwoPasskeyCard, {
        onShowAlternativeMethodsClicked
      });
    case "email_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_15__.SignInFactorTwoEmailCodeCard, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    case "email_link":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_SignInFactorTwoEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_16__.SignInFactorTwoEmailLinkCard, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked
      });
    default:
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCard, {});
  }
}
const SignInFactorTwo = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_17__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_17__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_18__.withCardStateProvider)(SignInFactorTwoInternal)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoAlternativeMethods.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoAlternativeMethods.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoAlternativeMethods": () => (/* binding */ SignInFactorTwoAlternativeMethods)
/* harmony export */ });
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/ArrowBlockButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ArrowBlockButton.js");
/* harmony import */ var _utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../utils/formatSafeIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js");
/* harmony import */ var _utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/factorSorting.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/factorSorting.js");
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/HavingTrouble.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/SignIn/SignInFactorTwoAlternativeMethods.tsx
const SignInFactorTwoAlternativeMethods = props => {
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AlternativeMethodsList, {
    onBackLinkClick: props.onBackLinkClick,
    onFactorSelected: props.onFactorSelected,
    onHavingTroubleClick: toggleHavingTrouble
  });
};
const AlternativeMethodsList = props => {
  const {
    onHavingTroubleClick,
    onFactorSelected,
    onBackLinkClick
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    supportedSecondFactors
  } = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__.useCoreSignIn)();
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_5__.useIsWebAuthnSupported)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Part, {
    part: "alternativeMethods",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.main,
          gap: 3,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
            gap: 2,
            children: supportedSecondFactors && supportedSecondFactors.filter(factor => (0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isOfferableSecondFactor)(factor, webAuthnSupported)).sort(_utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_13__.backupCodePrefFactorComparator).map((factor, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_14__.ArrowBlockButton, {
              textLocalizationKey: getButtonLabel(factor),
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButton,
              textElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButtonText,
              arrowElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButtonArrow,
              isDisabled: card.isLoading,
              onClick: () => onFactorSelected(factor)
            }, i))
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Action, {
            elementId: "alternativeMethods",
            children: onBackLinkClick && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("backButton"),
              onClick: props.onBackLinkClick
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Action, {
          elementId: "havingTrouble",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.actionLink"),
            onClick: onHavingTroubleClick
          })]
        })
      })]
    })
  });
};
function getButtonLabel(factor) {
  switch (factor.strategy) {
    case "phone_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__phoneCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "totp":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__totp");
    case "backup_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__backupCode");
    case "email_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__emailCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "email_link":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__emailLink", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "passkey":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signIn.alternativeMethods.blockButton__passkey");
    default:
      (_ => _)(factor);
      throw new Error("Invalid sign in strategy");
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoBackupCodeCard.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoBackupCodeCard.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoBackupCodeCard": () => (/* binding */ SignInFactorTwoBackupCodeCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





















//#region src/components/SignIn/SignInFactorTwoBackupCodeCard.tsx
const SignInFactorTwoBackupCodeCard = props => {
  const {
    onShowAlternativeMethodsClicked
  } = props;
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__.useCoreSignIn)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_5__.useSignInContext)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__.useRouter)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__.useSupportEmail)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_8__.useCardState)();
  const codeControl = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_9__.useFormControl)("code", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("formFieldLabel__backupCode"),
    isRequired: true
  });
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const handleBackupCodeSubmit = e => {
    e.preventDefault();
    return signIn.attemptSecondFactor({
      strategy: "backup_code",
      code: codeControl.value
    }).then(res => {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (res.status) {
        case "complete":
          if ((0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(res) && res.createdSessionId) {
            const queryParams = new URLSearchParams();
            queryParams.set("createdSessionId", res.createdSessionId);
            return navigate(`../reset-password-success?${queryParams.toString()}`);
          }
          return setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__.handleError)(err, [codeControl], card.setError);
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Root, {
        showLogo: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.backupCodeMfa.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_16__.Header.Subtitle, {
          localizationKey: (0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(signIn) ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.forgotPassword.subtitle") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("signIn.backupCodeMfa.subtitle")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_18__.descriptors.main,
        gap: 8,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.Root, {
          onSubmit: handleBackupCodeSubmit,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.ControlRow, {
            elementId: codeControl.id,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.PlainInput, {
              ...codeControl.props,
              autoFocus: true,
              onActionClicked: onShowAlternativeMethodsClicked
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Col, {
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_19__.Form.SubmitButton, {
              hasArrow: true
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Action, {
              elementId: "alternativeMethods",
              children: onShowAlternativeMethodsClicked && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.ActionLink, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("footerActionLink__useAnotherMethod"),
                onClick: onShowAlternativeMethodsClicked
              })
            })]
          })]
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_15__.Card.Footer, {})]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoCodeForm.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoCodeForm.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoCodeForm": () => (/* binding */ SignInFactorTwoCodeForm)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/SignIn/SignInFactorTwoCodeForm.tsx
const SignInFactorTwoCodeForm = props => {
  const env = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__.useCoreSignIn)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__.useSignInContext)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_8__.useRouter)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_9__.useSupportEmail)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const signInAsDifferentUser = () => navigate("../");
  const showNewDeviceVerificationNotice = (0,react__WEBPACK_IMPORTED_MODULE_2__.useMemo)(() => {
    const anyAttributeUsedForSecondFactor = Object.values(env.userSettings.attributes).some(attr => attr.used_for_second_factor);
    return signIn.clientTrustState === "new" && !anyAttributeUsedForSecondFactor;
  }, [signIn.clientTrustState, env.userSettings.attributes]);
  const prepare = props.prepare ? () => {
    return props.prepare?.().then(() => props.onFactorPrepare()).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError);
    });
  } : void 0;
  const action = (code, resolve, reject) => {
    signIn.attemptSecondFactor({
      strategy: props.factor.strategy,
      code
    }).then(async res => {
      await resolve();
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__.navigateOnSignInProtectGate)(res, navigate, "../protect-check")) return;
      switch (res.status) {
        case "complete":
          if ((0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(res) && res.createdSessionId) {
            const queryParams = new URLSearchParams();
            queryParams.set("createdSessionId", res.createdSessionId);
            return navigate(`../reset-password-success?${queryParams.toString()}`);
          }
          return setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      return reject(err);
    });
  };
  react__WEBPACK_IMPORTED_MODULE_2__.useEffect(() => {
    if (props.factorAlreadyPrepared) return;
    prepare?.();
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_14__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: (0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(signIn) ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.forgotPassword.subtitle") : props.cardSubtitle,
    cardNotice: props.showClientTrustNotice || showNewDeviceVerificationNotice ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.newDeviceVerificationNotice") : void 0,
    resendButton: props.resendButton,
    inputLabel: props.inputLabel,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: prepare,
    safeIdentifier: "safeIdentifier" in props.factor ? props.factor.safeIdentifier : void 0,
    profileImageUrl: signIn.userData.imageUrl,
    identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("identityPreviewEditButton__identifier"),
    onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked,
    onDifferentAccountClicked: signInAsDifferentUser,
    children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(signIn) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_16__.Text, {
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.resetPasswordMfa.detailsLabel"),
      colorScheme: "secondary"
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailCodeCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailCodeCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoEmailCodeCard": () => (/* binding */ SignInFactorTwoEmailCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SignInFactorTwoCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/SignIn/SignInFactorTwoEmailCodeCard.tsx
const SignInFactorTwoEmailCodeCard = props => {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__.useCoreSignIn)();
  const prepare = () => {
    const {
      emailAddressId,
      strategy
    } = props.factor;
    return signIn.prepareSecondFactor({
      emailAddressId,
      strategy
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Part, {
    part: "emailCode2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__.SignInFactorTwoCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.emailCodeMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.emailCodeMfa.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.emailCodeMfa.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.emailCodeMfa.resendButton"),
      prepare
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailLinkCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoEmailLinkCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoEmailLinkCard": () => (/* binding */ SignInFactorTwoEmailLinkCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useEmailLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEmailLink.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_redirects_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/redirects.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/redirects.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/EmailLinkStatusCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkStatusCard.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/VerificationLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationLinkCard.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/SignIn/SignInFactorTwoEmailLinkCard.tsx
const isNewDevice = resource => resource.clientTrustState === "new";
const SignInFactorTwoEmailLinkCard = props => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__.useCoreSignIn)();
  const signInContext = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__.useSignInContext)();
  const {
    signInUrl
  } = signInContext;
  const {
    afterSignInUrl
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__.useSignInContext)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_7__.useRouter)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    startEmailLinkFlow,
    cancelEmailLinkFlow
  } = (0,_hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_8__.useEmailLink)(signIn);
  const [showVerifyModal, setShowVerifyModal] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const restartVerification = () => {
    cancelEmailLinkFlow();
    startEmailLinkVerification();
  };
  const startEmailLinkVerification = () => {
    startEmailLinkFlow({
      emailAddressId: props.factor.emailAddressId,
      redirectUrl: (0,_common_redirects_js__WEBPACK_IMPORTED_MODULE_9__.buildVerificationRedirectUrl)({
        ctx: signInContext,
        baseUrl: signInUrl,
        intent: "sign-in"
      })
    }).then(res => handleVerificationResult(res)).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return clerk.__internal_navigateWithError("..", err.errors[0]);
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_10__.handleError)(err, [], card.setError);
    });
  };
  const handleVerificationResult = async si => {
    const ver = si.secondFactorVerification;
    if (ver.status === "expired") card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("formFieldError__verificationLinkExpired")));else if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_12__.navigateOnSignInProtectGate)(si, navigate, "../protect-check")) return;else if (ver.verifiedFromTheSameClient()) setShowVerifyModal(true);else await setActive({
      session: si.createdSessionId,
      redirectUrl: afterSignInUrl
    });
  };
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    startEmailLinkVerification();
  }, []);
  if (showVerifyModal) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_14__.EmailLinkStatusCard, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.verifiedSwitchTab.titleNewTab"),
    subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLink.verifiedSwitchTab.subtitleNewTab"),
    status: "verified_switch_tab"
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_15__.Flow.Part, {
    part: "emailLink",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_13__.jsx)(_elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_16__.VerificationLinkCard, {
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLinkMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLinkMfa.subtitle"),
      cardNotice: props.showClientTrustNotice || isNewDevice(signIn) ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.newDeviceVerificationNotice") : void 0,
      formSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLinkMfa.formSubtitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("signIn.emailLinkMfa.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("identityPreviewEditButton__emailAddress"),
      onResendCodeClicked: restartVerification,
      safeIdentifier: props.factor.safeIdentifier,
      profileImageUrl: signIn.userData.imageUrl,
      onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPasskeyCard.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPasskeyCard.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoPasskeyCard": () => (/* binding */ SignInFactorTwoPasskeyCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/SignIn/SignInFactorTwoPasskeyCard.tsx
const SignInFactorTwoPasskeyCard = props => {
  const {
    onShowAlternativeMethodsClicked
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const authenticateWithPasskey = (0,_shared_js__WEBPACK_IMPORTED_MODULE_2__.useHandleAuthenticateWithPasskey)(() => Promise.resolve());
  const handleSubmit = e => {
    e.preventDefault();
    return authenticateWithPasskey();
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__.Flow.Part, {
    part: "passkey2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.passkeyMfa.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signIn.passkeyMfa.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.main,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
            onSubmit: handleSubmit,
            gap: 8,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.SubmitButton, {
              hasArrow: true
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Action, {
            elementId: "alternativeMethods",
            children: onShowAlternativeMethodsClicked && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("footerActionLink__useAnotherMethod"),
              onClick: onShowAlternativeMethodsClicked
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Footer, {})]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPhoneCodeCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoPhoneCodeCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoPhoneCodeCard": () => (/* binding */ SignInFactorTwoPhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SignInFactorTwoCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/SignIn/SignInFactorTwoPhoneCodeCard.tsx
const SignInFactorTwoPhoneCodeCard = props => {
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__.useCoreSignIn)();
  const prepare = () => {
    const {
      phoneNumberId,
      strategy
    } = props.factor;
    return signIn.prepareSecondFactor({
      phoneNumberId,
      strategy
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Part, {
    part: "phoneCode2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__.SignInFactorTwoCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.phoneCodeMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.phoneCodeMfa.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.phoneCodeMfa.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("signIn.phoneCodeMfa.resendButton"),
      prepare
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoTOTPCard.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoTOTPCard.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInFactorTwoTOTPCard": () => (/* binding */ SignInFactorTwoTOTPCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./SignInFactorTwoCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwoCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/SignIn/SignInFactorTwoTOTPCard.tsx
const SignInFactorTwoTOTPCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "totp2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SignInFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.SignInFactorTwoCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.totpMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.totpMfa.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("signIn.totpMfa.formTitle")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInProtectCheck.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInProtectCheck.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInProtectCheck": () => (/* binding */ SignInProtectCheck)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useNavigateToFlowStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/actionBlocked.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/actionBlocked.mjs");
/* harmony import */ var _common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/ActionBlockedCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ActionBlockedCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/useProtectCheckRunner.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useProtectCheckRunner.js");
/* harmony import */ var _ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../ProtectCheck/ProtectCheckCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheck/ProtectCheckCard.js");
/* harmony import */ var _buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/SignIn/SignInProtectCheck.tsx
function SignInProtectCheckInternal() {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_4__.useCoreSignIn)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
  const {
    navigateToFlowStart
  } = (0,_hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_6__.useNavigateToFlowStart)();
  const {
    setActive,
    __internal_resumeAfterProtectCheck
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_7__.useSignInContext)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = ctx;
  const startedAsOAuthTransfer = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.isSignInPendingOAuthTransfer)(signIn));
  const [everSawProtectCheck, setEverSawProtectCheck] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!!signIn.protectCheck);
  const didStartNoCheckFallbackRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  if (signIn.protectCheck && !everSawProtectCheck) setEverSawProtectCheck(true);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!signIn.protectCheck && !everSawProtectCheck && !didStartNoCheckFallbackRef.current) {
      didStartNoCheckFallbackRef.current = true;
      navigateToFlowStart();
    }
  }, [everSawProtectCheck, navigateToFlowStart, signIn.protectCheck]);
  const runner = (0,_hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_9__.useProtectCheckRunner)({
    getProtectCheck: () => signIn.protectCheck,
    getResource: () => signIn,
    reload: () => signIn.reload(),
    submitProtectCheck: params => signIn.submitProtectCheck(params),
    onResolved: async (updatedSignIn, isCancelled) => {
      if (isCancelled()) return;
      if (updatedSignIn.status === "complete" && updatedSignIn.createdSessionId) {
        (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_1__.removeClerkQueryParam)("__clerk_ticket");
        await setActive({
          session: updatedSignIn.createdSessionId,
          navigate: async _ref => {
            let {
              session,
              decorateUrl
            } = _ref;
            await navigateOnSetActive({
              session,
              redirectUrl: afterSignInUrl,
              decorateUrl
            });
          }
        });
        return;
      }
      await (0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.resumeSignInAfterProtectCheck)(updatedSignIn, {
        navigate,
        resumeEnterpriseSSO: async () => {
          try {
            await signIn.authenticateWithRedirect({
              strategy: "enterprise_sso",
              redirectUrl: ctx.ssoCallbackUrl,
              redirectUrlComplete: afterSignInUrl || "/",
              oidcPrompt: ctx.oidcPrompt,
              continueSignIn: true
            });
          } catch (err) {
            if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.isProtectCheckRequiredError)(err) && (0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.isSignInProtectGated)(signIn)) {
              await navigate(".");
              return;
            }
            throw err;
          }
        },
        startedAsOAuthTransfer: startedAsOAuthTransfer.current,
        resumeOAuthContinuation: () => typeof __internal_resumeAfterProtectCheck === "function" ? __internal_resumeAfterProtectCheck({
          ...(0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_10__.buildSignInOAuthCallbackParams)(ctx),
          continuation: "transfer_to_sign_up",
          __internal_navigateOnSetActive: ctx.navigateOnSetActive
        }, navigate) : navigate("..")
      });
    }
  });
  if (!signIn.protectCheck && !everSawProtectCheck) return null;
  const blockedDetails = (0,_utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_11__.actionBlockedDetailsFrom)(card.rawError);
  if (blockedDetails) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_13__.ActionBlockedCard, {
    details: blockedDetails
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_12__.jsx)(_ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_14__.ProtectCheckCard, {
    flow: "signIn",
    runner
  });
}
const SignInProtectCheck = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_15__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(SignInProtectCheckInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSSOCallback.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSSOCallback.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInSSOCallback": () => (/* binding */ SignInSSOCallback)
/* harmony export */ });
/* harmony import */ var _common_SSOCallback_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/SSOCallback.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/SSOCallback.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");



//#region src/components/SignIn/SignInSSOCallback.tsx
const SignInSSOCallback = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__.withRedirectToAfterSignIn)(_common_SSOCallback_js__WEBPACK_IMPORTED_MODULE_1__.SSOCallback));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSocialButtons.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSocialButtons.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInSocialButtons": () => (/* binding */ SignInSocialButtons)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/web3CallbackErrorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/web3CallbackErrorHandler.js");
/* harmony import */ var _buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _utils_originPrefersPopup_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/originPrefersPopup.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/originPrefersPopup.js");
/* harmony import */ var _elements_SocialButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/SocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SocialButtons.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/SignIn/SignInSocialButtons.tsx
const SignInSocialButtons = react__WEBPACK_IMPORTED_MODULE_1__.memo(props => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_3__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_6__.useSignInContext)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_7__.useCoreSignIn)();
  const redirectUrl = ctx.ssoCallbackUrl;
  const redirectUrlComplete = ctx.afterSignInUrl || "/";
  const shouldUsePopup = !clerk.__internal_hasOAuthTransport && (ctx.oauthFlow === "popup" || ctx.oauthFlow === "auto" && (0,_utils_originPrefersPopup_js__WEBPACK_IMPORTED_MODULE_8__.originPrefersPopup)());
  const {
    onAlternativePhoneCodeProviderClick,
    ...rest
  } = props;
  const handleError$1 = err => {
    if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err)) {
      if (err.errors.find(e => e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SESSION_EXISTS)) return clerk.setActive({
        session: clerk.client.lastActiveSessionId,
        navigate: async _ref => {
          let {
            session,
            decorateUrl
          } = _ref;
          await ctx.navigateOnSetActive({
            session,
            redirectUrl: ctx.afterSignInUrl,
            decorateUrl
          });
        }
      });
    }
    return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [], card.setError);
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_SocialButtons_js__WEBPACK_IMPORTED_MODULE_11__.SocialButtons, {
    ...rest,
    showLastAuthenticationStrategy: true,
    idleAfterDelay: !shouldUsePopup && !clerk.__internal_hasOAuthTransport,
    oauthCallback: strategy => {
      if (shouldUsePopup) {
        const popup = window.open("about:blank", "", "width=600,height=800");
        const interval = setInterval(() => {
          if (!popup || popup.closed) {
            clearInterval(interval);
            card.setIdle();
          }
        }, 500);
        return signIn.authenticateWithPopup({
          strategy,
          redirectUrl,
          redirectUrlComplete,
          popup,
          oidcPrompt: ctx.oidcPrompt
        }).catch(err => handleError$1(err));
      }
      return signIn.authenticateWithRedirect({
        strategy,
        redirectUrl,
        redirectUrlComplete,
        oidcPrompt: ctx.oidcPrompt,
        __internal_callbackParams: {
          ...(0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_12__.buildSignInOAuthTransportCallbackParams)(ctx),
          __internal_navigateOnSetActive: ctx.navigateOnSetActive,
          __internal_navigate: navigate
        }
      }).catch(err => {
        const res = handleError$1(err);
        if (clerk.__internal_hasOAuthTransport) card.setIdle();
        return res;
      });
    },
    web3Callback: strategy => {
      if (strategy === "web3_solana_signature") return navigate(`choose-wallet?strategy=${strategy}`);
      return clerk.authenticateWithWeb3({
        customNavigate: navigate,
        redirectUrl: redirectUrlComplete,
        signUpContinueUrl: ctx.isCombinedFlow ? "create/continue" : ctx.signUpContinueUrl,
        strategy,
        secondFactorUrl: "factor-two",
        protectCheckUrl: "protect-check",
        signUpProtectCheckUrl: ctx.isCombinedFlow ? "create/protect-check" : void 0
      }).catch(err => (0,_utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_13__.web3CallbackErrorHandler)(err, card.setError));
    },
    alternativePhoneCodeCallback: channel => {
      onAlternativePhoneCodeProviderClick?.(channel);
    }
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInStart.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInStart.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInStart": () => (/* binding */ SignInStart)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../hooks/useLoadingStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _hooks_useTotalEnabledAuthMethods_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../hooks/useTotalEnabledAuthMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useTotalEnabledAuthMethods.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../utils/actionBlocked.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/actionBlocked.mjs");
/* harmony import */ var _common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../common/ActionBlockedCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ActionBlockedCard.js");
/* harmony import */ var _common_constants_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../common/constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/constants.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ../../elements/CaptchaElement.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/enterpriseSSOFactors.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js");
/* harmony import */ var _SignInSocialButtons_js__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./SignInSocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSocialButtons.js");
/* harmony import */ var _elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ../../elements/ReversibleContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ReversibleContainer.js");
/* harmony import */ var _utils_isMobileDevice_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../utils/isMobileDevice.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/isMobileDevice.js");
/* harmony import */ var _handleCombinedFlowTransfer_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./handleCombinedFlowTransfer.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleCombinedFlowTransfer.js");
/* harmony import */ var _SignInAlternativePhoneCodePhoneNumberCard_js__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./SignInAlternativePhoneCodePhoneNumberCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAlternativePhoneCodePhoneNumberCard.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @clerk/shared/alternativePhoneCode */ "./node_modules/@clerk/shared/dist/alternativePhoneCode.mjs");
/* harmony import */ var _clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @clerk/shared/webauthn */ "./node_modules/@clerk/shared/dist/webauthn.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_passwordConfirmation__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/passwordConfirmation */ "./node_modules/@clerk/shared/dist/internal/clerk-js/passwordConfirmation.mjs");
/* harmony import */ var _clerk_shared_inert__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @clerk/shared/inert */ "./node_modules/@clerk/shared/dist/inert.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_localStorage__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/localStorage */ "./node_modules/@clerk/shared/dist/internal/clerk-js/localStorage.mjs");














































//#region src/components/SignIn/SignInStart.tsx
const useAutoFillPasskey = () => {
  const [isSupported, setIsSupported] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_10__.useRouter)();
  const onSecondFactor = () => navigate("factor-two");
  const authenticateWithPasskey = (0,_shared_js__WEBPACK_IMPORTED_MODULE_11__.useHandleAuthenticateWithPasskey)(onSecondFactor, "protect-check");
  const {
    userSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_12__.useEnvironment)();
  const {
    passkeySettings,
    attributes
  } = userSettings;
  const {
    __internal_isWebAuthnAutofillSupported
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__.useClerk)();
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    async function runAutofillPasskey() {
      const _isSupported = await (__internal_isWebAuthnAutofillSupported ?? _clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_6__.isWebAuthnAutofillSupported)();
      setIsSupported(_isSupported);
      if (!_isSupported) return;
      await authenticateWithPasskey({
        flow: "autofill"
      });
    }
    if (passkeySettings.allow_autofill && attributes.passkey?.enabled) runAutofillPasskey();
  }, []);
  return {
    isWebAuthnAutofillSupported: isSupported
  };
};
function SignInStartInternal() {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__.useCardState)();
  const {
    setError
  } = card;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__.useLocalizations)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__.useClerk)();
  const hasCheckedSessionEndedNotice = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(false);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (hasCheckedSessionEndedNotice.current) return;
    hasCheckedSessionEndedNotice.current = true;
    const key = `${_clerk_shared_internal_clerk_js_localStorage__WEBPACK_IMPORTED_MODULE_9__.PASSWORD_CONFIRMATION_ERROR_STORAGE_ENTRY}:${clerk.publishableKey}`;
    const notice = (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)(_clerk_shared_internal_clerk_js_passwordConfirmation__WEBPACK_IMPORTED_MODULE_7__.PASSWORD_CONFIRMATION_SESSION_ENDED_PARAM);
    (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.removeClerkQueryParam)(_clerk_shared_internal_clerk_js_passwordConfirmation__WEBPACK_IMPORTED_MODULE_7__.PASSWORD_CONFIRMATION_SESSION_ENDED_PARAM);
    if ((0,_clerk_shared_internal_clerk_js_passwordConfirmation__WEBPACK_IMPORTED_MODULE_7__.isPasswordConfirmationNotice)(notice, clerk.publishableKey) || (0,_clerk_shared_internal_clerk_js_passwordConfirmation__WEBPACK_IMPORTED_MODULE_7__.isPasswordConfirmationNotice)(_clerk_shared_internal_clerk_js_localStorage__WEBPACK_IMPORTED_MODULE_9__.SafeLocalStorage.getItem(key, null), clerk.publishableKey)) {
      _clerk_shared_internal_clerk_js_localStorage__WEBPACK_IMPORTED_MODULE_9__.SafeLocalStorage.removeItem(key);
      setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("unstable__errors.password_confirmation_session_ended")));
    }
  }, [clerk.publishableKey, setError, t]);
  const status = (0,_hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_16__.useLoadingStatus)();
  const {
    userSettings,
    authConfig
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_12__.useEnvironment)();
  const signIn = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_17__.useCoreSignIn)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_10__.useRouter)();
  const ctx = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_18__.useSignInContext)();
  const {
    afterSignInUrl,
    signUpUrl,
    waitlistUrl,
    isCombinedFlow,
    signUpIfMissingEnabled,
    navigateOnSetActive
  } = ctx;
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_19__.useSupportEmail)();
  const totalEnabledAuthMethods = (0,_hooks_useTotalEnabledAuthMethods_js__WEBPACK_IMPORTED_MODULE_20__.useTotalEnabledAuthMethods)();
  const identifierAttributes = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => (0,_common_constants_js__WEBPACK_IMPORTED_MODULE_21__.groupIdentifiers)(userSettings.enabledFirstFactorIdentifiers), [userSettings.enabledFirstFactorIdentifiers]);
  const alternativePhoneCodeChannels = userSettings.alternativePhoneCodeChannels;
  /**
  * Passkeys
  */
  const {
    isWebAuthnAutofillSupported
  } = useAutoFillPasskey();
  const onSecondFactor = () => navigate("factor-two");
  const authenticateWithPasskey = (0,_shared_js__WEBPACK_IMPORTED_MODULE_11__.useHandleAuthenticateWithPasskey)(onSecondFactor, "protect-check");
  const isWebSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_22__.useIsWebAuthnSupported)();
  const [identifierAttribute, setIdentifierAttribute] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!!ctx.initialValues?.phoneNumber && !(ctx.initialValues.emailAddress || ctx.initialValues.username) && identifierAttributes.includes("phone_number") ? "phone_number" : identifierAttributes[0] || "");
  const [hasSwitchedByAutofill, setHasSwitchedByAutofill] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const organizationTicket = (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_ticket") || "";
  const clerkStatus = (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_status") || "";
  const standardFormAttributes = userSettings.enabledFirstFactorIdentifiers;
  const web3FirstFactors = userSettings.web3FirstFactors;
  const authenticatableSocialStrategies = userSettings.authenticatableSocialStrategies;
  const passwordBasedInstance = userSettings.instanceIsPasswordBased;
  const {
    currentIdentifier,
    nextIdentifier
  } = (0,_common_constants_js__WEBPACK_IMPORTED_MODULE_21__.getIdentifierControlDisplayValues)(identifierAttributes, identifierAttribute);
  const instantPasswordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_23__.useFormControl)("password", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("formFieldLabel__password"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("formFieldInputPlaceholder__password")
  });
  const [alternativePhoneCodeProvider, setAlternativePhoneCodeProvider] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);
  const showAlternativePhoneCodeProviders = userSettings.alternativePhoneCodeChannels.length > 0;
  const onAlternativePhoneCodeUseAnotherMethod = () => {
    setAlternativePhoneCodeProvider(null);
  };
  const onAlternativePhoneCodeProviderClick = phoneCodeChannel => {
    setAlternativePhoneCodeProvider((0,_clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_5__.getAlternativePhoneCodeProviderData)(phoneCodeChannel) || null);
  };
  const ctxInitialValues = ctx.initialValues || {};
  const initialValues = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => ({
    email_address: ctxInitialValues.emailAddress,
    email_address_username: ctxInitialValues.emailAddress || ctxInitialValues.username,
    username: ctxInitialValues.username,
    phone_number: ctxInitialValues.phoneNumber
  }), [ctx.initialValues]);
  const hasSocialOrWeb3Buttons = !!authenticatableSocialStrategies.length || !!web3FirstFactors.length || !!alternativePhoneCodeChannels.length;
  const [shouldAutofocus, setShouldAutofocus] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(!(0,_utils_isMobileDevice_js__WEBPACK_IMPORTED_MODULE_24__.isMobileDevice)() && !hasSocialOrWeb3Buttons);
  const [captchaIsInteractive, setCaptchaIsInteractive] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const textIdentifierField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_23__.useFormControl)("identifier", initialValues[identifierAttribute] || "", {
    ...currentIdentifier,
    isRequired: true,
    transformer: value => value.trim()
  });
  const phoneIdentifierField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_23__.useFormControl)("identifier", initialValues["phone_number"] || "", {
    ...currentIdentifier,
    isRequired: true
  });
  const identifierField = identifierAttribute === "phone_number" ? phoneIdentifierField : textIdentifierField;
  const switchToNextIdentifier = () => {
    setIdentifierAttribute(i => identifierAttributes[(identifierAttributes.indexOf(i) + 1) % identifierAttributes.length]);
    setShouldAutofocus(true);
    setHasSwitchedByAutofill(false);
  };
  const handlePhoneNumberPaste = value => {
    textIdentifierField.setValue(initialValues[identifierAttribute] || "");
    phoneIdentifierField.setValue(value);
    setIdentifierAttribute("phone_number");
    setShouldAutofocus(true);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    if (identifierField.value.startsWith("+") && identifierAttributes.includes("phone_number") && identifierAttribute !== "phone_number" && !hasSwitchedByAutofill) {
      handlePhoneNumberPaste(identifierField.value);
      setHasSwitchedByAutofill(true);
    }
  }, [identifierField.value, identifierAttributes]);
  const buildSignInParams = fields => {
    const hasPassword = fields.some(f => f.name === "password" && !!f.value);
    /**
    * FAPI will return an error when password is submitted but the user's email matches requires enterprise sso authentication.
    * We need to strip password from the create request, and reconstruct it later.
    */
    if (!hasPassword || userSettings.enterpriseSSO.enabled) fields = fields.filter(f => f.name !== "password");
    return {
      ...(0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_23__.buildRequest)(fields),
      ...(hasPassword && !userSettings.enterpriseSSO.enabled && {
        strategy: "password"
      })
    };
  };
  const safePasswordSignInForEnterpriseSSOInstance = (signInCreatePromise, fields) => {
    return signInCreatePromise.then(signInResource => {
      if (!userSettings.enterpriseSSO.enabled) return signInResource;
      /**
      * For instances with Enterprise SSO enabled, perform sign in with password only when it is allowed for the identified user.
      */
      const passwordField = fields.find(f => f.name === "password")?.value;
      if (!passwordField || signInResource.supportedFirstFactors?.some(ff => ff.strategy === "enterprise_sso")) return signInResource;
      return signInResource.attemptFirstFactor({
        strategy: "password",
        password: passwordField
      });
    });
  };
  const signInWithFields = async (fields, options) => {
    const preferredAlternativePhoneChannel = alternativePhoneCodeProvider?.channel || (0,_utils_js__WEBPACK_IMPORTED_MODULE_25__.getPreferredAlternativePhoneChannel)(fields, authConfig.preferredChannels, "identifier");
    if (preferredAlternativePhoneChannel) {
      const noop = () => {};
      fields.push({
        id: "strategy",
        value: "phone_code",
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
      fields.push({
        id: "channel",
        value: preferredAlternativePhoneChannel,
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
    }
    try {
      const hasPassword = fields.some(f => f.name === "password" && !!f.value);
      const signUpAttribute = (0,_utils_js__WEBPACK_IMPORTED_MODULE_25__.getSignUpAttributeFromIdentifier)(identifierField);
      const shouldSignUpIfMissing = signUpIfMissingEnabled && signUpAttribute !== "username" && !hasPassword;
      const res = await safePasswordSignInForEnterpriseSSOInstance(signIn.create({
        ...buildSignInParams(fields),
        ...(shouldSignUpIfMissing && {
          signUpIfMissing: true
        })
      }), fields);
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_26__.navigateOnSignInProtectGate)(res, navigate, "protect-check")) return;
      switch (res.status) {
        case "needs_identifier":
          if ((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_27__.shouldHandOffUnidentifiedToEnterpriseConnection)(res)) await authenticateWithEnterpriseSSO();
          break;
        case "needs_first_factor":
          if (!(0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_27__.shouldHandOffToEnterpriseConnection)(res)) {
            if (options?.resetPasswordIntent) return navigate("factor-one", {
              searchParams: new URLSearchParams({
                [_shared_js__WEBPACK_IMPORTED_MODULE_11__.SIGN_IN_RESET_PASSWORD_INTENT_PARAM]: "true"
              })
            });
            return navigate("factor-one");
          }
          return await authenticateWithEnterpriseSSO();
        case "needs_second_factor":
          return navigate("factor-two");
        case "needs_client_trust":
          return navigate("client-trust");
        case "complete":
          return clerk.setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        default:
          console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidFAPIResponse)(res.status, supportEmail));
          return;
      }
    } catch (e) {
      return attemptToRecoverFromSignInError(e);
    }
  };
  const authenticateWithEnterpriseSSO = async () => {
    const redirectUrl = ctx.ssoCallbackUrl;
    const redirectUrlComplete = ctx.afterSignInUrl || "/";
    try {
      await signIn.authenticateWithRedirect({
        strategy: "enterprise_sso",
        redirectUrl,
        redirectUrlComplete,
        oidcPrompt: ctx.oidcPrompt,
        continueSignIn: true
      });
    } catch (err) {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_26__.isProtectCheckRequiredError)(err) && (0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_26__.navigateOnSignInProtectGate)(signIn, navigate, "protect-check")) return;
      throw err;
    }
  };
  const attemptToRecoverFromSignInError = async e => {
    if (!e.errors) return;
    const instantPasswordError = e.errors.find(e => e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.INVALID_STRATEGY_FOR_USER || e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.FORM_PASSWORD_INCORRECT || e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.FORM_PASSWORD_PWNED);
    const sessionAlreadyExistsError = e.errors.find(e => e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SESSION_EXISTS);
    const alreadySignedInError = e.errors.find(e => e.code === "identifier_already_signed_in");
    const accountDoesNotExistError = e.errors.find(e => e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.INVITATION_ACCOUNT_NOT_EXISTS || e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.FORM_IDENTIFIER_NOT_FOUND);
    if (instantPasswordError) await signInWithFields([identifierField]);else if (sessionAlreadyExistsError) await clerk.setActive({
      session: clerk.client.lastActiveSessionId,
      navigate: async _ref2 => {
        let {
          session,
          decorateUrl
        } = _ref2;
        await navigateOnSetActive({
          session,
          redirectUrl: afterSignInUrl,
          decorateUrl
        });
      }
    });else if (alreadySignedInError) {
      const sid = alreadySignedInError.meta.sessionId;
      await clerk.setActive({
        session: sid,
        navigate: async _ref3 => {
          let {
            session,
            decorateUrl
          } = _ref3;
          await navigateOnSetActive({
            session,
            redirectUrl: afterSignInUrl,
            decorateUrl
          });
        }
      });
    } else if (isCombinedFlow && accountDoesNotExistError) {
      const attribute = (0,_utils_js__WEBPACK_IMPORTED_MODULE_25__.getSignUpAttributeFromIdentifier)(identifierField);
      if (userSettings.signUp.mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.SIGN_UP_MODES.WAITLIST) return navigate(clerk.buildWaitlistUrl(attribute === "emailAddress" ? {
        initialValues: {
          [attribute]: identifierField.value
        }
      } : {}));
      const redirectUrl = ctx.ssoCallbackUrl;
      const redirectUrlComplete = ctx.afterSignUpUrl || "/";
      return (0,_handleCombinedFlowTransfer_js__WEBPACK_IMPORTED_MODULE_28__.handleCombinedFlowTransfer)({
        afterSignUpUrl: ctx.afterSignUpUrl || "/",
        clerk,
        handleError: e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_29__.handleError)(e, [identifierField, instantPasswordField], card.setError),
        identifierAttribute: attribute,
        identifierValue: identifierField.value,
        navigate,
        organizationTicket,
        signUpMode: userSettings.signUp.mode,
        redirectUrl,
        redirectUrlComplete,
        oidcPrompt: ctx.oidcPrompt,
        navigateOnSetActive,
        passwordEnabled: userSettings.attributes.password?.required ?? false,
        alternativePhoneCodeChannel: alternativePhoneCodeProvider?.channel || (0,_utils_js__WEBPACK_IMPORTED_MODULE_25__.getPreferredAlternativePhoneChannelForCombinedFlow)(authConfig.preferredChannels, attribute, identifierField.value),
        unsafeMetadata: ctx.unsafeMetadata
      });
    } else (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_29__.handleError)(e, [identifierField, instantPasswordField], card.setError);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (!organizationTicket) return;
    if (clerkStatus === "sign_up") {
      const paramsToForward = new URLSearchParams();
      if (organizationTicket) paramsToForward.set("__clerk_ticket", organizationTicket);
      navigate(isCombinedFlow ? `create` : signUpUrl, {
        searchParams: paramsToForward
      });
      return;
    }
    status.setLoading();
    card.setLoading();
    signIn.create({
      strategy: "ticket",
      ticket: organizationTicket
    }).then(res => {
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_26__.navigateOnSignInProtectGate)(res, navigate, "protect-check")) return;
      switch (res.status) {
        case "needs_first_factor":
          if (!(0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_27__.shouldHandOffToEnterpriseConnection)(res)) return navigate("factor-one");
          return authenticateWithEnterpriseSSO();
        case "needs_second_factor":
          return navigate("factor-two");
        case "needs_client_trust":
          return navigate("client-trust");
        case "complete":
          (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.removeClerkQueryParam)("__clerk_ticket");
          return clerk.setActive({
            session: res.createdSessionId,
            navigate: async _ref4 => {
              let {
                session,
                decorateUrl
              } = _ref4;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        default:
          console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidFAPIResponse)(res.status, supportEmail));
          return;
      }
    }).catch(err => {
      return attemptToRecoverFromSignInError(err);
    }).finally(() => {
      if (!!(0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_27__.hasOnlyEnterpriseSSOFirstFactors)(signIn)) return;
      status.setIdle();
      card.setIdle();
    });
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    async function handleOauthError() {
      const defaultErrorHandler = () => {
        card.setError("Unable to complete action at this time. If the problem persists please contact support.");
      };
      const error = signIn?.firstFactorVerification?.error;
      if (error) {
        if (!card.error) switch (error.code) {
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.NOT_ALLOWED_TO_SIGN_UP:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.OAUTH_ACCESS_DENIED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.NOT_ALLOWED_ACCESS:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SAML_USER_ATTRIBUTE_MISSING:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.OAUTH_EMAIL_DOMAIN_RESERVED_BY_SAML:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.USER_LOCKED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.EXTERNAL_ACCOUNT_NOT_FOUND:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SIGN_UP_MODE_RESTRICTED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SIGN_UP_MODE_RESTRICTED_WAITLIST:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.ENTERPRISE_SSO_USER_ATTRIBUTE_MISSING:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.ENTERPRISE_SSO_EMAIL_ADDRESS_DOMAIN_MISMATCH:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.ENTERPRISE_SSO_HOSTED_DOMAIN_MISMATCH:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SAML_EMAIL_ADDRESS_DOMAIN_MISMATCH:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.ORGANIZATION_MEMBERSHIP_QUOTA_EXCEEDED_FOR_SSO:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.CAPTCHA_INVALID:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.FRAUD_DEVICE_BLOCKED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.FRAUD_ACTION_BLOCKED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SIGNUP_RATE_LIMIT_EXCEEDED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.USER_BANNED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.USER_DEACTIVATED:
            card.setError(error);
            break;
          default:
            defaultErrorHandler();
        }
        await signIn.create({});
      }
    }
    handleOauthError();
  }, []);
  const handleFirstPartySubmit = async e => {
    e.preventDefault();
    return signInWithFields([identifierField, instantPasswordField]);
  };
  const handleForgotPasswordClick = e => {
    e.preventDefault();
    const form = e.currentTarget.closest("form");
    if (form && !form.reportValidity()) return;
    signInWithFields([identifierField], {
      resetPasswordIntent: true
    });
  };
  const DynamicField = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return {
      tel: _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PhoneInput,
      password: _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PasswordInput,
      text: _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PlainInput,
      email: _elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PlainInput
    }[identifierField.type];
  }, [identifierField.type]);
  if (status.isLoading || clerkStatus === "sign_up") return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_32__.LoadingCard, {});
  const {
    action,
    validLastAuthenticationStrategies,
    ...identifierFieldProps
  } = identifierField.props;
  const lastAuthenticationStrategy = clerk.client?.lastAuthenticationStrategy;
  const isIdentifierLastAuthenticationStrategy = lastAuthenticationStrategy && totalEnabledAuthMethods > 1 ? validLastAuthenticationStrategies?.has(lastAuthenticationStrategy) : false;
  const blockedDetails = (0,_utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_33__.actionBlockedDetailsFrom)(card.rawError);
  if (blockedDetails) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_34__.ActionBlockedCard, {
    details: blockedDetails
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_35__.Flow.Part, {
    part: "start",
    children: !alternativePhoneCodeProvider ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_37__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_37__.Header.Title, {
            localizationKey: isCombinedFlow ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.titleCombined") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_37__.Header.Subtitle, {
            localizationKey: isCombinedFlow ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.subtitleCombined") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.subtitle"),
            sx: {
              "&:empty": {
                display: "none"
              }
            }
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_38__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_39__.descriptors.main,
          gap: 6,
          ...(0,_clerk_shared_inert__WEBPACK_IMPORTED_MODULE_8__.inertProps)(captchaIsInteractive),
          sx: captchaIsInteractive ? {
            display: "none"
          } : void 0,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_40__.SocialButtonsReversibleContainerWithDivider, {
            children: [hasSocialOrWeb3Buttons && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_SignInSocialButtons_js__WEBPACK_IMPORTED_MODULE_41__.SignInSocialButtons, {
              enableWeb3Providers: true,
              enableOAuthProviders: true,
              enableAlternativePhoneCodeProviders: showAlternativePhoneCodeProviders,
              onAlternativePhoneCodeProviderClick
            }), standardFormAttributes.length ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.Root, {
              onSubmit: handleFirstPartySubmit,
              gap: 8,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_38__.Col, {
                gap: 6,
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.ControlRow, {
                  elementId: identifierField.id,
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(DynamicField, {
                    actionLabel: nextIdentifier?.action,
                    onActionClicked: switchToNextIdentifier,
                    ...identifierFieldProps,
                    autoFocus: shouldAutofocus,
                    autoComplete: isWebAuthnAutofillSupported ? `${currentIdentifier.autoComplete} webauthn` : currentIdentifier.autoComplete,
                    isLastAuthenticationStrategy: isIdentifierLastAuthenticationStrategy
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(InstantPasswordRow, {
                  field: passwordBasedInstance ? instantPasswordField : void 0,
                  onForgotPasswordClick: handleForgotPasswordClick
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_38__.Col, {
                center: true,
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.SubmitButton, {
                  hasArrow: true
                })
              })]
            }) : null]
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_42__.CaptchaElement, {
          gapless: true,
          onInteractiveChange: setCaptchaIsInteractive
        }), userSettings.attributes.passkey?.enabled && userSettings.passkeySettings.show_sign_in_button && isWebSupported && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Action, {
          elementId: "usePasskey",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.actionLink__use_passkey"),
            onClick: () => authenticateWithPasskey({
              flow: "discoverable"
            })
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Footer, {
        children: [userSettings.signUp.mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.SIGN_UP_MODES.PUBLIC && !isCombinedFlow && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Action, {
          elementId: "signIn",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.actionLink"),
            to: clerk.buildUrlWithAuth(signUpUrl)
          })]
        }), userSettings.signUp.mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.SIGN_UP_MODES.WAITLIST && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.Action, {
          elementId: "signIn",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.actionText__join_waitlist")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_36__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("signIn.start.actionLink__join_waitlist"),
            to: clerk.buildUrlWithAuth(waitlistUrl)
          })]
        })]
      })]
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_SignInAlternativePhoneCodePhoneNumberCard_js__WEBPACK_IMPORTED_MODULE_43__.SignInAlternativePhoneCodePhoneNumberCard, {
      handleSubmit: handleFirstPartySubmit,
      phoneNumberFormState: phoneIdentifierField,
      onUseAnotherMethod: onAlternativePhoneCodeUseAnotherMethod,
      phoneCodeProvider: alternativePhoneCodeProvider
    })
  });
}
const InstantPasswordRow = _ref5 => {
  let {
    field,
    onForgotPasswordClick
  } = _ref5;
  const [autofilled, setAutofilled] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(null);
  const show = !!(autofilled || field?.value);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect)(() => {
    const intervalId = setInterval(() => {
      if (ref?.current) {
        const autofilled = window.getComputedStyle(ref.current, ":autofill").animationName === "onAutoFillStart" || !!ref.current?.matches("*:-webkit-autofill");
        if (autofilled) {
          setAutofilled(autofilled);
          clearInterval(intervalId);
        }
      }
    }, 500);
    return () => {
      clearInterval(intervalId);
    };
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => {
    if (field?.value && field.value !== "") setAutofilled(false);
  }, [field?.value]);
  if (!field) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.ControlRow, {
    elementId: field.id,
    "aria-hidden": show ? void 0 : true,
    sx: show ? void 0 : {
      position: "absolute",
      opacity: 0,
      height: 0,
      overflow: "hidden",
      pointerEvents: "none",
      marginTop: "-1rem"
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_31__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_30__.Form.PasswordInput, {
      ...field.props,
      actionLabel: show ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_15__.localizationKeys)("formFieldAction__forgotPassword") : void 0,
      onActionClicked: show ? onForgotPasswordClick : void 0,
      tabIndex: show ? void 0 : -1,
      ref
    })
  });
};
const SignInStart = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_44__.withRedirectToSignInTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_44__.withRedirectToAfterSignIn)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__.withCardStateProvider)(SignInStartInternal)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/enterpriseSSOFactors.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/enterpriseSSOFactors.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getEnterpriseConnectionFactors": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_enterpriseSSOFactors__WEBPACK_IMPORTED_MODULE_0__.getEnterpriseConnectionFactors),
/* harmony export */   "getSSOBypassFactor": () => (/* binding */ getSSOBypassFactor),
/* harmony export */   "hasMultipleEnterpriseConnections": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_enterpriseSSOFactors__WEBPACK_IMPORTED_MODULE_0__.hasMultipleEnterpriseConnections),
/* harmony export */   "hasOnlyEnterpriseSSOFirstFactors": () => (/* binding */ hasOnlyEnterpriseSSOFirstFactors),
/* harmony export */   "shouldHandOffToEnterpriseConnection": () => (/* binding */ shouldHandOffToEnterpriseConnection),
/* harmony export */   "shouldHandOffUnidentifiedToEnterpriseConnection": () => (/* binding */ shouldHandOffUnidentifiedToEnterpriseConnection)
/* harmony export */ });
/* harmony import */ var _clerk_shared_internal_clerk_js_enterpriseSSOFactors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/enterpriseSSOFactors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/enterpriseSSOFactors.mjs");


//#region src/components/SignIn/enterpriseSSOFactors.ts
/**
* Whether every supported first factor hands off to an enterprise connection, i.e. there is no
* factor the sign-in card could render instead.
*/
function hasOnlyEnterpriseSSOFirstFactors(signIn) {
  if (!signIn.supportedFirstFactors?.length) return false;
  return signIn.supportedFirstFactors.every(ff => ff.strategy === "enterprise_sso");
}
/**
* Returns the email code factor a sign-in may fall back to, or `null`.
* @experimental
*/
function getSSOBypassFactor(signIn) {
  if (!signIn.supportedFirstFactors?.some(factor => factor.strategy === "enterprise_sso")) return null;
  return signIn.ssoBypassFirstFactors?.find(factor => factor.strategy === "email_code") ?? null;
}
/**
* Whether the sign-in should be handed straight to an enterprise connection rather than rendered
* as a first factor: SSO is the only way in, there is a single connection to hand off to, and the
* user has no SSO bypass to choose instead.
*
* Every place that continues a sign-in has to ask this — an SSO-only sign-in has no first factor
* to render, so routing it to the factor-one card leaves the user on alternative methods with no
* way to reach their identity provider. A connection choice and an SSO bypass are the exceptions:
* both are choices, and the factor-one card presents them.
*/
function shouldHandOffToEnterpriseConnection(signIn) {
  return hasOnlyEnterpriseSSOFirstFactors(signIn) && !(0,_clerk_shared_internal_clerk_js_enterpriseSSOFactors__WEBPACK_IMPORTED_MODULE_0__.hasMultipleEnterpriseConnections)(signIn.supportedFirstFactors ?? null) && !getSSOBypassFactor(signIn);
}
/**
* Whether an unidentified sign-in (`needs_identifier`) should be handed to an enterprise connection:
* the instance offers one as a first factor, and it identifies the user itself.
*/
function shouldHandOffUnidentifiedToEnterpriseConnection(signIn) {
  return !!signIn.supportedFirstFactors?.some(ff => ff.strategy === "enterprise_sso");
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleCombinedFlowTransfer.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleCombinedFlowTransfer.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "handleCombinedFlowTransfer": () => (/* binding */ handleCombinedFlowTransfer)
/* harmony export */ });
/* harmony import */ var _lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lazy-sign-up.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/lazy-sign-up.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");



//#region src/components/SignIn/handleCombinedFlowTransfer.ts
/**
* This function is used to handle transfering from a sign in to a sign up when SignIn is rendered as the combined flow.
* There is special logic to handle transfer email-based sign ups directly to verification, bypassing the initial sign up form.
*/
function handleCombinedFlowTransfer(_ref) {
  let {
    identifierAttribute,
    identifierValue,
    signUpMode,
    navigate,
    organizationTicket,
    afterSignUpUrl,
    clerk,
    handleError,
    redirectUrl,
    redirectUrlComplete,
    oidcPrompt,
    passwordEnabled,
    navigateOnSetActive,
    alternativePhoneCodeChannel,
    unsafeMetadata
  } = _ref;
  if (signUpMode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__.SIGN_UP_MODES.WAITLIST) return navigate(clerk.buildWaitlistUrl(identifierAttribute === "emailAddress" ? {
    initialValues: {
      [identifierAttribute]: identifierValue
    }
  } : {}));
  clerk.client.signUp[identifierAttribute] = identifierValue;
  const paramsToForward = new URLSearchParams();
  if (organizationTicket) paramsToForward.set("__clerk_ticket", organizationTicket);
  const alternativePhoneCodeChannelParams = alternativePhoneCodeChannel ? {
    strategy: "phone_code",
    channel: alternativePhoneCodeChannel
  } : {};
  if (!passwordEnabled && !hasOptionalFields(clerk.client.signUp, identifierAttribute) && (identifierAttribute === "emailAddress" || identifierAttribute === "phoneNumber")) return clerk.client.signUp.create({
    [identifierAttribute]: identifierValue,
    ...alternativePhoneCodeChannelParams,
    unsafeMetadata
  }).then(async res => {
    return (await (0,_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_1__.lazyCompleteSignUpFlow)())({
      signUp: res,
      verifyEmailPath: "create/verify-email-address",
      verifyPhonePath: "create/verify-phone-number",
      protectCheckPath: "create/protect-check",
      handleComplete: () => clerk.setActive({
        session: res.createdSessionId,
        navigate: async _ref2 => {
          let {
            session,
            decorateUrl
          } = _ref2;
          await navigateOnSetActive({
            session,
            redirectUrl: afterSignUpUrl,
            decorateUrl
          });
        }
      }),
      navigate,
      redirectUrl,
      redirectUrlComplete,
      oidcPrompt
    });
  }).catch(err => handleError(err));
  return navigate(`create`, {
    searchParams: paramsToForward
  });
}
function hasOptionalFields(signUp, identifierAttribute) {
  return signUp.optionalFields.filter(field => {
    if (field.startsWith("oauth_") || field.startsWith("web3_") || field === "enterprise_sso") return false;
    if (field === "password") return false;
    if (identifierAttribute === "phoneNumber" && field === "phone_number") return false;
    return true;
  }).length > 0;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "isProtectCheckRequiredError": () => (/* binding */ isProtectCheckRequiredError),
/* harmony export */   "isSignInPendingOAuthTransfer": () => (/* binding */ isSignInPendingOAuthTransfer),
/* harmony export */   "isSignInProtectGated": () => (/* binding */ isSignInProtectGated),
/* harmony export */   "navigateOnSignInProtectGate": () => (/* binding */ navigateOnSignInProtectGate),
/* harmony export */   "resumeSignInAfterProtectCheck": () => (/* binding */ resumeSignInAfterProtectCheck)
/* harmony export */ });
/* harmony import */ var _enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./enterpriseSSOFactors.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/enterpriseSSOFactors.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");




//#region src/components/SignIn/handleProtectCheck.ts
/**
* Detects whether a sign-in response is gated by Clerk Protect.
*
* The `protectCheck` field is the authoritative gating signal; new SDKs / newer servers
* also surface `status === 'needs_protect_check'`. Either signal triggers navigation
* to the protect-check route.
*/
function isSignInProtectGated(signIn) {
  return !!signIn.protectCheck || signIn.status === "needs_protect_check";
}
/**
* Single choke point for routing a Clerk Protect gate during sign-in.
*
* Every sign-in operation that returns a `SignInResource` (create, attempt/prepare first/second
* factor, passkey, reset-password, web3, …) can be gated mid-flow, and a missed call site strands
* the user at the previous step. Funnel them all through this helper: call it right after the
* operation resolves and `return` when it returns `true`, before dispatching on `signIn.status`.
*
* The `protectCheckPath` is supplied per call site because the prebuilt UI mounts sign-in steps at
* different route depths — `SignInStart` (index) reaches the route at `'protect-check'`, the factor
* cards reach it at `'../protect-check'`.
*
* @returns `true` if the response was gated and navigation was issued (caller should stop).
*/
function navigateOnSignInProtectGate(signIn, navigate, protectCheckPath) {
  if (isSignInProtectGated(signIn)) {
    navigate(protectCheckPath);
    return true;
  }
  return false;
}
/**
* Whether `err` is the error `authenticateWithRedirect` throws when a challenge stopped it before it
* could redirect. The sign-in has already been updated and is sitting on the gate, so the caller
* routes to the challenge rather than showing the error.
*/
function isProtectCheckRequiredError(err) {
  if (typeof err !== "object" || err === null) return false;
  return (0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err) && err.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_1__.ERROR_CODES.PROTECT_CHECK_REQUIRED;
}
/**
* Whether this sign-in is waiting to become a sign-up.
*/
function isSignInPendingOAuthTransfer(signIn) {
  return signIn.firstFactorVerification?.status === "transferable";
}
function resumeSignInAfterProtectCheck(signIn, _ref) {
  let {
    navigate,
    resumeEnterpriseSSO,
    resumeOAuthContinuation,
    startedAsOAuthTransfer
  } = _ref;
  if (isSignInProtectGated(signIn)) return navigate(".");
  switch (signIn.status) {
    case "needs_first_factor":
      if ((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_2__.shouldHandOffToEnterpriseConnection)(signIn)) return resumeEnterpriseSSO();
      return navigate("../factor-one");
    case "needs_second_factor":
      return navigate("../factor-two");
    case "needs_client_trust":
      return navigate("../client-trust");
    case "needs_new_password":
      return navigate("../reset-password");
    case "needs_identifier":
      if (startedAsOAuthTransfer || isSignInPendingOAuthTransfer(signIn)) return resumeOAuthContinuation();
      if ((0,_enterpriseSSOFactors_js__WEBPACK_IMPORTED_MODULE_2__.shouldHandOffUnidentifiedToEnterpriseConnection)(signIn)) return resumeEnterpriseSSO();
      return navigate("..");
    default:
      return startedAsOAuthTransfer || isSignInPendingOAuthTransfer(signIn) ? resumeOAuthContinuation() : navigate("..");
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleSignUpIfMissingTransfer.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleSignUpIfMissingTransfer.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "handleSignUpIfMissingTransfer": () => (/* binding */ handleSignUpIfMissingTransfer)
/* harmony export */ });
/* harmony import */ var _utils_windowNavigate_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/windowNavigate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js");
/* harmony import */ var _buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_navigateToNextStepSignUp__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/navigateToNextStepSignUp */ "./node_modules/@clerk/shared/dist/internal/clerk-js/navigateToNextStepSignUp.mjs");





//#region src/components/SignIn/handleSignUpIfMissingTransfer.ts
/**
* Handles transferring from sign-in to sign-up when the backend returns
* `firstFactorVerification.status === 'transferable'` (i.e. the user does not
* exist and `signUpIfMissing` was used).
*
* This mirrors the OAuth transfer handling in `_handleRedirectCallback`, but
* navigates with paths relative to the combined `<SignIn withSignUp>` flow so
* the transferred sign-up stays inside the mounted component (an absolute
* `signUpUrl`-based URL would leave the component and trigger a full page
* reload, or break apps without a standalone SignUp route).
*
* `navigate` must come from a route mounted directly under the SignIn root
* (e.g. `factor-one`), so the sign-up screens nested at `create/...` resolve
* as `../create/...`.
*/
async function handleSignUpIfMissingTransfer(_ref) {
  let {
    clerk,
    navigate,
    afterSignUpUrl,
    navigateOnSetActive,
    unsafeMetadata
  } = _ref;
  const res = await clerk.client.signUp.create({
    transfer: true,
    unsafeMetadata
  });
  switch (res.status) {
    case "complete":
      return clerk.setActive({
        session: res.createdSessionId,
        navigate: async _ref2 => {
          let {
            session,
            decorateUrl
          } = _ref2;
          if (session.currentTask) {
            await navigateOnSetActive({
              session,
              redirectUrl: afterSignUpUrl,
              decorateUrl
            });
            return;
          }
          (0,_utils_windowNavigate_js__WEBPACK_IMPORTED_MODULE_2__.clerkWindowNavigate)(clerk, decorateUrl(afterSignUpUrl));
        }
      });
    case "missing_requirements":
      return (0,_clerk_shared_internal_clerk_js_navigateToNextStepSignUp__WEBPACK_IMPORTED_MODULE_1__.navigateToNextStepSignUp)({
        signUp: res,
        ...(0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_3__.signUpStepUrls)("../create/"),
        navigate
      });
    default:
      throw new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError(`Unexpected sign-up status after transfer: ${res.status}`, {
        code: "sign_up_transfer_unexpected_status"
      });
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/index.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/index.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignIn": () => (/* binding */ SignIn),
/* harmony export */   "SignInModal": () => (/* binding */ SignInModal)
/* harmony export */ });
/* harmony import */ var _lazyModules_components_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../lazyModules/components.js */ "./node_modules/@clerk/ui/dist/no-rhc/lazyModules/components.js");
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../router/VirtualRouter.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../contexts/CoreSessionContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../common/EmailLinkCompleteFlowCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkCompleteFlowCard.js");
/* harmony import */ var _hooks_usePreloadTasks_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../hooks/usePreloadTasks.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePreloadTasks.js");
/* harmony import */ var _SignInFactorOneSolanaWalletsCard_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./SignInFactorOneSolanaWalletsCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOneSolanaWalletsCard.js");
/* harmony import */ var _utils_normalizeRoutingOptions_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../utils/normalizeRoutingOptions.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/normalizeRoutingOptions.js");
/* harmony import */ var _buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./lazy-sign-up.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/lazy-sign-up.js");
/* harmony import */ var _ResetPassword_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./ResetPassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPassword.js");
/* harmony import */ var _ResetPasswordSuccess_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./ResetPasswordSuccess.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/ResetPasswordSuccess.js");
/* harmony import */ var _SignInAccountSwitcher_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./SignInAccountSwitcher.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInAccountSwitcher.js");
/* harmony import */ var _SignInClientTrust_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./SignInClientTrust.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInClientTrust.js");
/* harmony import */ var _SignInEmailLinkVerify_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./SignInEmailLinkVerify.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInEmailLinkVerify.js");
/* harmony import */ var _SignInFactorOne_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SignInFactorOne.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorOne.js");
/* harmony import */ var _SignInFactorTwo_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./SignInFactorTwo.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInFactorTwo.js");
/* harmony import */ var _SignInProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SignInProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInProtectCheck.js");
/* harmony import */ var _SignInSSOCallback_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./SignInSSOCallback.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInSSOCallback.js");
/* harmony import */ var _SignInStart_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ./SignInStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/SignInStart.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





























//#region src/components/SignIn/index.tsx
function RedirectToSignIn() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    clerk.redirectToSignIn();
  }, [clerk]);
  return null;
}
function SignInRoutes() {
  const signInContext = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__.useSignInContext)();
  const signUpContext = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.useSignUpContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__.Flow.Root, {
    flow: "signIn",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_6__.Switch, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "protect-check",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.SignInProtectCheck, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "factor-one",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorOne_js__WEBPACK_IMPORTED_MODULE_9__.SignInFactorOne, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "factor-two",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorTwo_js__WEBPACK_IMPORTED_MODULE_10__.SignInFactorTwo, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "client-trust",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInClientTrust_js__WEBPACK_IMPORTED_MODULE_11__.SignInClientTrust, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "reset-password",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ResetPassword_js__WEBPACK_IMPORTED_MODULE_12__.ResetPassword, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "reset-password-success",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ResetPasswordSuccess_js__WEBPACK_IMPORTED_MODULE_13__.ResetPasswordSuccess, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "sso-callback",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInSSOCallback_js__WEBPACK_IMPORTED_MODULE_14__.SignInSSOCallback, {
          ...(0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_15__.buildSignInOAuthCallbackParams)(signInContext)
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "choose",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInAccountSwitcher_js__WEBPACK_IMPORTED_MODULE_16__.SignInAccountSwitcher, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "choose-wallet",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInFactorOneSolanaWalletsCard_js__WEBPACK_IMPORTED_MODULE_17__.SignInFactorOneSolanaWalletsCard, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "verify",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInEmailLinkVerify_js__WEBPACK_IMPORTED_MODULE_18__.SignInEmailLinkVerify, {})
      }), signInContext.isCombinedFlow && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "create",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "protect-check",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpProtectCheck, {
            oauthCallbackParams: (0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_15__.buildCombinedFlowOAuthCallbackParams)(signUpContext)
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "verify-email-address",
          canActivate: clerk => !!clerk.client.signUp.emailAddress,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpVerifyEmail, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "verify-phone-number",
          canActivate: clerk => !!clerk.client.signUp.phoneNumber,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpVerifyPhone, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "sso-callback",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpSSOCallback, {
            ...(0,_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_15__.buildCombinedFlowOAuthCallbackParams)(signUpContext)
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "verify",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_20__.SignUpEmailLinkFlowComplete, {
            redirectUrlComplete: signUpContext.afterSignUpUrl,
            ssoCallbackUrl: signUpContext.ssoCallbackUrl,
            oidcPrompt: signUpContext.oidcPrompt,
            verifyEmailPath: "../verify-email-address",
            verifyPhonePath: "../verify-phone-number",
            continuePath: "../continue"
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "continue",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
            path: "protect-check",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpProtectCheck, {
              continuePath: ".."
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
            path: "verify-email-address",
            canActivate: clerk => !!clerk.client.signUp.emailAddress,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpVerifyEmail, {})
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
            path: "verify-phone-number",
            canActivate: clerk => !!clerk.client.signUp.phoneNumber,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpVerifyPhone, {})
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpContinue, {})
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "tasks",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazyModules_components_js__WEBPACK_IMPORTED_MODULE_21__.SessionTasks, {
            redirectUrlComplete: signInContext.afterSignUpUrl
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "enterprise-connections",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpEnterpriseConnections, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          index: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.LazySignUpStart, {})
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "tasks",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazyModules_components_js__WEBPACK_IMPORTED_MODULE_21__.SessionTasks, {
          redirectUrlComplete: signInContext.afterSignInUrl
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        index: true,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignInStart_js__WEBPACK_IMPORTED_MODULE_22__.SignInStart, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RedirectToSignIn, {})
      })]
    })
  });
}
const usePreloadSignUp = function () {
  let enabled = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
  return (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_23__.useFetch)(enabled ? _lazy_sign_up_js__WEBPACK_IMPORTED_MODULE_19__.preloadSignUp : void 0, "preloadComponent", {
    staleTime: Infinity
  });
};
function SignInRoot() {
  const signInContext = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__.useSignInContext)();
  const normalizedSignUpContext = {
    componentName: "SignUp",
    emailLinkRedirectUrl: signInContext.emailLinkRedirectUrl,
    ssoCallbackUrl: signInContext.ssoCallbackUrl,
    oidcPrompt: signInContext.oidcPrompt,
    forceRedirectUrl: signInContext.signUpForceRedirectUrl,
    fallbackRedirectUrl: signInContext.signUpFallbackRedirectUrl,
    signInUrl: signInContext.signInUrl,
    unsafeMetadata: signInContext.unsafeMetadata,
    ...(0,_utils_normalizeRoutingOptions_js__WEBPACK_IMPORTED_MODULE_24__.normalizeRoutingOptions)({
      routing: signInContext?.routing,
      path: signInContext?.path
    })
  };
  /**
  * Preload Sign Up when in Combined Flow.
  */
  usePreloadSignUp(signInContext.isCombinedFlow);
  (0,_hooks_usePreloadTasks_js__WEBPACK_IMPORTED_MODULE_25__.usePreloadTasks)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.SignUpContext.Provider, {
    value: normalizedSignUpContext,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(SignInRoutes, {})
  });
}
SignInRoutes.displayName = "SignIn";
const SignIn = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_26__.withCoreSessionSwitchGuard)(SignInRoot);
const InternalSignIn = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_26__.withCoreSessionSwitchGuard)(SignInRoot);
const SignInModal = props => {
  const signInProps = {
    signUpUrl: `/${_router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_27__.VIRTUAL_ROUTER_BASE_PATH}/sign-up`,
    waitlistUrl: `/${_router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_27__.VIRTUAL_ROUTER_BASE_PATH}/waitlist`,
    ...props
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
    path: "sign-in",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_2__.SignInContext.Provider, {
      value: {
        componentName: "SignIn",
        ...signInProps,
        routing: "virtual",
        mode: "modal"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InternalSignIn, {
          ...signInProps,
          routing: "virtual"
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/lazy-sign-up.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/lazy-sign-up.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LazySignUpContinue": () => (/* binding */ LazySignUpContinue),
/* harmony export */   "LazySignUpEnterpriseConnections": () => (/* binding */ LazySignUpEnterpriseConnections),
/* harmony export */   "LazySignUpProtectCheck": () => (/* binding */ LazySignUpProtectCheck),
/* harmony export */   "LazySignUpSSOCallback": () => (/* binding */ LazySignUpSSOCallback),
/* harmony export */   "LazySignUpStart": () => (/* binding */ LazySignUpStart),
/* harmony export */   "LazySignUpVerifyEmail": () => (/* binding */ LazySignUpVerifyEmail),
/* harmony export */   "LazySignUpVerifyPhone": () => (/* binding */ LazySignUpVerifyPhone),
/* harmony export */   "lazyCompleteSignUpFlow": () => (/* binding */ lazyCompleteSignUpFlow),
/* harmony export */   "preloadSignUp": () => (/* binding */ preloadSignUp)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/components/SignIn/lazy-sign-up.ts
const preloadSignUp = () => Promise.all(/*! import() | signup */[__webpack_require__.e("vendors-node_modules_clerk_shared_dist_internal_clerk-js_url_mjs"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_localization_makeLocalizable_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_AppearanceContext_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_elementDescriptors_js-node_modules_cl-314234"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_index_js"), __webpack_require__.e("vendors-node_modules_floating-ui_react_dist_floating-ui_react_mjs"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Alert_js-node_modules_clerk_ui_dist_no-rhc-d62cfd"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_router_Route_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Card_index_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Header_js-node_modules_clerk_ui_dist_no-rh-1dc6c5"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Form_js"), __webpack_require__.e("vendors-node_modules_clerk_shared_dist_internal_clerk-js_componentGuards_mjs-node_modules_cle-a1d59b"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_withRedirect_js-node_modules_clerk_ui_dist_n-17278d"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_EmailLinkStatusCard_js-node_modules_clerk_ui-4d524f"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_SignIn_utils_js-node_modules_clerk_ui_di-6bd92a"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_ProviderIcon_js-node_modules_clerk_ui_dist_n-b980bc"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_ActionBlockedCard_js-node_modules_clerk_ui_d-31c05c"), __webpack_require__.e("signup")]).then(__webpack_require__.bind(__webpack_require__, /*! ../SignUp/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/index.js"));
const LazySignUpVerifyPhone = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpVerifyPhone
})));
const LazySignUpVerifyEmail = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpVerifyEmail
})));
const LazySignUpStart = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpStart
})));
const LazySignUpSSOCallback = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpSSOCallback
})));
const LazySignUpContinue = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpContinue
})));
const LazySignUpProtectCheck = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpProtectCheck
})));
const LazySignUpEnterpriseConnections = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => preloadSignUp().then(m => ({
  default: m.SignUpEnterpriseConnections
})));
const lazyCompleteSignUpFlow = () => Promise.all(/*! import() | signup */[__webpack_require__.e("vendors-node_modules_clerk_shared_dist_internal_clerk-js_url_mjs"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_localization_makeLocalizable_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_AppearanceContext_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_elementDescriptors_js-node_modules_cl-314234"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_customizables_index_js"), __webpack_require__.e("vendors-node_modules_floating-ui_react_dist_floating-ui_react_mjs"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Alert_js-node_modules_clerk_ui_dist_no-rhc-d62cfd"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_router_Route_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Card_index_js"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Header_js-node_modules_clerk_ui_dist_no-rh-1dc6c5"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_elements_Form_js"), __webpack_require__.e("vendors-node_modules_clerk_shared_dist_internal_clerk-js_componentGuards_mjs-node_modules_cle-a1d59b"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_withRedirect_js-node_modules_clerk_ui_dist_n-17278d"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_EmailLinkStatusCard_js-node_modules_clerk_ui-4d524f"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_SignIn_utils_js-node_modules_clerk_ui_di-6bd92a"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_ProviderIcon_js-node_modules_clerk_ui_dist_n-b980bc"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_ActionBlockedCard_js-node_modules_clerk_ui_d-31c05c"), __webpack_require__.e("signup")]).then(__webpack_require__.bind(__webpack_require__, /*! ../SignUp/util.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/util.js")).then(m => m.completeSignUpFlow);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/shared.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SIGN_IN_RESET_PASSWORD_INTENT_PARAM": () => (/* binding */ SIGN_IN_RESET_PASSWORD_INTENT_PARAM),
/* harmony export */   "useHandleAuthenticateWithPasskey": () => (/* binding */ useHandleAuthenticateWithPasskey)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./handleProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/handleProtectCheck.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_passkeys__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/passkeys */ "./node_modules/@clerk/shared/dist/internal/clerk-js/passkeys.mjs");
















//#region src/components/SignIn/shared.ts
/** Search param set when navigating from the start page "Forgot password?" action. */
const SIGN_IN_RESET_PASSWORD_INTENT_PARAM = "__clerk_reset_password";
/**
* @param onSecondFactor - invoked when the passkey attempt resolves to a second factor.
* @param protectCheckPath - route to the protect-check card relative to the caller's mount.
*   Defaults to the factor-one mount (`'../protect-check'`); `SignInStart` (index route) must pass
*   `'protect-check'`, otherwise an autofill-triggered, gated passkey sign-in dead-ends at the app
*   root instead of `/sign-in/protect-check`.
*/
function useHandleAuthenticateWithPasskey(onSecondFactor) {
  let protectCheckPath = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "../protect-check";
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__.useClerk)();
  const {
    setActive,
    __internal_navigateWithError
  } = clerk;
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_7__.useSupportEmail)();
  const {
    afterSignInUrl,
    navigateOnSetActive
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_8__.useSignInContext)();
  const {
    authenticateWithPasskey
  } = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__.useCoreSignIn)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_10__.useRouter)();
  (0,react__WEBPACK_IMPORTED_MODULE_2__.useEffect)(() => {
    return () => {
      _clerk_shared_internal_clerk_js_passkeys__WEBPACK_IMPORTED_MODULE_5__.__internal_WebAuthnAbortService.abort();
    };
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_2__.useCallback)(async function () {
    try {
      const res = await authenticateWithPasskey(...arguments);
      if ((0,_handleProtectCheck_js__WEBPACK_IMPORTED_MODULE_11__.navigateOnSignInProtectGate)(res, navigate, protectCheckPath)) return;
      switch (res.status) {
        case "complete":
          if ((0,_utils_js__WEBPACK_IMPORTED_MODULE_12__.isResettingPassword)(res) && res.createdSessionId) {
            const queryParams = new URLSearchParams();
            queryParams.set("createdSessionId", res.createdSessionId);
            return navigate(`../reset-password-success?${queryParams.toString()}`);
          }
          return setActive({
            session: res.createdSessionId,
            navigate: async _ref => {
              let {
                session,
                decorateUrl
              } = _ref;
              await navigateOnSetActive({
                session,
                redirectUrl: afterSignInUrl,
                decorateUrl
              });
            }
          });
        case "needs_second_factor":
          return onSecondFactor();
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_1__.clerkInvalidFAPIResponse)(res.status, supportEmail));
      }
    } catch (err) {
      const {
        flow
      } = (arguments.length <= 0 ? undefined : arguments[0]) || {};
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err)) {
        if (err.code === "passkey_operation_aborted") return;
        if (flow === "autofill" && (err.code === "passkey_retrieval_cancelled" || err.code === "passkey_invalid_rpID_or_domain")) return;
      }
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err) && err.errors.some(e => e.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_3__.ERROR_CODES.SESSION_EXISTS)) return setActive({
        session: clerk.client.lastActiveSessionId,
        navigate: async _ref2 => {
          let {
            session,
            decorateUrl
          } = _ref2;
          await navigateOnSetActive({
            session,
            redirectUrl: afterSignInUrl,
            decorateUrl
          });
        }
      });
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isUserLockedError)(err)) return __internal_navigateWithError("..", err.errors[0]);
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__.handleError)(err, [], card.setError);
    }
  }, []);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useResetPasswordFactor.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useResetPasswordFactor.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useResetPasswordFactor": () => (/* binding */ useResetPasswordFactor)
/* harmony export */ });
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");



//#region src/components/SignIn/useResetPasswordFactor.tsx
function useResetPasswordFactor() {
  return (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__.useCoreSignIn)().supportedFirstFactors?.find(_ref => {
    let {
      strategy
    } = _ref;
    return (0,_utils_js__WEBPACK_IMPORTED_MODULE_1__.isResetPasswordStrategy)(strategy);
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/withHavingTrouble.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/withHavingTrouble.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withHavingTrouble": () => (/* binding */ withHavingTrouble)
/* harmony export */ });
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/HavingTrouble.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/SignIn/withHavingTrouble.tsx
const withHavingTrouble = (Component, props) => {
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(Component, {
    ...props,
    onHavingTroubleClick: toggleHavingTrouble
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSignOutContext": () => (/* binding */ useSignOutContext)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");



//#region src/contexts/components/SignOut.ts
const useSignOutContext = () => {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const navigateAfterSignOut = () => navigate(clerk.buildAfterSignOutUrl());
  const navigateAfterMultiSessionSingleSignOutUrl = () => navigate(clerk.buildAfterMultiSessionSingleSignOutUrl());
  return {
    navigateAfterSignOut,
    navigateAfterMultiSessionSingleSignOutUrl,
    afterSignOutUrl: clerk.buildAfterSignOutUrl(),
    afterMultiSessionSingleSignOutUrl: clerk.buildAfterMultiSessionSingleSignOutUrl()
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useAlternativeStrategies.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useAlternativeStrategies.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useAlternativeStrategies": () => (/* binding */ useAlternativeStrategies)
/* harmony export */ });
/* harmony import */ var _useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/factorSorting.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/factorSorting.js");
/* harmony import */ var _components_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/webauthn */ "./node_modules/@clerk/shared/dist/webauthn.mjs");





//#region src/hooks/useAlternativeStrategies.ts
function useAlternativeStrategies(_ref) {
  let {
    filterOutFactor,
    supportedFirstFactors: _supportedFirstFactors
  } = _ref;
  const {
    strategies: OAuthStrategies
  } = (0,_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_1__.useEnabledThirdPartyProviders)();
  const supportedFirstFactors = _supportedFirstFactors || [];
  const shouldAllowForAlternativeStrategies = supportedFirstFactors.filter(f => f.strategy !== filterOutFactor?.strategy && !(0,_components_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_2__.isResetPasswordStrategy)(f.strategy)).length + OAuthStrategies.length > 0;
  const firstPartyFactors = supportedFirstFactors.filter(f => !f.strategy.startsWith("oauth_") && !(f.strategy === filterOutFactor?.strategy)).filter(factor => (0,_components_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_2__.factorHasLocalStrategy)(factor)).filter(factor => factor.strategy === "passkey" ? (0,_clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_0__.isWebAuthnSupported)() : true).sort(_utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_3__.allStrategiesButtonsComparator);
  return {
    hasAnyStrategy: shouldAllowForAlternativeStrategies,
    hasFirstParty: !!firstPartyFactors,
    firstPartyFactors
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSetSessionWithTimeout.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useSetSessionWithTimeout.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useSetSessionWithTimeout": () => (/* binding */ useSetSessionWithTimeout)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");





//#region src/hooks/useSetSessionWithTimeout.ts
const useSetSessionWithTimeout = function () {
  let delay = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 2e3;
  const {
    queryString
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    afterSignInUrl
  } = (0,_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_3__.useSignInContext)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    let timeoutId;
    const createdSessionId = new URLSearchParams(queryString).get("createdSessionId");
    if (createdSessionId) timeoutId = setTimeout(() => {
      setActive({
        session: createdSessionId,
        redirectUrl: afterSignInUrl
      });
    }, delay);
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [setActive, afterSignInUrl, queryString]);
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/link.js":
/*!**********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/link.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgLink)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/link.svg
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
var SvgLink = function SvgLink(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "m7.75 3.79.115-.116a3.154 3.154 0 1 1 4.461 4.46l-.115.116m-5.461 1 2.5-2.5m-1 5.46-.115.116a3.154 3.154 0 1 1-4.461-4.46l.115-.116"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/isMobileDevice.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/isMobileDevice.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "isMobileDevice": () => (/* binding */ isMobileDevice)
/* harmony export */ });
//#region src/utils/isMobileDevice.ts
const mobileNavigatorsRegex = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;
const isMobileDevice = () => {
  if (typeof window === "undefined" || typeof window.document === "undefined") return false;
  return !!(window.matchMedia("only screen and (max-width: 760px)").matches || mobileNavigatorsRegex.test(navigator.userAgent) || "ontouchstart" in document.documentElement && navigator.userAgent.match(/Mobi/));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/normalizeRoutingOptions.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/normalizeRoutingOptions.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "normalizeRoutingOptions": () => (/* binding */ normalizeRoutingOptions)
/* harmony export */ });
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");


//#region src/utils/normalizeRoutingOptions.ts
const normalizeRoutingOptions = _ref => {
  let {
    routing,
    path
  } = _ref;
  if (!!path && !routing) return {
    routing: "path",
    path
  };
  if (routing !== "path" && !!path) return (0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidRoutingStrategy)(routing);
  return {
    routing,
    path
  };
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=signin.chunk.js.map