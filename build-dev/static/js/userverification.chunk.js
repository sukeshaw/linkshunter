"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["userverification"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/AlternativeMethods.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/AlternativeMethods.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlternativeMethods": () => (/* binding */ AlternativeMethods)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_building_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../icons/building.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/building.js");
/* harmony import */ var _icons_envelope_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../icons/envelope.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/envelope.js");
/* harmony import */ var _icons_fingerprint_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../icons/fingerprint.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/fingerprint.js");
/* harmony import */ var _icons_lock_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../icons/lock.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/lock.js");
/* harmony import */ var _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../icons/lock-arrow.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/lock-arrow.js");
/* harmony import */ var _icons_speech_bubble_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../icons/speech-bubble.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/speech-bubble.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Divider_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Divider.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Divider.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/ArrowBlockButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ArrowBlockButton.js");
/* harmony import */ var _utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../utils/formatSafeIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js");
/* harmony import */ var _elements_BackLink_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/BackLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/BackLink.js");
/* harmony import */ var _useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useReverificationAlternativeStrategies.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useReverificationAlternativeStrategies.js");
/* harmony import */ var _useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./useUserVerificationSession.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js");
/* harmony import */ var _withHavingTrouble_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./withHavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/withHavingTrouble.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");























//#region src/components/UserVerification/AlternativeMethods.tsx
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
    mode = "default",
    resetPassword
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    data
  } = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_3__.useUserVerificationSession)();
  const {
    firstPartyFactors: alternativeFactors
  } = (0,_useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_4__.useReverificationAlternativeStrategies)({
    filterOutFactor: props?.currentFactor,
    supportedFirstFactors: data?.supportedFirstFactors
  });
  const reset = mode !== "default" ? resetPassword : void 0;
  const firstPartyFactors = reset?.hasNewPassword ? alternativeFactors.filter(f => !sendsCodeToSameIdentification(f, reset.factor)) : alternativeFactors;
  const hasAlternativeStrategies = firstPartyFactors.length > 0;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_6__.Flow.Part, {
    part: determineFlowPart(mode),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Title, {
            localizationKey: determineTitle(mode)
          }), mode === "default" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.subtitle")
          }), mode !== "default" && reset?.hasNewPassword && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: mode === "pwned" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.passwordPwned.subtitle__saveNewPassword") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.passwordCompromised.subtitle__saveNewPassword")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.main,
          gap: 6,
          children: [reset && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
            localizationKey: reset.hasNewPassword ? getButtonLabel(reset.factor) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.resetPasswordAlternativeMethods.blockButton__resetPassword"),
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButton,
            isDisabled: card.isLoading,
            onClick: () => {
              card.setError(void 0);
              reset.onClick();
            }
          }), reset && hasAlternativeStrategies && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Divider_js__WEBPACK_IMPORTED_MODULE_12__.Divider, {
            dividerText: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.resetPasswordAlternativeMethods.label__alternativeMethods")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
            gap: 4,
            children: [hasAlternativeStrategies && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethods,
              direction: "col",
              gap: 2,
              children: firstPartyFactors.map((factor, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_13__.ArrowBlockButton, {
                leftIcon: getButtonIcon(factor),
                textLocalizationKey: getButtonLabel(factor),
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButton,
                textElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButtonText,
                arrowElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.alternativeMethodsBlockButtonArrow,
                textVariant: "buttonLarge",
                isDisabled: card.isLoading,
                onClick: () => {
                  card.setError(void 0);
                  onFactorSelected(factor);
                }
              }, i))
            }), onBackLinkClick && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_BackLink_js__WEBPACK_IMPORTED_MODULE_14__.BackLink, {
              boxElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.backRow,
              linkElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.backLink,
              onClick: onBackLinkClick
            })]
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Action, {
          elementId: "havingTrouble",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.actionLink"),
            onClick: onHavingTroubleClick
          })]
        })
      })]
    })
  });
};
function getButtonLabel(factor) {
  switch (factor.strategy) {
    case "email_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__emailCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "phone_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__phoneCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "password":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__password");
    case "passkey":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__passkey");
    case "reset_password_email_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__emailCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "reset_password_phone_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.blockButton__phoneCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_15__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    default:
      throw new Error(`Invalid sign in strategy: "${factor.strategy}"`);
  }
}
function getButtonIcon(factor) {
  return {
    email_code: _icons_envelope_js__WEBPACK_IMPORTED_MODULE_16__["default"],
    phone_code: _icons_speech_bubble_js__WEBPACK_IMPORTED_MODULE_17__["default"],
    password: _icons_lock_js__WEBPACK_IMPORTED_MODULE_18__["default"],
    passkey: _icons_fingerprint_js__WEBPACK_IMPORTED_MODULE_19__["default"],
    enterprise_sso: _icons_building_js__WEBPACK_IMPORTED_MODULE_20__["default"],
    reset_password_email_code: _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__["default"],
    reset_password_phone_code: _icons_lock_arrow_js__WEBPACK_IMPORTED_MODULE_21__["default"]
  }[factor.strategy];
}
function determineFlowPart(mode) {
  switch (mode) {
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
    case "pwned":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.passwordPwned.title");
    case "passwordCompromised":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.passwordCompromised.title");
    default:
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("reverification.alternativeMethods.title");
  }
}
function sendsCodeToSameIdentification(factor, resetFactor) {
  if (factor.strategy === "email_code" && resetFactor.strategy === "reset_password_email_code") return factor.emailAddressId === resetFactor.emailAddressId;
  if (factor.strategy === "phone_code" && resetFactor.strategy === "reset_password_phone_code") return factor.phoneNumberId === resetFactor.phoneNumberId;
  return false;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/HavingTrouble.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/HavingTrouble.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HavingTrouble": () => (/* binding */ HavingTrouble)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/ErrorCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ErrorCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/UserVerification/HavingTrouble.tsx
const HavingTrouble = props => {
  const {
    onBackLinkClick
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_1__.ErrorCard, {
    cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("reverification.alternativeMethods.getHelp.title"),
    cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("reverification.alternativeMethods.getHelp.content"),
    onBackLinkClick
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneCodeForm.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneCodeForm.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorOneCodeForm": () => (/* binding */ UVFactorOneCodeForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/UserVerification/UVFactorOneCodeForm.tsx
const UVFactorOneCodeForm = props => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useSession)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_5__.useAfterVerification)();
  const prepare = () => {
    session.prepareFirstFactorVerification(props.factor).then(() => props.onFactorPrepare()).catch(err => {
      if (!(0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isKnownError)(err)) return card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("unstable__errors.something_went_wrong")));
      return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(err, [], card.setError);
    });
  };
  const action = (code, resolve, reject) => {
    (props.attempt ? props.attempt(code) : session.attemptFirstFactorVerification({
      strategy: props.factor.strategy,
      code
    })).then(async res => {
      await resolve();
      return handleVerificationResponse(res);
    }).catch(err => props.onAttemptError ? props.onAttemptError(err, reject) : reject(err));
  };
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    if (!props.factorAlreadyPrepared) prepare();
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_9__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: props.cardSubtitle,
    inputLabel: props.inputLabel,
    resendButton: props.resendButton,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: prepare,
    safeIdentifier: props.factor.safeIdentifier,
    profileImageUrl: session?.user?.imageUrl,
    identityPreviewEditButtonAriaLabel: props.identityPreviewEditButtonAriaLabel,
    onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked,
    showAlternativeMethods: props.showAlternativeMethods,
    onBackLinkClicked: props.onBackLinkClicked,
    backLinkLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("backButton")
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneEmailCodeCard.js":
/*!****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneEmailCodeCard.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorOneEmailCodeCard": () => (/* binding */ UVFactorOneEmailCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UVFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/UserVerification/UVFactorOneEmailCodeCard.tsx
const UVFactorOneEmailCodeCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "emailCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.UVFactorOneCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.emailCode.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.emailCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.emailCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.emailCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__emailAddress")
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePasskeysCard.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePasskeysCard.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorOnePasskeysCard": () => (/* binding */ UVFactorOnePasskeysCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/UserVerification/UVFactorOnePasskeysCard.tsx
const UVFactorOnePasskeysCard = props => {
  const {
    onShowAlternativeMethodsClicked
  } = props;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_2__.useAfterVerification)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const handlePasskeysAttempt = () => {
    session?.verifyWithPasskey().then(response => {
      return handleVerificationResponse(response);
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("reverification.passkey.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_7__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("reverification.passkey.subtitle")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.main,
        gap: 8,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_11__.Form.Root, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Col, {
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Button, {
              type: "button",
              onClick: e => {
                e.preventDefault();
                handlePasskeysAttempt();
              },
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("reverification.passkey.blockButton__passkey"),
              hasArrow: true
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Action, {
              elementId: "alternativeMethods",
              children: onShowAlternativeMethodsClicked && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.ActionLink, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("footerActionLink__useAnotherMethod"),
                onClick: onShowAlternativeMethodsClicked
              })
            })]
          })
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Footer, {})]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePhoneCodeCard.js":
/*!****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePhoneCodeCard.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorOnePhoneCodeCard": () => (/* binding */ UVFactorOnePhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UVFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/UserVerification/UVFactorOnePhoneCodeCard.tsx
const UVFactorOnePhoneCodeCard = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "phoneCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.UVFactorOneCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.phoneCode.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.phoneCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.phoneCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.phoneCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__phoneNumber"),
      showAlternativeMethods: props.showAlternativeMethods
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneResetPasswordCodeCard.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneResetPasswordCodeCard.js ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorOneResetPasswordCodeCard": () => (/* binding */ UVFactorOneResetPasswordCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useResetPasswordAttempt.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useResetPasswordAttempt.js");
/* harmony import */ var _UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UVFactorOneCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneCodeForm.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/components/UserVerification/UVFactorOneResetPasswordCodeCard.tsx
/**
* Verifies with a reset password code. The attempt carries the new password,
* which replaces the current one once the verification completes.
*/
const UVFactorOneResetPasswordCodeCard = props => {
  const {
    newPassword,
    signOutOfOtherSessions,
    hasNewPassword,
    onNewPasswordRejected,
    ...codeCardProps
  } = props;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const resetPasswordAttemptRef = (0,_useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_2__.useResetPasswordAttempt)();
  const isEmail = props.factor.strategy === "reset_password_email_code";
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__.Flow.Part, {
    part: "resetPassword",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_UVFactorOneCodeForm_js__WEBPACK_IMPORTED_MODULE_5__.UVFactorOneCodeForm, {
      ...codeCardProps,
      cardTitle: !hasNewPassword ? isEmail ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.emailCode.title") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.phoneCode.title") : isEmail ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.title__saveNewPassword_email") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.title__saveNewPassword_phone"),
      cardSubtitle: hasNewPassword ? isEmail ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.subtitle__saveNewPassword_email") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.subtitle__saveNewPassword_phone") : isEmail ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.emailCode.subtitle") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.phoneCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPasswordCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)(isEmail ? "identityPreviewEditButton__emailAddress" : "identityPreviewEditButton__phoneNumber"),
      attempt: code => {
        if (resetPasswordAttemptRef) resetPasswordAttemptRef.current = {
          newPassword,
          signOutOfOtherSessions
        };
        return session.attemptFirstFactorVerification({
          strategy: props.factor.strategy,
          code,
          password: newPassword,
          signOutOfOtherSessions
        });
      },
      onAttemptError: (err, reject) => {
        if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err) && err.errors[0]?.meta?.paramName === "password") {
          onNewPasswordRejected(err);
          return;
        }
        reject(err);
      }
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoAlternativeMethods.js":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoAlternativeMethods.js ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorTwoAlternativeMethods": () => (/* binding */ UVFactorTwoAlternativeMethods)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/ArrowBlockButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ArrowBlockButton.js");
/* harmony import */ var _utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/formatSafeIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js");
/* harmony import */ var _utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/factorSorting.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/factorSorting.js");
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/HavingTrouble.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/UserVerification/UVFactorTwoAlternativeMethods.tsx
const UVFactorTwoAlternativeMethods = props => {
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AlternativeMethodsList, {
    supportedSecondFactors: props.supportedSecondFactors,
    onBackLinkClick: props.onBackLinkClick,
    onFactorSelected: props.onFactorSelected,
    onHavingTroubleClick: toggleHavingTrouble
  });
};
const AlternativeMethodsList = props => {
  const {
    supportedSecondFactors,
    onHavingTroubleClick,
    onFactorSelected,
    onBackLinkClick
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__.Flow.Part, {
    part: "alternativeMethods",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_6__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.main,
          gap: 3,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
            gap: 2,
            children: supportedSecondFactors?.sort(_utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_10__.backupCodePrefFactorComparator).map((factor, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ArrowBlockButton_js__WEBPACK_IMPORTED_MODULE_11__.ArrowBlockButton, {
              textLocalizationKey: getButtonLabel(factor),
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.alternativeMethodsBlockButton,
              textElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.alternativeMethodsBlockButtonText,
              arrowElementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.alternativeMethodsBlockButtonArrow,
              isDisabled: card.isLoading,
              onClick: () => onFactorSelected(factor)
            }, i))
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Action, {
            elementId: "alternativeMethods",
            children: onBackLinkClick && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("backButton"),
              onClick: props.onBackLinkClick
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Action, {
          elementId: "havingTrouble",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.actionLink"),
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
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.blockButton__phoneCode", {
        identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_12__.formatSafeIdentifier)(factor.safeIdentifier) || ""
      });
    case "totp":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.blockButton__totp");
    case "backup_code":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.blockButton__backupCode");
    case "passkey":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.alternativeMethods.blockButton__passkey");
    default:
      throw new Error(`Invalid verification strategy: "${factor.strategy}"`);
  }
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoBackupCodeCard.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoBackupCodeCard.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorTwoBackupCodeCard": () => (/* binding */ UVFactorTwoBackupCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/UserVerification/UVFactorTwoBackupCodeCard.tsx
const UVFactorTwoBackupCodeCard = props => {
  const {
    onShowAlternativeMethodsClicked
  } = props;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_2__.useAfterVerification)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const codeControl = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__.useFormControl)("code", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__backupCode"),
    isRequired: true
  });
  const handleBackupCodeSubmit = e => {
    e.preventDefault();
    return session.attemptSecondFactorVerification({
      strategy: "backup_code",
      code: codeControl.value
    }).then(handleVerificationResponse).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [codeControl], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("reverification.backupCodeMfa.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_9__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("reverification.backupCodeMfa.subtitle")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.main,
        gap: 8,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.Root, {
          onSubmit: handleBackupCodeSubmit,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.ControlRow, {
            elementId: codeControl.id,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.PlainInput, {
              ...codeControl.props,
              autoFocus: true,
              onActionClicked: onShowAlternativeMethodsClicked
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_12__.Form.SubmitButton, {
              hasArrow: true
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Action, {
              elementId: "alternativeMethods",
              children: onShowAlternativeMethodsClicked && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.ActionLink, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("footerActionLink__useAnotherMethod"),
                onClick: onShowAlternativeMethodsClicked
              })
            })]
          })]
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_8__.Card.Footer, {})]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoCodeForm.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoCodeForm.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorTwoCodeForm": () => (/* binding */ UVFactorTwoCodeForm)
/* harmony export */ });
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/components/UserVerification/UVFactorTwoCodeForm.tsx
const UVFactorTwoCodeForm = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_3__.useAfterVerification)();
  const prepare = props.prepare ? () => props.prepare?.().then(() => props.onFactorPrepare()).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError)) : void 0;
  const action = (code, resolve, reject) => {
    session.attemptSecondFactorVerification({
      strategy: props.factor.strategy,
      code
    }).then(async res => {
      await resolve();
      return handleVerificationResponse(res);
    }).catch(reject);
  };
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (props.factorAlreadyPrepared) return;
    prepare?.();
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_6__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: props.cardSubtitle,
    resendButton: props.resendButton,
    inputLabel: props.inputLabel,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: prepare,
    safeIdentifier: "safeIdentifier" in props.factor ? props.factor.safeIdentifier : void 0,
    profileImageUrl: session?.user?.imageUrl,
    identityPreviewEditButtonAriaLabel: props.identityPreviewEditButtonAriaLabel,
    onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked,
    showAlternativeMethods: props.showAlternativeMethods
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPasskeyCard.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPasskeyCard.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorTwoPasskeyCard": () => (/* binding */ UVFactorTwoPasskeyCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_passkeys__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/passkeys */ "./node_modules/@clerk/shared/dist/internal/clerk-js/passkeys.mjs");
















//#region src/components/UserVerification/UVFactorTwoPasskeyCard.tsx
const UVFactorTwoPasskeyCard = props => {
  const {
    onShowAlternativeMethodsClicked,
    showAlternativeMethods
  } = props;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useSession)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_4__.useAfterVerification)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    return () => {
      _clerk_shared_internal_clerk_js_passkeys__WEBPACK_IMPORTED_MODULE_3__.__internal_WebAuthnAbortService.abort();
    };
  }, []);
  const handlePasskeysAttempt = () => {
    if (card.isLoading) return;
    card.setLoading();
    session?.verifyWithPasskey({
      level: "second_factor"
    }).then(response => {
      return handleVerificationResponse(response);
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err) && err.code === "passkey_operation_aborted") return;
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError);
    }).finally(() => card.setIdle());
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__.Flow.Part, {
    part: "passkey2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("reverification.passkeyMfa.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("reverification.passkeyMfa.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.main,
          gap: 8,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_14__.Form.Root, {
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Col, {
              gap: 3,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Button, {
                type: "button",
                isLoading: card.isLoading,
                onClick: e => {
                  e.preventDefault();
                  handlePasskeysAttempt();
                },
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("reverification.passkeyMfa.blockButton__passkey"),
                hasArrow: true
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Action, {
                elementId: "alternativeMethods",
                children: showAlternativeMethods && onShowAlternativeMethodsClicked && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.ActionLink, {
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("footerActionLink__useAnotherMethod"),
                  onClick: onShowAlternativeMethodsClicked
                })
              })]
            })
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {})]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPhoneCodeCard.js":
/*!****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPhoneCodeCard.js ***!
  \****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVFactorTwoPhoneCodeCard": () => (/* binding */ UVFactorTwoPhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _UVFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./UVFactorTwoCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoCodeForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/UserVerification/UVFactorTwoPhoneCodeCard.tsx
const UVFactorTwoPhoneCodeCard = props => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useSession)();
  const prepare = () => {
    const {
      phoneNumberId,
      strategy
    } = props.factor;
    return session.prepareSecondFactorVerification({
      phoneNumberId,
      strategy
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Part, {
    part: "phoneCode2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UVFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_3__.UVFactorTwoCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("reverification.phoneCodeMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("reverification.phoneCodeMfa.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("reverification.phoneCodeMfa.formTitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("reverification.phoneCodeMfa.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("identityPreviewEditButton__phoneNumber"),
      prepare
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVResetPasswordCard.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVResetPasswordCard.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UVResetPasswordCard": () => (/* binding */ UVResetPasswordCard)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/usePassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePassword.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/UserVerification/UVResetPasswordCard.tsx
/**
* Collects the new password. It's sent together with the reset password code,
* on the next step.
*/
const UVResetPasswordCardInternal = props => {
  const {
    initialPassword,
    initialSignOutOfOtherSessions,
    showSignOutOfOtherSessions,
    initialError,
    onSubmit,
    onBackLinkClick
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const {
    userSettings: {
      passwordSettings
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const passwordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("password", initialPassword, {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldLabel__newPassword"),
    isRequired: true,
    validatePassword: true,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_7__.createPasswordError)(errors, {
      t,
      locale,
      passwordSettings
    })
  });
  const confirmField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("confirmPassword", initialPassword, {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldLabel__confirmPassword"),
    isRequired: true
  });
  const sessionsField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("signOutOfOtherSessions", "", {
    type: "checkbox",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldLabel__signOutOfOtherSessions"),
    defaultChecked: initialSignOutOfOtherSessions
  });
  const {
    setConfirmPasswordFeedback,
    isPasswordMatch
  } = (0,_hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_8__.useConfirmPassword)({
    passwordField,
    confirmPasswordField: confirmField
  });
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (initialError) (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(initialError, [passwordField], card.setError);
  }, []);
  const validateForm = () => {
    if (passwordField.value) setConfirmPasswordFeedback(confirmField.value);
  };
  const submit = () => {
    if (!isPasswordMatch) return;
    onSubmit({
      password: passwordField.value,
      signOutOfOtherSessions: !!sessionsField.checked
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Root, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_12__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPassword.title")
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Alert, {
        children: card.error
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_13__.Col, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__.descriptors.main,
        gap: 8,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.Root, {
          onSubmit: submit,
          onBlur: validateForm,
          gap: 8,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
            readOnly: true,
            "data-testid": "hidden-identifier",
            id: "identifier-field",
            name: "identifier",
            value: session?.publicUserData.identifier || "",
            style: {
              display: "none"
            }
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_13__.Col, {
            gap: 6,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.ControlRow, {
              elementId: passwordField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.PasswordInput, {
                ...passwordField.props,
                isRequired: true,
                autoFocus: true,
                autoComplete: "new-password"
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.ControlRow, {
              elementId: confirmField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.PasswordInput, {
                ...confirmField.props,
                onChange: e => {
                  if (e.target.value) setConfirmPasswordFeedback(e.target.value);
                  return confirmField.props.onChange(e);
                },
                autoComplete: "new-password"
              })
            }), showSignOutOfOtherSessions && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.ControlRow, {
              elementId: sessionsField.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.Checkbox, {
                ...sessionsField.props
              })
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_13__.Col, {
            gap: 3,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_15__.Form.SubmitButton, {
              isDisabled: !isPasswordMatch,
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("reverification.resetPassword.formButtonPrimary")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Action, {
              elementId: "alternativeMethods",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.ActionLink, {
                elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__.descriptors.backLink,
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("backButton"),
                onClick: onBackLinkClick
              })
            })]
          })]
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_11__.Card.Footer, {})]
  });
};
const UVResetPasswordCard = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(UVResetPasswordCardInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOne.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOne.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerificationFactorOne": () => (/* binding */ UserVerificationFactorOne)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/UserVerification.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/ErrorCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ErrorCard.js");
/* harmony import */ var _SignIn_utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./useReverificationAlternativeStrategies.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useReverificationAlternativeStrategies.js");
/* harmony import */ var _useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useUserVerificationSession.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js");
/* harmony import */ var _AlternativeMethods_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./AlternativeMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/AlternativeMethods.js");
/* harmony import */ var _UserVerificationFactorOnePassword_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./UserVerificationFactorOnePassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOnePassword.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/utils.js");
/* harmony import */ var _UVFactorOneEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./UVFactorOneEmailCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneEmailCodeCard.js");
/* harmony import */ var _UVFactorOnePasskeysCard_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ./UVFactorOnePasskeysCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePasskeysCard.js");
/* harmony import */ var _UVFactorOnePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./UVFactorOnePhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOnePhoneCodeCard.js");
/* harmony import */ var _UVFactorOneResetPasswordCodeCard_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./UVFactorOneResetPasswordCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorOneResetPasswordCodeCard.js");
/* harmony import */ var _UVResetPasswordCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./UVResetPasswordCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVResetPasswordCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






















//#region src/components/UserVerification/UserVerificationFactorOne.tsx
const factorKey = factor => {
  if (!factor) return "";
  let key = factor.strategy;
  if ("emailAddressId" in factor) key += factor.emailAddressId;
  if ("phoneNumberId" in factor) key += factor.phoneNumberId;
  return key;
};
const SUPPORTED_STRATEGIES = ["password", "email_code", "phone_code", "passkey"];
function UserVerificationFactorOneInternal() {
  const {
    data
  } = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_1__.useUserVerificationSession)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const [lastPreparedFactorKey, setLastPreparedFactorKey] = react__WEBPACK_IMPORTED_MODULE_0__.useState("");
  const sessionVerification = data;
  const {
    resetPassword
  } = (0,_contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_4__.useUserVerification)();
  const resetPasswordFactor = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => sessionVerification.supportedFirstFactors?.find(f => (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_5__.isResetPasswordStrategy)(f.strategy)), [sessionVerification.supportedFirstFactors]);
  const [resetStep, setResetStep] = react__WEBPACK_IMPORTED_MODULE_0__.useState({
    step: "none"
  });
  const [newPassword, setNewPassword] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => resetPassword ?? {
    password: "",
    signOutOfOtherSessions: true
  });
  const availableFactors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    return sessionVerification.supportedFirstFactors?.filter(factor => SUPPORTED_STRATEGIES.includes(factor.strategy))?.sort(_utils_js__WEBPACK_IMPORTED_MODULE_6__.sortByPrimaryFactor) || null;
  }, [sessionVerification.supportedFirstFactors]);
  const {
    preferredSignInStrategy
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__.useEnvironment)().displayConfig;
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_8__.useIsWebAuthnSupported)();
  const [{
    currentFactor
  }, setFactor] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => ({
    currentFactor: (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_5__.determineStartingSignInFactor)(availableFactors, null, preferredSignInStrategy, webAuthnSupported),
    prevCurrentFactor: void 0
  }));
  const {
    hasAlternativeStrategies
  } = (0,_useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_9__.useReverificationAlternativeStrategies)({
    filterOutFactor: currentFactor,
    supportedFirstFactors: availableFactors
  });
  const [showAllStrategies, setShowAllStrategies] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => !currentFactor || !(0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_5__.factorHasLocalStrategy)(currentFactor));
  const toggleAllStrategies = hasAlternativeStrategies ? () => {
    card.setError(void 0);
    setShowAllStrategies(s => !s);
  } : void 0;
  const handleFactorPrepare = () => {
    setLastPreparedFactorKey(factorKey(currentFactor));
  };
  const selectFactor = factor => {
    setFactor(prev => ({
      currentFactor: factor,
      prevCurrentFactor: prev.currentFactor
    }));
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (sessionVerification.status === "needs_second_factor") navigate("factor-two");
  }, []);
  if (!currentFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_ErrorCard_js__WEBPACK_IMPORTED_MODULE_11__.ErrorCard, {
    cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("reverification.noAvailableMethods.title"),
    cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("reverification.noAvailableMethods.subtitle"),
    message: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("reverification.noAvailableMethods.message"),
    shouldNavigateBack: false
  });
  if (resetPasswordFactor && resetStep.step === "methods") {
    const {
      reason
    } = resetStep;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_AlternativeMethods_js__WEBPACK_IMPORTED_MODULE_13__.AlternativeMethods, {
      mode: reason === "pwned" ? "pwned" : "passwordCompromised",
      resetPassword: {
        factor: resetPasswordFactor,
        hasNewPassword: !!resetPassword,
        onClick: () => setResetStep(resetPassword ? {
          step: "code",
          reason
        } : {
          step: "newPassword",
          reason
        })
      },
      currentFactor,
      onBackLinkClick: void 0,
      onFactorSelected: f => {
        selectFactor(f);
        setResetStep({
          step: "none"
        });
      }
    });
  }
  if (resetPasswordFactor && resetStep.step === "newPassword") {
    const {
      reason,
      error
    } = resetStep;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UVResetPasswordCard_js__WEBPACK_IMPORTED_MODULE_14__.UVResetPasswordCard, {
      initialPassword: newPassword.password,
      initialSignOutOfOtherSessions: newPassword.signOutOfOtherSessions,
      showSignOutOfOtherSessions: !resetPassword,
      initialError: error,
      onSubmit: values => {
        setNewPassword(values);
        setResetStep({
          step: "code",
          reason
        });
      },
      onBackLinkClick: () => setResetStep({
        step: "methods",
        reason
      })
    });
  }
  if (resetPasswordFactor && resetStep.step === "code") {
    const {
      reason
    } = resetStep;
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UVFactorOneResetPasswordCodeCard_js__WEBPACK_IMPORTED_MODULE_15__.UVFactorOneResetPasswordCodeCard, {
      factor: resetPasswordFactor,
      factorAlreadyPrepared: lastPreparedFactorKey === factorKey(resetPasswordFactor),
      onFactorPrepare: () => setLastPreparedFactorKey(factorKey(resetPasswordFactor)),
      newPassword: newPassword.password,
      signOutOfOtherSessions: newPassword.signOutOfOtherSessions,
      hasNewPassword: !!resetPassword,
      onNewPasswordRejected: error => setResetStep({
        step: "newPassword",
        reason,
        error
      }),
      onBackLinkClicked: () => {
        card.setError(void 0);
        setResetStep(resetPassword ? {
          step: "methods",
          reason
        } : {
          step: "newPassword",
          reason
        });
      }
    });
  }
  if (showAllStrategies) {
    const canGoBack = (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_5__.factorHasLocalStrategy)(currentFactor);
    const toggle = toggleAllStrategies;
    const backHandler = () => {
      card.setError(void 0);
      toggle?.();
    };
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_AlternativeMethods_js__WEBPACK_IMPORTED_MODULE_13__.AlternativeMethods, {
      onBackLinkClick: canGoBack ? backHandler : void 0,
      onFactorSelected: f => {
        selectFactor(f);
        toggle?.();
      },
      currentFactor
    });
  }
  switch (currentFactor?.strategy) {
    case "password":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UserVerificationFactorOnePassword_js__WEBPACK_IMPORTED_MODULE_16__.UserVerificationFactorOnePasswordCard, {
        onShowAlternativeMethodsClick: toggleAllStrategies,
        onPasswordError: resetPasswordFactor ? reason => {
          if (resetPassword) card.setError(void 0);
          setResetStep({
            step: "methods",
            reason
          });
        } : void 0
      });
    case "email_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UVFactorOneEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_17__.UVFactorOneEmailCodeCard, {
        factorAlreadyPrepared: lastPreparedFactorKey === factorKey(currentFactor),
        onFactorPrepare: handleFactorPrepare,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        factor: currentFactor,
        showAlternativeMethods: hasAlternativeStrategies
      });
    case "phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UVFactorOnePhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_18__.UVFactorOnePhoneCodeCard, {
        factorAlreadyPrepared: lastPreparedFactorKey === factorKey(currentFactor),
        onFactorPrepare: handleFactorPrepare,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        factor: currentFactor,
        showAlternativeMethods: hasAlternativeStrategies
      });
    case "passkey":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_UVFactorOnePasskeysCard_js__WEBPACK_IMPORTED_MODULE_19__.UVFactorOnePasskeysCard, {
        onShowAlternativeMethodsClicked: toggleAllStrategies
      });
    default:
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_20__.LoadingCard, {});
  }
}
const UserVerificationFactorOne = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_1__.withUserVerificationSessionGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(UserVerificationFactorOneInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOnePassword.js":
/*!*************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOnePassword.js ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerificationFactorOnePasswordCard": () => (/* binding */ UserVerificationFactorOnePasswordCard)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _SignIn_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../SignIn/HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/HavingTrouble.js");
/* harmony import */ var _use_after_verification_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-after-verification.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/UserVerification/UserVerificationFactorOnePassword.tsx
function UserVerificationFactorOnePasswordCard(props) {
  const {
    onShowAlternativeMethodsClick,
    onPasswordError
  } = props;
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useSession)();
  const {
    handleVerificationResponse
  } = (0,_use_after_verification_js__WEBPACK_IMPORTED_MODULE_3__.useAfterVerification)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__.useLocalizations)();
  const [showHavingTrouble, setShowHavingTrouble] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const toggleHavingTrouble = react__WEBPACK_IMPORTED_MODULE_1__.useCallback(() => setShowHavingTrouble(s => !s), [setShowHavingTrouble]);
  const passwordControl = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("password", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("formFieldLabel__password"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("formFieldInputPlaceholder__password"),
    validatePassword: false,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_8__.createPasswordConfirmationError)(errors, {
      t
    })
  });
  const handlePasswordSubmit = async e => {
    e.preventDefault();
    return session?.attemptFirstFactorVerification({
      strategy: "password",
      password: passwordControl.value
    }).then(handleVerificationResponse).catch(err => {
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
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [passwordControl], card.setError);
    });
  };
  if (showHavingTrouble) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_SignIn_HavingTrouble_js__WEBPACK_IMPORTED_MODULE_11__.HavingTrouble, {
    onBackLinkClick: toggleHavingTrouble
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_12__.Flow.Part, {
    part: "password",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Root, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Title, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.password.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_14__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("reverification.password.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Col, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_16__.descriptors.main,
          gap: 4,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_17__.Form.Root, {
            onSubmit: handlePasswordSubmit,
            gap: 8,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_17__.Form.ControlRow, {
              elementId: passwordControl.id,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_17__.Form.PasswordInput, {
                ...passwordControl.props,
                autoFocus: true
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_17__.Form.SubmitButton, {
              hasArrow: true
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Action, {
            elementId: onShowAlternativeMethodsClick ? "alternativeMethods" : "havingTrouble",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.ActionLink, {
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)(onShowAlternativeMethodsClick ? "reverification.password.actionLink" : "reverification.alternativeMethods.actionLink"),
              onClick: onShowAlternativeMethodsClick || toggleHavingTrouble
            })
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Footer, {})]
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwo.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwo.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerificationFactorTwo": () => (/* binding */ UserVerificationFactorTwo)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useIsWebAuthnSupported.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useIsWebAuthnSupported.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _SignIn_utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _SignIn_useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../SignIn/useSecondFactorSelection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/useSecondFactorSelection.js");
/* harmony import */ var _useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./useReverificationAlternativeStrategies.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useReverificationAlternativeStrategies.js");
/* harmony import */ var _useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useUserVerificationSession.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/utils.js");
/* harmony import */ var _UserVerificationFactorTwoTOTP_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./UserVerificationFactorTwoTOTP.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwoTOTP.js");
/* harmony import */ var _UVFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./UVFactorTwoAlternativeMethods.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoAlternativeMethods.js");
/* harmony import */ var _UVFactorTwoBackupCodeCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./UVFactorTwoBackupCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoBackupCodeCard.js");
/* harmony import */ var _UVFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./UVFactorTwoPasskeyCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPasskeyCard.js");
/* harmony import */ var _UVFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./UVFactorTwoPhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoPhoneCodeCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/UserVerification/UserVerificationFactorTwo.tsx
const SUPPORTED_STRATEGIES = ["phone_code", "totp", "backup_code", "passkey"];
function UserVerificationFactorTwoComponent() {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
  const {
    data
  } = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_2__.useUserVerificationSession)();
  const sessionVerification = data;
  const webAuthnSupported = (0,_hooks_useIsWebAuthnSupported_js__WEBPACK_IMPORTED_MODULE_3__.useIsWebAuthnSupported)();
  const availableFactors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    return sessionVerification.supportedSecondFactors?.filter(factor => SUPPORTED_STRATEGIES.includes(factor.strategy))?.sort(_utils_js__WEBPACK_IMPORTED_MODULE_4__.sortByPrimaryFactor) || null;
  }, [sessionVerification.supportedSecondFactors]);
  const {
    currentFactor,
    factorAlreadyPrepared,
    handleFactorPrepare,
    selectFactor,
    showAllStrategies,
    toggleAllStrategies
  } = (0,_SignIn_useSecondFactorSelection_js__WEBPACK_IMPORTED_MODULE_5__.useSecondFactorSelection)(availableFactors);
  const secondFactorsExcludingCurrent = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => availableFactors?.filter(factor => (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_6__.isOfferableSecondFactor)(factor, webAuthnSupported) && !(0,_useReverificationAlternativeStrategies_js__WEBPACK_IMPORTED_MODULE_7__.secondFactorsAreEqual)(factor, currentFactor)), [availableFactors, currentFactor, webAuthnSupported]);
  const hasAlternativeStrategies = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => secondFactorsExcludingCurrent && secondFactorsExcludingCurrent.length > 0 || false, [secondFactorsExcludingCurrent]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (sessionVerification.status === "needs_first_factor") navigate("../");
  }, []);
  if (!currentFactor) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCard, {});
  if (showAllStrategies && hasAlternativeStrategies) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UVFactorTwoAlternativeMethods_js__WEBPACK_IMPORTED_MODULE_10__.UVFactorTwoAlternativeMethods, {
    supportedSecondFactors: secondFactorsExcludingCurrent || null,
    onBackLinkClick: toggleAllStrategies,
    onFactorSelected: selectFactor
  });
  switch (currentFactor?.strategy) {
    case "phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UVFactorTwoPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_11__.UVFactorTwoPhoneCodeCard, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        showAlternativeMethods: hasAlternativeStrategies
      });
    case "totp":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UserVerificationFactorTwoTOTP_js__WEBPACK_IMPORTED_MODULE_12__.UserVerificationFactorTwoTOTP, {
        factorAlreadyPrepared,
        onFactorPrepare: handleFactorPrepare,
        factor: currentFactor,
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        showAlternativeMethods: hasAlternativeStrategies
      });
    case "backup_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UVFactorTwoBackupCodeCard_js__WEBPACK_IMPORTED_MODULE_13__.UVFactorTwoBackupCodeCard, {
        onShowAlternativeMethodsClicked: hasAlternativeStrategies ? toggleAllStrategies : void 0
      });
    case "passkey":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_UVFactorTwoPasskeyCard_js__WEBPACK_IMPORTED_MODULE_14__.UVFactorTwoPasskeyCard, {
        onShowAlternativeMethodsClicked: toggleAllStrategies,
        showAlternativeMethods: hasAlternativeStrategies
      });
    default:
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_9__.LoadingCard, {});
  }
}
const UserVerificationFactorTwo = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_2__.withUserVerificationSessionGuard)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__.withCardStateProvider)(UserVerificationFactorTwoComponent));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwoTOTP.js":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwoTOTP.js ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerificationFactorTwoTOTP": () => (/* binding */ UserVerificationFactorTwoTOTP)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _UVFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./UVFactorTwoCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UVFactorTwoCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/UserVerification/UserVerificationFactorTwoTOTP.tsx
function UserVerificationFactorTwoTOTP(props) {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
    part: "totp2Fa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_UVFactorTwoCodeForm_js__WEBPACK_IMPORTED_MODULE_2__.UVFactorTwoCodeForm, {
      ...props,
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.totpMfa.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.totpMfa.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("reverification.totpMfa.formTitle"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("identityPreviewEditButton__identifier"),
      showAlternativeMethods: props.showAlternativeMethods
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/index.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/index.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerification": () => (/* binding */ UserVerification),
/* harmony export */   "UserVerificationModal": () => (/* binding */ UserVerificationModal)
/* harmony export */ });
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../contexts/components/UserVerification.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js");
/* harmony import */ var _contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/CoreSessionContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useResetPasswordAttempt.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useResetPasswordAttempt.js");
/* harmony import */ var _useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useUserVerificationSession.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js");
/* harmony import */ var _UserVerificationFactorOne_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./UserVerificationFactorOne.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorOne.js");
/* harmony import */ var _UserVerificationFactorTwo_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./UserVerificationFactorTwo.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/UserVerificationFactorTwo.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserVerification/index.tsx
function UserVerificationRoutes() {
  const {
    invalidate
  } = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_1__.useUserVerificationSession)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    return () => {
      invalidate();
    };
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_3__.Flow.Root, {
    flow: "userVerification",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_4__.ResetPasswordAttemptProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_5__.Switch, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_6__.Route, {
          path: "factor-two",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UserVerificationFactorTwo_js__WEBPACK_IMPORTED_MODULE_7__.UserVerificationFactorTwo, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_6__.Route, {
          index: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UserVerificationFactorOne_js__WEBPACK_IMPORTED_MODULE_8__.UserVerificationFactorOne, {})
        })]
      })
    })
  });
}
UserVerificationRoutes.displayName = "UserVerification";
const UserVerification = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_9__.withCoreSessionSwitchGuard)(UserVerificationRoutes);
const UserVerificationModal = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_6__.Route, {
    path: "user-verification",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_10__.UserVerificationContext.Provider, {
      value: {
        componentName: "UserVerification",
        ...props,
        routing: "virtual"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(UserVerification, {
          ...props,
          routing: "virtual"
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js":
/*!**************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/use-after-verification.js ***!
  \**************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useAfterVerification": () => (/* binding */ useAfterVerification)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/UserVerification.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _SignIn_utils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./useResetPasswordAttempt.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useResetPasswordAttempt.js");
/* harmony import */ var _useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./useUserVerificationSession.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/errors */ "./node_modules/@clerk/shared/dist/internal/clerk-js/errors.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");










//#region src/components/UserVerification/use-after-verification.ts
const useAfterVerification = () => {
  const {
    afterVerification
  } = (0,_contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_3__.useUserVerification)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_4__.useSupportEmail)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    setCache
  } = (0,_useUserVerificationSession_js__WEBPACK_IMPORTED_MODULE_5__.useUserVerificationSession)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_6__.useRouter)();
  const resetPasswordAttemptRef = (0,_useResetPasswordAttempt_js__WEBPACK_IMPORTED_MODULE_7__.useResetPasswordAttempt)();
  return {
    handleVerificationResponse: (0,react__WEBPACK_IMPORTED_MODULE_1__.useCallback)(async sessionVerification => {
      setCache({
        data: sessionVerification,
        isLoading: false,
        isValidating: false,
        error: null,
        cachedAt: Date.now()
      });
      switch (sessionVerification.status) {
        case "complete":
          await setActive({
            session: sessionVerification.session.id
          });
          return afterVerification?.({
            passwordReset: (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_8__.isResetPasswordStrategy)(sessionVerification.firstFactorVerification?.strategy) ? resetPasswordAttemptRef?.current : void 0
          });
        case "needs_second_factor":
          return navigate("./factor-two");
        default:
          return console.error((0,_clerk_shared_internal_clerk_js_errors__WEBPACK_IMPORTED_MODULE_0__.clerkInvalidFAPIResponse)(sessionVerification.status, supportEmail));
      }
    }, [navigate, setActive, supportEmail, resetPasswordAttemptRef])
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useResetPasswordAttempt.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useResetPasswordAttempt.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ResetPasswordAttemptProvider": () => (/* binding */ ResetPasswordAttemptProvider),
/* harmony export */   "useResetPasswordAttempt": () => (/* binding */ useResetPasswordAttempt)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/components/UserVerification/useResetPasswordAttempt.tsx
const ResetPasswordAttemptContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
/**
* Holds the new password sent with the last reset password code attempt, so the
* verification result can report it after the second factor, on another route.
*/
const ResetPasswordAttemptProvider = _ref => {
  let {
    children
  } = _ref;
  const ref = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(ResetPasswordAttemptContext.Provider, {
    value: ref,
    children
  });
};
/** `null` outside the UserVerification routes, e.g. when a card renders on its own in tests. */
const useResetPasswordAttempt = () => (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(ResetPasswordAttemptContext);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useReverificationAlternativeStrategies.js":
/*!******************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useReverificationAlternativeStrategies.js ***!
  \******************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "secondFactorsAreEqual": () => (/* binding */ secondFactorsAreEqual),
/* harmony export */   "useReverificationAlternativeStrategies": () => (/* binding */ useReverificationAlternativeStrategies)
/* harmony export */ });
/* harmony import */ var _utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/factorSorting.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/factorSorting.js");
/* harmony import */ var _SignIn_utils_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/webauthn */ "./node_modules/@clerk/shared/dist/webauthn.mjs");





//#region src/components/UserVerification/useReverificationAlternativeStrategies.ts
const firstFactorsAreEqual = (a, b) => {
  if (!a || !b) return false;
  if (a.strategy === "email_code" && b.strategy === "email_code") return a.emailAddressId === b.emailAddressId;
  if (a.strategy === "phone_code" && b.strategy === "phone_code") return a.phoneNumberId === b.phoneNumberId;
  return a.strategy === b.strategy;
};
const secondFactorsAreEqual = (a, b) => {
  if (!a || !b) return false;
  if (a.strategy === "phone_code" && b.strategy === "phone_code") return a.phoneNumberId === b.phoneNumberId;
  return a.strategy === b.strategy;
};
function useReverificationAlternativeStrategies(_ref) {
  let {
    filterOutFactor,
    supportedFirstFactors
  } = _ref;
  const firstPartyFactors = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => supportedFirstFactors ? supportedFirstFactors.filter(f => !f.strategy.startsWith("oauth_")).filter(factor => (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_2__.factorHasLocalStrategy)(factor)).filter(factor => !firstFactorsAreEqual(factor, filterOutFactor)).filter(factor => factor.strategy === "passkey" ? (0,_clerk_shared_webauthn__WEBPACK_IMPORTED_MODULE_1__.isWebAuthnSupported)() : true).sort(_utils_factorSorting_js__WEBPACK_IMPORTED_MODULE_3__.allStrategiesButtonsComparator) : [], [supportedFirstFactors, filterOutFactor]);
  return {
    hasAlternativeStrategies: firstPartyFactors.length > 0,
    firstPartyFactors
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/useUserVerificationSession.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useUserVerificationSession": () => (/* binding */ useUserVerificationSession),
/* harmony export */   "withUserVerificationSessionGuard": () => (/* binding */ withUserVerificationSessionGuard)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/UserVerification.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/UserVerification/useUserVerificationSession.tsx
const useUserVerificationSessionKey = () => {
  const {
    level
  } = (0,_contexts_components_UserVerification_js__WEBPACK_IMPORTED_MODULE_2__.useUserVerification)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => ({
    level: level || "second_factor"
  }), [level]);
};
const useUserVerificationSession = () => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const key = useUserVerificationSessionKey();
  return {
    ...(0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__.useFetch)(session ? session.startVerification : void 0, key, {
      throttleTime: 300
    })
  };
};
function withUserVerificationSessionGuard(Component) {
  const Hoc = props => {
    const {
      isLoading,
      data
    } = useUserVerificationSession();
    if (isLoading || !data) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_5__.LoadingCard, {});
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/utils.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/utils.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "sortByPrimaryFactor": () => (/* binding */ sortByPrimaryFactor)
/* harmony export */ });
//#region src/components/UserVerification/utils.ts
function sortByPrimaryFactor(a, b) {
  if ("primary" in a && a.primary && !("primary" in b && b.primary)) return -1;
  if ("primary" in b && b.primary && !("primary" in a && a.primary)) return 1;
  return 0;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/withHavingTrouble.js":
/*!*********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/withHavingTrouble.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withHavingTrouble": () => (/* binding */ withHavingTrouble)
/* harmony export */ });
/* harmony import */ var _HavingTrouble_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./HavingTrouble.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserVerification/HavingTrouble.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/UserVerification/withHavingTrouble.tsx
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "withCoreSessionSwitchGuard": () => (/* binding */ withCoreSessionSwitchGuard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/contexts/CoreSessionContext.tsx
function withCoreSessionSwitchGuard(Component) {
  const Hoc = props => {
    /**
    * Avoid simply checking if session is falsy, checking against undefined is preferable as it means that clerk has not loaded yet
    */
    if (typeof (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__internal_useSessionBase)() === "undefined") return null;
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserVerification.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserVerificationContext": () => (/* binding */ UserVerificationContext),
/* harmony export */   "useUserVerification": () => (/* binding */ useUserVerification)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/contexts/components/UserVerification.ts
const UserVerificationContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useUserVerification = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(UserVerificationContext);
  if (!context || context.componentName !== "UserVerification") throw new Error("Clerk: useUserVerificationContext called outside of the mounted UserVerification component.");
  const {
    componentName,
    ...ctx
  } = context;
  return {
    ...ctx,
    componentName
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/IdentityPreview.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/IdentityPreview.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IdentityPreview": () => (/* binding */ IdentityPreview)
/* harmony export */ });
/* harmony import */ var _icons_pen_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/pen.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/pen.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../utils/phoneUtils.js */ "./node_modules/@clerk/shared/dist/phone/index.mjs");
/* harmony import */ var _utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/formatSafeIdentifier.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_constants__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/constants */ "./node_modules/@clerk/shared/dist/constants.mjs");










//#region src/elements/IdentityPreview.tsx
const IdentityPreview = props => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const {
    avatarUrl = (0,_clerk_shared_constants__WEBPACK_IMPORTED_MODULE_1__.iconImageUrl)("avatar_placeholder", "jpeg"),
    identifier,
    onClick,
    editButtonAriaLabel,
    ...rest
  } = props;
  const refs = react__WEBPACK_IMPORTED_MODULE_0__.useRef({
    avatarUrl,
    identifier: (0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_3__.formatSafeIdentifier)(identifier)
  });
  const edit = onClick && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Button, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.identityPreviewEditButton,
    variant: "link",
    textVariant: "buttonSmall",
    onClick,
    "aria-label": t(editButtonAriaLabel),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Icon, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.identityPreviewEditButtonIcon,
      icon: _icons_pen_js__WEBPACK_IMPORTED_MODULE_7__["default"]
    })
  });
  if (!refs.current.identifier) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Container, {
    ...rest,
    children: edit
  });
  if ((0,_utils_formatSafeIdentifier_js__WEBPACK_IMPORTED_MODULE_3__.isMaskedIdentifier)(refs.current.identifier) || !refs.current.identifier.startsWith("+")) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(Container, {
    ...rest,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(UsernameOrEmailIdentifier, {
      ...refs.current
    }), edit]
  });
  const flag = (0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_8__.getFlagEmojiFromCountryIso)((0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_8__.parsePhoneString)(refs.current.identifier || "").iso);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(Container, {
    ...rest,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PhoneIdentifier, {
      identifier: refs.current.identifier,
      flag
    }), edit]
  });
};
const IdentifierContainer = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.identityPreviewText,
    colorScheme: "secondary",
    truncate: true,
    ...props
  });
};
const UsernameOrEmailIdentifier = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(IdentifierContainer, {
    children: props.identifier
  });
};
const PhoneIdentifier = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Text, {
      sx: t => ({
        fontSize: t.fontSizes.$sm
      }),
      children: props.flag
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(IdentifierContainer, {
      children: props.identifier
    })]
  });
};
const Container = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_6__.descriptors.identityPreview,
    align: "center",
    gap: 2,
    sx: {
      justifyContent: "center"
    },
    ...props
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/arrow-right.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgArrowRight)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/arrow-right.svg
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
var SvgArrowRight = function SvgArrowRight(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M8.667 11 12 8m0 0L8.667 5M12 8H4"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/building.js":
/*!**************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/building.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgBuilding)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/building.svg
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
var SvgBuilding = function SvgBuilding(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M2.75 13.25h1m0 0v-9.5a1 1 0 0 1 1-1h6.5a1 1 0 0 1 1 1v9.5m-8.5 0h8.5m0 0h1m-6.5 0v-2.5h2.5v2.5m-2.5-7v-.5m2.5.5v-.5"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/pen.js":
/*!*********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/pen.js ***!
  \*********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgPen)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/pen.svg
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
var SvgPen = function SvgPen(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M10.75 13.25h2.5M9.237 3.443l-5.055 4.89a2 2 0 0 0-.562 1.003l-.87 3.914 3.705-.872c.357-.084.683-.264.944-.52l5.228-5.138a2.376 2.376 0 0 0-.066-3.277 2.34 2.34 0 0 0-3.324 0"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/formatSafeIdentifier.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "formatSafeIdentifier": () => (/* binding */ formatSafeIdentifier),
/* harmony export */   "isMaskedIdentifier": () => (/* binding */ isMaskedIdentifier)
/* harmony export */ });
/* harmony import */ var _phoneUtils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./phoneUtils.js */ "./node_modules/@clerk/shared/dist/phone/index.mjs");


//#region src/utils/formatSafeIdentifier.ts
const isMaskedIdentifier = str => str && str.includes("**");
/**
* Formats a string that can contain an email, a username or a phone number.
* Depending on the scenario, the string might be obfuscated (parts of the identifier replaced with "*")
* Refer to the tests for examples.
*/
const formatSafeIdentifier = str => {
  if (!str || str.includes("@") || isMaskedIdentifier(str) || str.match(/[a-zA-Z]/) || !str.startsWith("+")) return str;
  return (0,_phoneUtils_js__WEBPACK_IMPORTED_MODULE_0__.stringToFormattedPhoneString)(str);
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=userverification.chunk.js.map