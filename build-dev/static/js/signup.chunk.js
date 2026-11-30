"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["signup"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/signUpFormFields.mjs":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/signUpFormFields.mjs ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "determineActiveFields": () => (/* binding */ determineActiveFields),
/* harmony export */   "determineRequiredIdentifier": () => (/* binding */ determineRequiredIdentifier),
/* harmony export */   "emailOrPhone": () => (/* binding */ emailOrPhone),
/* harmony export */   "getInitialActiveIdentifier": () => (/* binding */ getInitialActiveIdentifier),
/* harmony export */   "minimizeFieldsForExistingSignup": () => (/* binding */ minimizeFieldsForExistingSignup),
/* harmony export */   "showFormFields": () => (/* binding */ showFormFields)
/* harmony export */ });
/* harmony import */ var _underscore_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../underscore.mjs */ "./node_modules/@clerk/shared/dist/underscore.mjs");


//#region src/internal/clerk-js/signUpFormFields.ts
const FieldKeys = ["emailAddress", "phoneNumber", "username", "firstName", "lastName", "password", "ticket", "legalAccepted"];
function determineActiveFields(fieldProps) {
  return FieldKeys.reduce((fields, fieldKey) => {
    const field = getField(fieldKey, fieldProps);
    if (field) fields[fieldKey] = field;
    return fields;
  }, {});
}
function minimizeFieldsForExistingSignup(fields, signUp) {
  if (signUp) {
    const hasEmailFilled = !!signUp.emailAddress;
    const hasVerifiedEmail = signUp.verifications?.emailAddress?.status === "verified";
    const hasVerifiedPhone = signUp.verifications?.phoneNumber?.status === "verified";
    const hasVerifiedExternalAccount = signUp.verifications?.externalAccount?.status === "verified";
    const hasVerifiedWeb3Wallet = signUp.verifications?.web3Wallet?.status === "verified";
    const hasLegalAccepted = signUp.legalAcceptedAt !== null;
    if (hasEmailFilled && hasVerifiedEmail) delete fields.emailAddress;
    if (hasVerifiedPhone) delete fields.phoneNumber;
    if (hasVerifiedExternalAccount || hasVerifiedWeb3Wallet) delete fields.password;
    if (signUp.firstName) delete fields.firstName;
    if (signUp.lastName) delete fields.lastName;
    if (signUp.username) delete fields.username;
    if (hasLegalAccepted) delete fields.legalAccepted;
    Object.entries(fields).forEach(_ref => {
      let [k, v] = _ref;
      if (v && !v.required) delete fields[k];
    });
  }
}
const getInitialActiveIdentifier = (attributes, isProgressiveSignUp, initialValues) => {
  if (initialValues?.emailAddress) return "emailAddress";
  if (initialValues?.phoneNumber) return "phoneNumber";
  if (emailOrPhone(attributes, isProgressiveSignUp)) return "emailAddress";
  const {
    email_address,
    phone_number
  } = attributes;
  if (email_address?.enabled && isProgressiveSignUp ? email_address.required : email_address?.used_for_first_factor) return "emailAddress";
  if (phone_number?.enabled && isProgressiveSignUp ? phone_number.required : phone_number?.used_for_first_factor) return "phoneNumber";
  return null;
};
function showFormFields(userSettings) {
  const {
    authenticatableSocialStrategies,
    web3FirstFactors
  } = userSettings;
  return userSettings.hasValidAuthFactor || !authenticatableSocialStrategies.length && !web3FirstFactors.length;
}
function emailOrPhone(attributes, isProgressiveSignUp) {
  const {
    email_address,
    phone_number
  } = attributes;
  return Boolean(isProgressiveSignUp ? email_address?.enabled && phone_number?.enabled && !email_address.required && !phone_number.required : email_address?.used_for_first_factor && phone_number?.used_for_first_factor);
}
function getField(fieldKey, fieldProps) {
  switch (fieldKey) {
    case "emailAddress":
      return getEmailAddressField(fieldProps);
    case "phoneNumber":
      return getPhoneNumberField(fieldProps);
    case "password":
      return getPasswordField(fieldProps.attributes);
    case "ticket":
      return getTicketField(fieldProps.hasTicket);
    case "legalAccepted":
      return getLegalAcceptedField(fieldProps.legalConsentRequired);
    case "username":
    case "firstName":
    case "lastName":
      return getGenericField(fieldKey, fieldProps.attributes);
    default:
      return;
  }
}
function getEmailAddressField(_ref2) {
  let {
    attributes,
    hasTicket,
    hasEmail,
    activeCommIdentifierType,
    isProgressiveSignUp
  } = _ref2;
  if (isProgressiveSignUp) {
    if (!((!hasTicket || hasTicket && hasEmail) && attributes.email_address?.enabled)) return;
    if (emailOrPhone(attributes, isProgressiveSignUp) && activeCommIdentifierType !== "emailAddress") return;
    const {
      emailShouldBeRequired
    } = determineRequiredIdentifier(attributes);
    return {
      required: emailShouldBeRequired,
      disabled: !!hasTicket && !!hasEmail
    };
  }
  if (!((!hasTicket || hasTicket && hasEmail) && attributes.email_address?.enabled && attributes.email_address?.used_for_first_factor && activeCommIdentifierType === "emailAddress")) return;
  return {
    required: true,
    disabled: !!hasTicket && !!hasEmail
  };
}
function getPhoneNumberField(_ref3) {
  let {
    attributes,
    hasTicket,
    activeCommIdentifierType,
    isProgressiveSignUp
  } = _ref3;
  if (isProgressiveSignUp) {
    if (!attributes.phone_number?.enabled) return;
    if (emailOrPhone(attributes, isProgressiveSignUp) && activeCommIdentifierType !== "phoneNumber") return;
    const {
      phoneShouldBeRequired
    } = determineRequiredIdentifier(attributes);
    return {
      required: phoneShouldBeRequired
    };
  }
  if (!(!hasTicket && attributes.phone_number?.enabled && attributes.phone_number.used_for_first_factor && activeCommIdentifierType === "phoneNumber")) return;
  return {
    required: true
  };
}
function getPasswordField(attributes) {
  if (!(attributes.password?.enabled && attributes.password.required)) return;
  return {
    required: Boolean(attributes.password?.required)
  };
}
function getTicketField(hasTicket) {
  if (!hasTicket) return;
  return {
    required: true
  };
}
function getLegalAcceptedField(legalConsentRequired) {
  if (!legalConsentRequired) return;
  return {
    required: true
  };
}
function getGenericField(fieldKey, attributes) {
  const attribute = attributes[(0,_underscore_mjs__WEBPACK_IMPORTED_MODULE_0__.camelToSnake)(fieldKey)];
  if (!attribute?.enabled) return;
  return {
    required: attribute.required
  };
}
const outcomePredicates = {
  mirrorServer: [ctx => !ctx.passwordRequired, ctx => ctx.email.required || ctx.phone.required || ctx.username.required && ctx.username.firstFactor],
  none: [ctx => !ctx.email.enabled && !ctx.phone.enabled && !ctx.username.enabled],
  email: [ctx => ctx.email.enabled && !ctx.phone.enabled && !ctx.username.enabled, ctx => ctx.email.enabled && !ctx.email.required && ctx.phone.enabled && !ctx.phone.required, ctx => ctx.username.firstFactor && !ctx.username.required && ctx.email.enabled && !ctx.email.required, ctx => ctx.username.required && !ctx.username.firstFactor && ctx.email.enabled && ctx.phone.enabled],
  phone: [ctx => ctx.phone.enabled && !ctx.email.required && !ctx.phone.required, ctx => ctx.username.firstFactor && !ctx.username.required && ctx.phone.enabled && !ctx.phone.required, ctx => ctx.phone.firstFactor && !ctx.email.firstFactor && !ctx.username.firstFactor, ctx => ctx.username.required && !ctx.username.firstFactor && ctx.phone.enabled && ctx.email.enabled, ctx => !ctx.email.enabled && ctx.phone.enabled && ctx.username.enabled],
  username: [ctx => ctx.username.enabled && ctx.username.firstFactor && !ctx.email.enabled && !ctx.phone.enabled, ctx => ctx.username.required && !ctx.username.firstFactor && ctx.email.enabled && ctx.phone.enabled]
};
/**
* When password is required, we need to ensure at least one identifier
* (email, phone, or username) is also required
*/
function determineRequiredIdentifier(attributes) {
  const ctx = {
    passwordRequired: Boolean(attributes.password?.enabled && attributes.password.required),
    email: {
      enabled: Boolean(attributes.email_address?.enabled),
      required: Boolean(attributes.email_address?.required),
      firstFactor: Boolean(attributes.email_address?.used_for_first_factor)
    },
    phone: {
      enabled: Boolean(attributes.phone_number?.enabled),
      required: Boolean(attributes.phone_number?.required),
      firstFactor: Boolean(attributes.phone_number?.used_for_first_factor)
    },
    username: {
      enabled: Boolean(attributes.username?.enabled),
      required: Boolean(attributes.username?.required),
      firstFactor: Boolean(attributes.username?.used_for_first_factor)
    }
  };
  const outcomeMet = outcome => outcomePredicates[outcome].some(predicate => predicate(ctx));
  if (outcomeMet("mirrorServer")) return {
    emailShouldBeRequired: ctx.email.required,
    phoneShouldBeRequired: ctx.phone.required,
    usernameShouldBeRequired: ctx.username.required
  };
  if (outcomeMet("none")) return {
    emailShouldBeRequired: false,
    phoneShouldBeRequired: false,
    usernameShouldBeRequired: false
  };
  const emailShouldBeRequired = outcomeMet("email");
  const phoneShouldBeRequired = outcomeMet("phone");
  const usernameShouldBeRequired = outcomeMet("username");
  if (ctx.passwordRequired && !emailShouldBeRequired && !phoneShouldBeRequired && !usernameShouldBeRequired) return {
    emailShouldBeRequired: true,
    phoneShouldBeRequired: false,
    usernameShouldBeRequired: false
  };
  return {
    emailShouldBeRequired,
    phoneShouldBeRequired,
    usernameShouldBeRequired
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/_virtual/_rolldown/runtime.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/_virtual/_rolldown/runtime.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "__exportAll": () => (/* binding */ __exportAll),
/* harmony export */   "__reExport": () => (/* binding */ __reExport)
/* harmony export */ });
//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
  let target = {};
  for (var name in all) {
    __defProp(target, name, {
      get: all[name],
      enumerable: true
    });
  }
  if (!no_symbols) {
    __defProp(target, Symbol.toStringTag, {
      value: "Module"
    });
  }
  return target;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
      key = keys[i];
      if (!__hasOwnProp.call(to, key) && key !== except) {
        __defProp(to, key, {
          get: (k => from[k]).bind(null, key),
          enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
        });
      }
    }
  }
  return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget && __copyProps(secondTarget, mod, "default"));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpContinue.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpContinue.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpContinue": () => (/* binding */ SignUpContinue)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../elements/ReversibleContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ReversibleContainer.js");
/* harmony import */ var _utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/usernameUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/usernameUtils.js");
/* harmony import */ var _SignUpForm_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ./SignUpForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpForm.js");
/* harmony import */ var _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./signUpFormHelpers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/signUpFormHelpers.js");
/* harmony import */ var _SignUpSocialButtons_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ./SignUpSocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSocialButtons.js");
/* harmony import */ var _useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./useCompleteSignUpFlow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


























//#region src/components/SignUp/SignUpContinue.tsx
function SignUpContinueInternal() {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const {
    displayConfig,
    userSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)();
  const {
    attributes,
    usernameSettings
  } = userSettings;
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_5__.useLocalizations)();
  const {
    signInUrl,
    unsafeMetadata,
    initialValues = {},
    isCombinedFlow: _isCombinedFlow
  } = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_6__.useSignUpContext)();
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_7__.useCoreSignUp)();
  const isWithinSignInContext = !!react__WEBPACK_IMPORTED_MODULE_0__.useContext(_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_8__.SignInContext);
  const isCombinedFlow = !!(_isCombinedFlow && !!isWithinSignInContext);
  const isProgressiveSignUp = userSettings.signUp.progressive;
  const [activeCommIdentifierType, setActiveCommIdentifierType] = react__WEBPACK_IMPORTED_MODULE_0__.useState((0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.getInitialActiveIdentifier)(attributes, userSettings.signUp.progressive));
  const completeSignUpFlow = (0,_useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_10__.useCompleteSignUpFlow)();
  const formState = {
    firstName: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("firstName", initialValues.firstName || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__firstName"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__firstName")
    }),
    lastName: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("lastName", initialValues.lastName || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__lastName"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__lastName")
    }),
    emailAddress: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("emailAddress", initialValues.emailAddress || signUp.emailAddress || "", {
      type: "email",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__emailAddress"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__emailAddress")
    }),
    username: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("username", initialValues.username || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__username"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__username"),
      transformer: value => value.trim(),
      buildErrorMessage: errors => (0,_utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_13__.createUsernameError)(errors, {
        t,
        locale,
        usernameSettings
      })
    }),
    phoneNumber: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("phoneNumber", initialValues.phoneNumber || "", {
      type: "tel",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__phoneNumber"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__phoneNumber")
    }),
    password: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("password", "", {
      type: "password",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldLabel__password"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formFieldInputPlaceholder__signUpPassword"),
      validatePassword: true
    }),
    legalAccepted: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.useFormControl)("legalAccepted", "", {
      type: "checkbox",
      label: "",
      defaultChecked: false,
      isRequired: userSettings.signUp.legal_consent_enabled || false
    })
  };
  const onlyLegalConsentMissing = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => signUp.missingFields && signUp.missingFields.length === 1 && signUp.missingFields[0] === "legal_accepted" && signUp.unverifiedFields && signUp.unverifiedFields.length === 0, [signUp.missingFields, signUp.unverifiedFields]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!signUp.id && clerk.__internal_setActiveInProgress !== true) navigate(displayConfig.signUpUrl);
  }, []);
  if (!signUp.id) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_15__.LoadingCard, {});
  const hasEmail = !!formState.emailAddress.value;
  const hasVerifiedExternalAccount = signUp.verifications?.externalAccount?.status == "verified";
  const fields = (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.determineActiveFields)({
    attributes,
    hasEmail,
    activeCommIdentifierType,
    signUp,
    isProgressiveSignUp,
    legalConsentRequired: userSettings.signUp.legal_consent_enabled
  });
  (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.minimizeFieldsForExistingSignup)(fields, signUp);
  const oauthOptions = userSettings.authenticatableSocialStrategies;
  const handleChangeActive = type => {
    if (!(0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp)) return;
    setActiveCommIdentifierType(type);
  };
  const handleSubmit = async e => {
    e.preventDefault();
    const fieldsToSubmit = Object.entries(fields).reduce((acc, _ref) => {
      let [k, v] = _ref;
      return [...acc, ...(v && formState[k] ? [formState[k]] : [])];
    }, []);
    if (unsafeMetadata) fieldsToSubmit.push({
      id: "unsafeMetadata",
      value: unsafeMetadata
    });
    const emailAddressProvided = !!(fieldsToSubmit.find(f => f.id === "emailAddress")?.value || "");
    const phoneNumberProvided = !!(fieldsToSubmit.find(f => f.id === "phoneNumber")?.value || "");
    if (signUp.missingFields.includes("email_address") && signUp.missingFields.includes("phone_number") && !emailAddressProvided && !phoneNumberProvided && (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp)) {
      fieldsToSubmit.push(formState.emailAddress);
      fieldsToSubmit.push(formState.phoneNumber);
    }
    card.setLoading();
    card.setError(void 0);
    return signUp.update((0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_11__.buildRequest)(fieldsToSubmit)).then(res => completeSignUpFlow({
      signUp: res,
      verifyEmailPath: "./verify-email-address",
      verifyPhonePath: "./verify-phone-number",
      protectCheckPath: "../protect-check"
    })).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__.handleError)(err, fieldsToSubmit, card.setError)).finally(() => card.setIdle());
  };
  const canToggleEmailPhone = (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_9__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp);
  const showOauthProviders = !hasVerifiedExternalAccount && oauthOptions.length > 0;
  const headerTitle = !onlyLegalConsentMissing ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.continue.title") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.legalConsent.continue.title");
  const headerSubtitle = !onlyLegalConsentMissing ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.continue.subtitle") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.legalConsent.continue.subtitle");
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_17__.Flow.Part, {
    part: "complete",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_19__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_19__.Header.Title, {
            localizationKey: headerTitle
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_19__.Header.Subtitle, {
            localizationKey: headerSubtitle
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_20__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_21__.descriptors.main,
          gap: 8,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_22__.SocialButtonsReversibleContainerWithDivider, {
            children: [showOauthProviders && !onlyLegalConsentMissing && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_SignUpSocialButtons_js__WEBPACK_IMPORTED_MODULE_23__.SignUpSocialButtons, {
              enableOAuthProviders: showOauthProviders,
              enableWeb3Providers: false,
              enableAlternativePhoneCodeProviders: false,
              continueSignUp: true
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_SignUpForm_js__WEBPACK_IMPORTED_MODULE_24__.SignUpForm, {
              handleSubmit,
              fields,
              formState,
              onlyLegalAcceptedMissing: onlyLegalConsentMissing,
              canToggleEmailPhone,
              handleEmailPhoneToggle: handleChangeActive
            })]
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.Footer, {
        children: !isCombinedFlow ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.Action, {
          elementId: "signUp",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.continue.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_14__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_18__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("signUp.continue.actionLink"),
            to: isCombinedFlow ? "../../" : clerk.buildUrlWithAuth(signInUrl)
          })]
        }) : null
      })]
    })
  });
}
const SignUpContinue = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(SignUpContinueInternal);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailCodeCard.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailCodeCard.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpEmailCodeCard": () => (/* binding */ SignUpEmailCodeCard)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _SignUpVerificationCodeForm_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./SignUpVerificationCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerificationCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/SignUp/SignUpEmailCodeCard.tsx
const SignUpEmailCodeCard = () => {
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_0__.useCoreSignUp)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const emailVerificationStatus = signUp.verifications.emailAddress.status;
  const hasPendingEmailCodeVerification = emailVerificationStatus === "unverified" && signUp.verifications.emailAddress.strategy === "email_code";
  const shouldAvoidPrepare = !signUp.status || emailVerificationStatus === "verified";
  const shouldAvoidInitialPrepare = shouldAvoidPrepare || hasPendingEmailCodeVerification;
  const prepare = () => {
    if (shouldAvoidPrepare) return;
    return signUp.prepareEmailAddressVerification({
      strategy: "email_code"
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.handleError)(err, [], card.setError));
  };
  (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_3__.useFetch)(shouldAvoidInitialPrepare ? void 0 : () => signUp.prepareEmailAddressVerification({
    strategy: "email_code"
  }), {
    name: "prepare",
    strategy: "email_code",
    number: signUp.emailAddress
  }, {
    staleTime: 100,
    onError: err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_2__.handleError)(err, [], card.setError)
  });
  const attempt = code => signUp.attemptEmailAddressVerification({
    code
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__.Flow.Part, {
    part: "emailCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpVerificationCodeForm_js__WEBPACK_IMPORTED_MODULE_6__.SignUpVerificationCodeForm, {
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.emailCode.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.emailCode.subtitle"),
      inputLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.emailCode.formSubtitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.emailCode.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("identityPreviewEditButton__emailAddress"),
      prepare,
      attempt,
      safeIdentifier: signUp.emailAddress
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailLinkCard.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailLinkCard.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpEmailLinkCard": () => (/* binding */ SignUpEmailLinkCard)
/* harmony export */ });
/* harmony import */ var _hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useEmailLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEmailLink.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../common/EmailLinkStatusCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkStatusCard.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/VerificationLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationLinkCard.js");
/* harmony import */ var _useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./useCompleteSignUpFlow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/SignUp/SignUpEmailLinkCard.tsx
const SignUpEmailLinkCard = () => {
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__.useCoreSignUp)();
  const signUpContext = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.useSignUpContext)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_4__.useCardState)();
  const completeSignUpFlow = (0,_useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_5__.useCompleteSignUpFlow)();
  const [showVerifyModal, setShowVerifyModal] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const {
    startEmailLinkFlow,
    cancelEmailLinkFlow
  } = (0,_hooks_useEmailLink_js__WEBPACK_IMPORTED_MODULE_6__.useEmailLink)(signUp);
  const restartVerification = () => {
    cancelEmailLinkFlow();
    startEmailLinkVerification();
  };
  const startEmailLinkVerification = () => {
    return startEmailLinkFlow({
      redirectUrl: signUpContext.emailLinkRedirectUrl
    }).then(res => handleVerificationResult(res)).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(err, [], card.setError);
    });
  };
  const handleVerificationResult = async su => {
    const ver = su.verifications.emailAddress;
    if (ver.status === "expired") card.setError(t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("formFieldError__verificationLinkExpired")));else if (ver.verifiedFromTheSameClient()) setShowVerifyModal(true);else await completeSignUpFlow({
      signUp: su,
      continuePath: "../continue",
      verifyEmailPath: "../verify-email-address",
      verifyPhonePath: "../verify-phone-number",
      protectCheckPath: "../protect-check"
    });
  };
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    startEmailLinkVerification();
  }, []);
  if (showVerifyModal) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_common_EmailLinkStatusCard_js__WEBPACK_IMPORTED_MODULE_10__.EmailLinkStatusCard, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.verifiedSwitchTab.title"),
    subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.verifiedSwitchTab.subtitleNewTab"),
    status: "verified_switch_tab"
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_11__.Flow.Part, {
    part: "emailLink",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_VerificationLinkCard_js__WEBPACK_IMPORTED_MODULE_12__.VerificationLinkCard, {
      cardTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.title"),
      cardSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.subtitle"),
      formTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.formTitle"),
      formSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.formSubtitle"),
      resendButton: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("signUp.emailLink.resendButton"),
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("identityPreviewEditButton__emailAddress"),
      onResendCodeClicked: restartVerification,
      safeIdentifier: signUp.emailAddress
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEnterpriseConnections.js":
/*!*********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEnterpriseConnections.js ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpEnterpriseConnections": () => (/* binding */ SignUpEnterpriseConnections)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../common/ChooseEnterpriseConnectionCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ChooseEnterpriseConnectionCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react/index */ "./node_modules/@clerk/shared/dist/react/index.mjs");











//#region src/components/SignUp/SignUpEnterpriseConnections.tsx
const SignUpEnterpriseConnectionsInternal = () => {
  const clerk = (0,_clerk_shared_react_index__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const ctx = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_1__.useSignUpContext)();
  const signUp = clerk.client.signUp;
  const {
    data: enterpriseConnections,
    isLoading
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_2__.useFetch)(signUp?.__experimental_getEnterpriseConnections, {
    signUpId: signUp.id
  });
  const handleEnterpriseSSO = enterpriseConnectionId => {
    const redirectUrl = ctx.ssoCallbackUrl;
    const redirectUrlComplete = ctx.afterSignUpUrl || "/";
    return signUp.authenticateWithRedirect({
      strategy: "enterprise_sso",
      redirectUrl,
      redirectUrlComplete,
      continueSignUp: true,
      enterpriseConnectionId
    });
  };
  if (!isLoading && !enterpriseConnections?.length) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_4__.Flow.Part, {
    part: "enterpriseConnections",
    children: enterpriseConnections?.length ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_ChooseEnterpriseConnectionCard_js__WEBPACK_IMPORTED_MODULE_5__.ChooseEnterpriseConnectionCard, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signUp.enterpriseConnections.title"),
      subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signUp.enterpriseConnections.subtitle"),
      onClick: handleEnterpriseSSO,
      enterpriseConnections
    }) : isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_7__.LoadingCard, {}) : null
  });
};
/**
* @experimental
*/
const SignUpEnterpriseConnections = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_8__.withRedirectToAfterSignUp)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_9__.withCardStateProvider)(SignUpEnterpriseConnectionsInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpForm.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpForm.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpForm": () => (/* binding */ SignUpForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_LegalConsentCheckbox_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/LegalConsentCheckbox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LegalConsentCheckbox.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/SignUp/SignUpForm.tsx
const SignUpForm = props => {
  const {
    handleSubmit,
    fields,
    formState,
    canToggleEmailPhone,
    onlyLegalAcceptedMissing = false,
    handleEmailPhoneToggle
  } = props;
  const {
    showOptionalFields
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)().parsedOptions;
  const shouldShow = name => {
    if ((name === "emailAddress" || name === "phoneNumber") && canToggleEmailPhone) return !!fields[name];
    return !!fields[name] && (showOptionalFields || fields[name]?.required);
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.Root, {
    onSubmit: handleSubmit,
    gap: 8,
    children: [!onlyLegalAcceptedMissing && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
      gap: 6,
      children: [(shouldShow("firstName") || shouldShow("lastName")) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
        elementId: "name",
        sx: {
          [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.sm]: {
            flexWrap: "wrap"
          }
        },
        children: [shouldShow("firstName") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PlainInput, {
          ...formState.firstName.props,
          isRequired: fields.firstName?.required,
          isOptional: !fields.firstName?.required,
          autoComplete: "given-name"
        }), shouldShow("lastName") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PlainInput, {
          ...formState.lastName.props,
          isRequired: fields.lastName?.required,
          isOptional: !fields.lastName?.required,
          autoComplete: "family-name"
        })]
      }), shouldShow("username") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
        elementId: "username",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PlainInput, {
          ...formState.username.props,
          isRequired: fields.username?.required,
          isOptional: !fields.username?.required,
          autoComplete: "username"
        })
      }), shouldShow("emailAddress") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
        elementId: "emailAddress",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PlainInput, {
          ...formState.emailAddress.props,
          isRequired: fields.emailAddress?.required,
          isOptional: !fields.emailAddress?.required,
          isDisabled: fields.emailAddress?.disabled,
          autoComplete: "email",
          actionLabel: canToggleEmailPhone ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signUp.start.actionLink__use_phone") : void 0,
          onActionClicked: canToggleEmailPhone ? () => handleEmailPhoneToggle("phoneNumber") : void 0
        })
      }), shouldShow("phoneNumber") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
        elementId: "phoneNumber",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PhoneInput, {
          ...formState.phoneNumber.props,
          isRequired: fields.phoneNumber?.required,
          isOptional: !fields.phoneNumber?.required,
          autoComplete: "tel",
          actionLabel: canToggleEmailPhone ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("signUp.start.actionLink__use_email") : void 0,
          onActionClicked: canToggleEmailPhone ? () => handleEmailPhoneToggle("emailAddress") : void 0
        })
      }), shouldShow("password") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
        elementId: "password",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.PasswordInput, {
          ...formState.password.props,
          isRequired: fields.password?.required,
          isOptional: !fields.password?.required,
          autoComplete: "new-password"
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
      center: true,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Col, {
        gap: 6,
        sx: {
          width: "100%"
        },
        children: [shouldShow("legalAccepted") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.ControlRow, {
          elementId: "legalAccepted",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LegalConsentCheckbox_js__WEBPACK_IMPORTED_MODULE_7__.LegalCheckbox, {
            ...formState.legalAccepted.props,
            isRequired: fields.legalAccepted?.required
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_3__.Form.SubmitButton, {
          hasArrow: true,
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formButtonPrimary")
        })]
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpPhoneCodeCard.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpPhoneCodeCard.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpPhoneCodeCard": () => (/* binding */ SignUpPhoneCodeCard)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _SignUpVerificationCodeForm_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SignUpVerificationCodeForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerificationCodeForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/alternativePhoneCode */ "./node_modules/@clerk/shared/dist/alternativePhoneCode.mjs");











//#region src/components/SignUp/SignUpPhoneCodeCard.tsx
const SignUpPhoneCodeCard = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(() => {
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_2__.useCoreSignUp)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const channel = signUp.verifications.phoneNumber.channel;
  const phoneVerificationStatus = signUp.verifications.phoneNumber.status;
  const hasPendingPhoneCodeVerification = phoneVerificationStatus === "unverified" && signUp.verifications.phoneNumber.strategy === "phone_code";
  const shouldAvoidPrepare = !signUp.status || phoneVerificationStatus === "verified";
  const isAlternativePhoneCodeProvider = !!channel && channel !== "sms";
  const channelToBeSent = isAlternativePhoneCodeProvider ? channel : void 0;
  const prepare = () => {
    if (shouldAvoidPrepare) return;
    return signUp.preparePhoneNumberVerification({
      strategy: "phone_code",
      channel: channelToBeSent
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError));
  };
  (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_4__.useFetch)(shouldAvoidPrepare || hasPendingPhoneCodeVerification || isAlternativePhoneCodeProvider ? void 0 : () => signUp.preparePhoneNumberVerification({
    strategy: "phone_code",
    channel: void 0
  }), {
    name: "signUp.preparePhoneNumberVerification",
    strategy: "phone_code",
    number: signUp.phoneNumber
  }, {
    staleTime: 100,
    onError: err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError)
  });
  const attempt = code => signUp.attemptPhoneNumberVerification({
    code
  });
  let cardTitleKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.phoneCode.title");
  let cardSubtitleKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.phoneCode.subtitle");
  let resendButtonKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.phoneCode.resendButton");
  if (isAlternativePhoneCodeProvider) {
    const provider = (0,_clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_0__.getAlternativePhoneCodeProviderData)(channel)?.name;
    cardTitleKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.alternativePhoneCodeProvider.title", {
      provider: provider || ""
    });
    cardSubtitleKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.alternativePhoneCodeProvider.subtitle", {
      provider: provider || ""
    });
    resendButtonKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("signUp.alternativePhoneCodeProvider.resendButton");
  }
  const prepareWithSMS = () => {
    card.setLoading();
    card.setError(void 0);
    signUp.preparePhoneNumberVerification({
      strategy: "phone_code",
      channel: void 0
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_3__.handleError)(err, [], card.setError)).finally(() => card.setIdle());
  };
  if (card.isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_7__.LoadingCard, {});
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_8__.Flow.Part, {
    part: "phoneCode",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_SignUpVerificationCodeForm_js__WEBPACK_IMPORTED_MODULE_9__.SignUpVerificationCodeForm, {
      cardTitle: cardTitleKey,
      cardSubtitle: cardSubtitleKey,
      resendButton: resendButtonKey,
      prepare,
      attempt,
      safeIdentifier: signUp.phoneNumber,
      identityPreviewEditButtonAriaLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("identityPreviewEditButton__phoneNumber"),
      alternativeMethodsLabel: isAlternativePhoneCodeProvider ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("footerActionLink__alternativePhoneCodeProvider") : void 0,
      onShowAlternativeMethodsClicked: isAlternativePhoneCodeProvider ? prepareWithSMS : void 0,
      showAlternativeMethods: isAlternativePhoneCodeProvider ? true : void 0
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpProtectCheck.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpProtectCheck.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpProtectCheck": () => (/* binding */ SignUpProtectCheck)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useNavigateToFlowStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/actionBlocked.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/actionBlocked.mjs");
/* harmony import */ var _common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/ActionBlockedCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ActionBlockedCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useProtectCheckRunner.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useProtectCheckRunner.js");
/* harmony import */ var _ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../ProtectCheck/ProtectCheckCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/ProtectCheck/ProtectCheckCard.js");
/* harmony import */ var _util_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./util.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/util.js");
/* harmony import */ var _useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./useCompleteSignUpFlow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/SignUp/SignUpProtectCheck.tsx
function SignUpProtectCheckInternal() {
  let {
    verifyEmailPath = "../verify-email-address",
    verifyPhonePath = "../verify-phone-number",
    continuePath = "../continue",
    protectCheckPath = ".",
    oauthCallbackParams
  } = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_3__.useCoreSignUp)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_4__.useRouter)();
  const {
    __internal_resumeAfterProtectCheck
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    navigateOnSetActive
  } = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_5__.useSignUpContext)();
  const {
    navigateToFlowStart
  } = (0,_hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_6__.useNavigateToFlowStart)();
  const completeSignUpFlow = (0,_useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_7__.useCompleteSignUpFlow)();
  const [everSawProtectCheck, setEverSawProtectCheck] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!!signUp.protectCheck);
  const didStartNoCheckFallbackRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  const didResumeOAuthCallbackRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(false);
  if (signUp.protectCheck && !everSawProtectCheck) setEverSawProtectCheck(true);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!signUp.protectCheck && !everSawProtectCheck && !didStartNoCheckFallbackRef.current) {
      didStartNoCheckFallbackRef.current = true;
      navigateToFlowStart();
    }
  }, [everSawProtectCheck, navigateToFlowStart, signUp.protectCheck]);
  const runner = (0,_hooks_useProtectCheckRunner_js__WEBPACK_IMPORTED_MODULE_8__.useProtectCheckRunner)({
    getProtectCheck: () => signUp.protectCheck,
    getResource: () => signUp,
    reload: () => signUp.reload(),
    submitProtectCheck: params => signUp.submitProtectCheck(params),
    onResolved: async (updatedSignUp, isCancelled) => {
      if (isCancelled()) return;
      if (oauthCallbackParams && typeof __internal_resumeAfterProtectCheck === "function" && (didResumeOAuthCallbackRef.current || (0,_util_js__WEBPACK_IMPORTED_MODULE_9__.isSignUpPendingOAuthTransfer)(updatedSignUp))) {
        didResumeOAuthCallbackRef.current = true;
        await __internal_resumeAfterProtectCheck({
          ...oauthCallbackParams,
          __internal_navigateOnSetActive: navigateOnSetActive
        }, navigate);
        return;
      }
      await completeSignUpFlow({
        signUp: updatedSignUp,
        verifyEmailPath,
        verifyPhonePath,
        protectCheckPath,
        continuePath
      });
    }
  });
  if (!signUp.protectCheck && !everSawProtectCheck) return null;
  const blockedDetails = (0,_utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_10__.actionBlockedDetailsFrom)(card.rawError);
  if (blockedDetails) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_12__.ActionBlockedCard, {
    details: blockedDetails
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_11__.jsx)(_ProtectCheck_ProtectCheckCard_js__WEBPACK_IMPORTED_MODULE_13__.ProtectCheckCard, {
    flow: "signUp",
    runner
  });
}
const SignUpProtectCheck = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__.withRedirectToAfterSignUp)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(SignUpProtectCheckInternal));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpRestrictedAccess.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpRestrictedAccess.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpRestrictedAccess": () => (/* binding */ SignUpRestrictedAccess)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_block_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../icons/block.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/block.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useSupportEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useSupportEmail.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/SignUp/SignUpRestrictedAccess.tsx
const SignUpRestrictedAccess = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const {
    signInUrl,
    waitlistUrl
  } = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__.useSignUpContext)();
  const supportEmail = (0,_hooks_useSupportEmail_js__WEBPACK_IMPORTED_MODULE_5__.useSupportEmail)();
  const {
    userSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_6__.useEnvironment)();
  const {
    mode
  } = userSettings.signUp;
  const handleEmailSupport = () => {
    window.location.href = `mailto:${supportEmail}`;
  };
  const handleWaitlistNavigate = async () => {
    await navigate(clerk.buildUrlWithAuth(waitlistUrl));
  };
  const subtitle = mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__.SIGN_UP_MODES.RESTRICTED ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.subtitle") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.subtitleWaitlist");
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Root, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Root, {
        showLogo: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Icon, {
          icon: _icons_block_js__WEBPACK_IMPORTED_MODULE_12__["default"],
          sx: t => ({
            margin: "auto",
            width: t.sizes.$10,
            height: t.sizes.$10
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.title")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_10__.Header.Subtitle, {
          localizationKey: subtitle
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Alert, {
        children: card.error
      }), mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__.SIGN_UP_MODES.RESTRICTED && supportEmail && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
        direction: "col",
        gap: 4,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Button, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.blockButton__emailSupport"),
          onClick: handleEmailSupport
        })
      }), mode === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__.SIGN_UP_MODES.WAITLIST && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
        direction: "col",
        gap: 4,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Button, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.blockButton__joinWaitlist"),
          onClick: handleWaitlistNavigate
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Footer, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Action, {
        elementId: "signUp",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.ActionText, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.actionText")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.ActionLink, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.restrictedAccess.actionLink"),
          to: clerk.buildUrlWithAuth(signInUrl)
        })]
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSSOCallback.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSSOCallback.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpSSOCallback": () => (/* binding */ SignUpSSOCallback)
/* harmony export */ });
/* harmony import */ var _common_SSOCallback_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/SSOCallback.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/SSOCallback.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");



//#region src/components/SignUp/SignUpSSOCallback.tsx
const SignUpSSOCallback = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__.withRedirectToSignUpTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_0__.withRedirectToAfterSignUp)(_common_SSOCallback_js__WEBPACK_IMPORTED_MODULE_1__.SSOCallback));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSocialButtons.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSocialButtons.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpSocialButtons": () => (/* binding */ SignUpSocialButtons)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/web3CallbackErrorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/web3CallbackErrorHandler.js");
/* harmony import */ var _SignIn_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../SignIn/buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _utils_originPrefersPopup_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/originPrefersPopup.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/originPrefersPopup.js");
/* harmony import */ var _elements_SocialButtons_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/SocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SocialButtons.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/SignUp/SignUpSocialButtons.tsx
const SignUpSocialButtons = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const ctx = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__.useSignUpContext)();
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_5__.useCoreSignUp)();
  const redirectUrl = ctx.ssoCallbackUrl;
  const redirectUrlComplete = ctx.afterSignUpUrl || "/";
  const shouldUsePopup = !clerk.__internal_hasOAuthTransport && (ctx.oauthFlow === "popup" || ctx.oauthFlow === "auto" && (0,_utils_originPrefersPopup_js__WEBPACK_IMPORTED_MODULE_6__.originPrefersPopup)());
  const {
    continueSignUp = false,
    onAlternativePhoneCodeProviderClick,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_SocialButtons_js__WEBPACK_IMPORTED_MODULE_8__.SocialButtons, {
    ...rest,
    showLastAuthenticationStrategy: false,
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
        return signUp.authenticateWithPopup({
          strategy,
          redirectUrl,
          redirectUrlComplete,
          popup,
          continueSignUp,
          unsafeMetadata: ctx.unsafeMetadata,
          legalAccepted: props.legalAccepted,
          oidcPrompt: ctx.oidcPrompt
        }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [], card.setError));
      }
      return signUp.authenticateWithRedirect({
        continueSignUp,
        redirectUrl,
        redirectUrlComplete,
        strategy,
        unsafeMetadata: ctx.unsafeMetadata,
        legalAccepted: props.legalAccepted,
        oidcPrompt: ctx.oidcPrompt,
        __internal_callbackParams: {
          ...(0,_SignIn_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_10__.buildSignUpOAuthTransportCallbackParams)(ctx),
          __internal_navigateOnSetActive: ctx.navigateOnSetActive,
          __internal_navigate: navigate
        }
      }).catch(err => {
        (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(err, [], card.setError);
        if (clerk.__internal_hasOAuthTransport) card.setIdle();
      });
    },
    web3Callback: strategy => {
      if (strategy === "web3_solana_signature") return navigate(`choose-wallet?strategy=${strategy}`);
      return clerk.authenticateWithWeb3({
        customNavigate: navigate,
        redirectUrl: redirectUrlComplete,
        signUpContinueUrl: "continue",
        unsafeMetadata: ctx.unsafeMetadata,
        strategy,
        legalAccepted: props.legalAccepted
      }).catch(err => (0,_utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_11__.web3CallbackErrorHandler)(err, card.setError));
    },
    alternativePhoneCodeCallback: channel => {
      onAlternativePhoneCodeProviderClick?.(channel);
    }
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStart.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStart.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpStart": () => (/* binding */ SignUpStart)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/useLoadingStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../contexts/CoreClientContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreClientContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../../utils/actionBlocked.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/actionBlocked.mjs");
/* harmony import */ var _common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! ../../common/ActionBlockedCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ActionBlockedCard.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ../../elements/CaptchaElement.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CaptchaElement.js");
/* harmony import */ var _elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../elements/LoadingCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LoadingCard.js");
/* harmony import */ var _common_withRedirect_js__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ../../common/withRedirect.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/withRedirect.js");
/* harmony import */ var _SignIn_utils_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../SignIn/utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/utils.js");
/* harmony import */ var _elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ../../elements/ReversibleContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ReversibleContainer.js");
/* harmony import */ var _utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../utils/usernameUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/usernameUtils.js");
/* harmony import */ var _SignUpForm_js__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./SignUpForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpForm.js");
/* harmony import */ var _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./signUpFormHelpers.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/signUpFormHelpers.js");
/* harmony import */ var _SignUpSocialButtons_js__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./SignUpSocialButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSocialButtons.js");
/* harmony import */ var _useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./useCompleteSignUpFlow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js");
/* harmony import */ var _SignUpRestrictedAccess_js__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! ./SignUpRestrictedAccess.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpRestrictedAccess.js");
/* harmony import */ var _SignUpStartAlternativePhoneCodePhoneNumberCard_js__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./SignUpStartAlternativePhoneCodePhoneNumberCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartAlternativePhoneCodePhoneNumberCard.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @clerk/shared/alternativePhoneCode */ "./node_modules/@clerk/shared/dist/alternativePhoneCode.mjs");
/* harmony import */ var _clerk_shared_inert__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @clerk/shared/inert */ "./node_modules/@clerk/shared/dist/inert.mjs");









































//#region src/components/SignUp/SignUpStart.tsx
function SignUpStartInternal() {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.useCardState)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_4__.useClerk)();
  const status = (0,_hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_8__.useLoadingStatus)();
  const signUp = (0,_contexts_CoreClientContext_js__WEBPACK_IMPORTED_MODULE_9__.useCoreSignUp)();
  const {
    showOptionalFields
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_10__.useAppearance)().parsedOptions;
  const {
    userSettings,
    authConfig
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_11__.useEnvironment)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_12__.useRouter)();
  const {
    attributes
  } = userSettings;
  const ctx = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_13__.useSignUpContext)();
  const isWithinSignInContext = !!react__WEBPACK_IMPORTED_MODULE_1__.useContext(_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_14__.SignInContext);
  const {
    signInUrl,
    unsafeMetadata
  } = ctx;
  const completeSignUpFlow = (0,_useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_15__.useCompleteSignUpFlow)();
  const isCombinedFlow = !!(ctx.isCombinedFlow && !!isWithinSignInContext);
  const [activeCommIdentifierType, setActiveCommIdentifierType] = react__WEBPACK_IMPORTED_MODULE_1__.useState(() => (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.getInitialActiveIdentifier)(attributes, userSettings.signUp.progressive, {
    phoneNumber: ctx.initialValues?.phoneNumber === null ? void 0 : ctx.initialValues?.phoneNumber,
    emailAddress: ctx.initialValues?.emailAddress === null ? void 0 : ctx.initialValues?.emailAddress,
    ...(isCombinedFlow ? {
      emailAddress: signUp.emailAddress,
      phoneNumber: signUp.phoneNumber
    } : {})
  }));
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_17__.useLocalizations)();
  const initialValues = ctx.initialValues || {};
  const [alternativePhoneCodeProvider, setAlternativePhoneCodeProvider] = react__WEBPACK_IMPORTED_MODULE_1__.useState(null);
  const [missingRequirementsWithTicket, setMissingRequirementsWithTicket] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const [captchaIsInteractive, setCaptchaIsInteractive] = react__WEBPACK_IMPORTED_MODULE_1__.useState(false);
  const {
    userSettings: {
      passwordSettings,
      usernameSettings
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_11__.useEnvironment)();
  const {
    mode
  } = userSettings.signUp;
  const formState = {
    firstName: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("firstName", signUp.firstName || initialValues.firstName || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__firstName"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__firstName")
    }),
    lastName: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("lastName", signUp.lastName || initialValues.lastName || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__lastName"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__lastName")
    }),
    emailAddress: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("emailAddress", signUp.emailAddress || initialValues.emailAddress || "", {
      type: "email",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__emailAddress"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__emailAddress")
    }),
    username: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("username", signUp.username || initialValues.username || "", {
      type: "text",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__username"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__username"),
      transformer: value => value.trim(),
      buildErrorMessage: errors => (0,_utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_20__.createUsernameError)(errors, {
        t,
        locale,
        usernameSettings
      })
    }),
    phoneNumber: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("phoneNumber", signUp.phoneNumber || initialValues.phoneNumber || "", {
      type: "tel",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__phoneNumber"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__phoneNumber")
    }),
    legalAccepted: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("legalAccepted", "", {
      type: "checkbox",
      label: "",
      defaultChecked: false,
      isRequired: userSettings.signUp.legal_consent_enabled || false
    }),
    password: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("password", "", {
      type: "password",
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldLabel__password"),
      placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("formFieldInputPlaceholder__signUpPassword"),
      validatePassword: true,
      buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_21__.createPasswordError)(errors, {
        t,
        locale,
        passwordSettings
      })
    }),
    ticket: (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.useFormControl)("ticket", (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_ticket") || (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_invitation_token") || "")
  };
  const hasTicket = !!formState.ticket.value;
  const hasExistingSignUpWithTicket = !!(signUp.id && signUp.status !== null && ((0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_ticket") || (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_invitation_token")));
  const hasEmail = !!formState.emailAddress.value;
  const isProgressiveSignUp = userSettings.signUp.progressive;
  const isLegalConsentEnabled = userSettings.signUp.legal_consent_enabled;
  const fields = (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.determineActiveFields)({
    attributes,
    hasTicket: hasTicket || hasExistingSignUpWithTicket,
    hasEmail,
    activeCommIdentifierType,
    isProgressiveSignUp,
    legalConsentRequired: isLegalConsentEnabled
  });
  const handleTokenFlow = () => {
    if (!formState.ticket.value) return;
    status.setLoading();
    card.setLoading();
    signUp.create({
      strategy: "ticket",
      ticket: formState.ticket.value,
      unsafeMetadata
    }).then(signUp => {
      formState.emailAddress.setValue(signUp.emailAddress || "");
      if (signUp.status === "missing_requirements") setMissingRequirementsWithTicket(true);
      return completeSignUpFlow({
        signUp,
        verifyEmailPath: "verify-email-address",
        verifyPhonePath: "verify-phone-number",
        protectCheckPath: "protect-check",
        continuePath: "continue"
      });
    }).catch(err => {
      formState.ticket.setValue("");
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_22__.handleError)(err, [], card.setError);
    }).finally(() => {
      if (signUp.missingFields.some(mf => mf === "enterprise_sso")) return;
      status.setIdle();
      card.setIdle();
    });
  };
  react__WEBPACK_IMPORTED_MODULE_1__.useLayoutEffect(() => {
    handleTokenFlow();
  }, []);
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    async function handleOauthError() {
      const error = signUp.verifications.externalAccount.error;
      if (error) {
        switch (error.code) {
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.NOT_ALLOWED_TO_SIGN_UP:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.OAUTH_ACCESS_DENIED:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.NOT_ALLOWED_ACCESS:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.SAML_USER_ATTRIBUTE_MISSING:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.OAUTH_EMAIL_DOMAIN_RESERVED_BY_SAML:
          case _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.ERROR_CODES.USER_LOCKED:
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
            card.setError("Unable to complete action at this time. If the problem persists please contact support.");
        }
        await signUp.create({});
      }
    }
    handleOauthError();
  }, []);
  const handleChangeActive = type => {
    if (!(0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp)) return;
    setActiveCommIdentifierType(type);
  };
  const handleSubmit = async e => {
    e.preventDefault();
    const fieldsToSubmit = Object.entries(fields).reduce((acc, _ref) => {
      let [k, v] = _ref;
      acc.push(...(v && formState[k] ? [formState[k]] : []));
      return acc;
    }, []);
    if (unsafeMetadata) {
      const noop = () => {};
      fieldsToSubmit.push({
        id: "unsafeMetadata",
        value: unsafeMetadata,
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
    }
    if (fields.ticket || hasExistingSignUpWithTicket) {
      const noop = () => {};
      fieldsToSubmit.push({
        id: "strategy",
        value: "ticket",
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
      if (!formState.ticket.value && hasExistingSignUpWithTicket) {
        const ticketValue = (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_ticket") || (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_3__.getClerkQueryParam)("__clerk_invitation_token");
        if (ticketValue) fieldsToSubmit.push({
          id: "ticket",
          value: ticketValue,
          clearFeedback: noop,
          setValue: noop,
          onChange: noop,
          setError: noop
        });
      }
    }
    const preferredAlternativePhoneChannel = alternativePhoneCodeProvider?.channel || (0,_SignIn_utils_js__WEBPACK_IMPORTED_MODULE_23__.getPreferredAlternativePhoneChannel)(fieldsToSubmit, authConfig.preferredChannels, "phoneNumber");
    if (preferredAlternativePhoneChannel) {
      const noop = () => {};
      fieldsToSubmit.push({
        id: "strategy",
        value: "phone_code",
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
      fieldsToSubmit.push({
        id: "channel",
        value: preferredAlternativePhoneChannel,
        clearFeedback: noop,
        setValue: noop,
        onChange: noop,
        setError: noop
      });
    }
    const emailAddressProvided = !!(fieldsToSubmit.find(f => f.id === "emailAddress")?.value || "");
    const phoneNumberProvided = !!(fieldsToSubmit.find(f => f.id === "phoneNumber")?.value || "");
    if (!emailAddressProvided && !phoneNumberProvided && (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp)) {
      fieldsToSubmit.push(formState.emailAddress);
      fieldsToSubmit.push(formState.phoneNumber);
    }
    card.setLoading();
    card.setError(void 0);
    let signUpAttempt;
    if (!fields.ticket && !hasExistingSignUpWithTicket) signUpAttempt = signUp.create((0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.buildRequest)(fieldsToSubmit));else signUpAttempt = signUp.upsert((0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_18__.buildRequest)(fieldsToSubmit));
    return signUpAttempt.then(res => completeSignUpFlow({
      signUp: res,
      verifyEmailPath: "verify-email-address",
      verifyPhonePath: "verify-phone-number",
      protectCheckPath: "protect-check"
    })).catch(err => {
      /**
      * @experimental
      */
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(err) && err.errors?.[0]?.code === "enterprise_connection_id_is_required_with_multiple_connections") return navigate("./enterprise-connections");
      return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_22__.handleError)(err, fieldsToSubmit, card.setError);
    }).finally(() => card.setIdle());
  };
  if (status.isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_LoadingCard_js__WEBPACK_IMPORTED_MODULE_25__.LoadingCard, {});
  const canToggleEmailPhone = (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.emailOrPhone)(attributes, isProgressiveSignUp);
  const visibleFields = Object.entries(fields).filter(_ref2 => {
    let [key, opts] = _ref2;
    if ((key === "emailAddress" || key === "phoneNumber") && canToggleEmailPhone) return !!opts;
    return showOptionalFields || opts?.required;
  });
  const shouldShowForm = (0, _signUpFormHelpers_js__WEBPACK_IMPORTED_MODULE_16__.signUpFormHelpers_exports.showFormFields)(userSettings) && visibleFields.length > 0;
  const showOauthProviders = (!(hasTicket || hasExistingSignUpWithTicket) || missingRequirementsWithTicket) && userSettings.authenticatableSocialStrategies.length > 0;
  const showWeb3Providers = !(hasTicket || hasExistingSignUpWithTicket) && userSettings.web3FirstFactors.length > 0;
  const showAlternativePhoneCodeProviders = !(hasTicket || hasExistingSignUpWithTicket) && userSettings.alternativePhoneCodeChannels.length > 0;
  const onAlternativePhoneCodeUseAnotherMethod = () => {
    setAlternativePhoneCodeProvider(null);
  };
  const onAlternativePhoneCodeProviderClick = phoneCodeChannel => {
    setAlternativePhoneCodeProvider((0,_clerk_shared_alternativePhoneCode__WEBPACK_IMPORTED_MODULE_5__.getAlternativePhoneCodeProviderData)(phoneCodeChannel) || null);
  };
  const blockedDetails = (0,_utils_actionBlocked_js__WEBPACK_IMPORTED_MODULE_26__.actionBlockedDetailsFrom)(card.rawError);
  if (blockedDetails) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_common_ActionBlockedCard_js__WEBPACK_IMPORTED_MODULE_27__.ActionBlockedCard, {
    details: blockedDetails
  });
  if (mode !== _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_2__.SIGN_UP_MODES.PUBLIC && !(hasTicket || hasExistingSignUpWithTicket)) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_SignUpRestrictedAccess_js__WEBPACK_IMPORTED_MODULE_28__.SignUpRestrictedAccess, {});
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_29__.Flow.Part, {
    part: "start",
    children: !alternativePhoneCodeProvider ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.Content, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_31__.Header.Root, {
          showLogo: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_31__.Header.Title, {
            localizationKey: isCombinedFlow ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.titleCombined") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_31__.Header.Subtitle, {
            localizationKey: isCombinedFlow ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.subtitleCombined") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.subtitle")
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.Alert, {
          children: card.error
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_32__.Flex, {
          direction: "col",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_33__.descriptors.main,
          gap: 6,
          ...(0,_clerk_shared_inert__WEBPACK_IMPORTED_MODULE_6__.inertProps)(captchaIsInteractive),
          sx: captchaIsInteractive ? {
            display: "none"
          } : void 0,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsxs)(_elements_ReversibleContainer_js__WEBPACK_IMPORTED_MODULE_34__.SocialButtonsReversibleContainerWithDivider, {
            children: [(showOauthProviders || showWeb3Providers || showAlternativePhoneCodeProviders) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_SignUpSocialButtons_js__WEBPACK_IMPORTED_MODULE_35__.SignUpSocialButtons, {
              enableOAuthProviders: showOauthProviders,
              enableWeb3Providers: showWeb3Providers,
              enableAlternativePhoneCodeProviders: showAlternativePhoneCodeProviders,
              onAlternativePhoneCodeProviderClick,
              continueSignUp: missingRequirementsWithTicket,
              legalAccepted: Boolean(formState.legalAccepted.checked) || void 0
            }), shouldShowForm && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_SignUpForm_js__WEBPACK_IMPORTED_MODULE_36__.SignUpForm, {
              handleSubmit,
              fields,
              formState,
              canToggleEmailPhone,
              handleEmailPhoneToggle: handleChangeActive
            })]
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_37__.CaptchaElement, {
          gapless: true,
          onInteractiveChange: setCaptchaIsInteractive
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.Footer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.Action, {
          elementId: "signUp",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.ActionText, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.actionText")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_30__.Card.ActionLink, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_19__.localizationKeys)("signUp.start.actionLink"),
            to: isCombinedFlow ? "../" : clerk.buildUrlWithAuth(signInUrl)
          })]
        })
      })]
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_24__.jsx)(_SignUpStartAlternativePhoneCodePhoneNumberCard_js__WEBPACK_IMPORTED_MODULE_38__.SignUpStartAlternativePhoneCodePhoneNumberCard, {
      handleSubmit,
      fields,
      formState,
      onUseAnotherMethod: onAlternativePhoneCodeUseAnotherMethod,
      phoneCodeProvider: alternativePhoneCodeProvider
    })
  });
}
const SignUpStart = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_39__.withRedirectToSignUpTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_39__.withRedirectToAfterSignUp)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_7__.withCardStateProvider)(SignUpStartInternal)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartAlternativePhoneCodePhoneNumberCard.js":
/*!****************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartAlternativePhoneCodePhoneNumberCard.js ***!
  \****************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpStartAlternativePhoneCodePhoneNumberCard": () => (/* binding */ SignUpStartAlternativePhoneCodePhoneNumberCard)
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
/* harmony import */ var _elements_LegalConsentCheckbox_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/LegalConsentCheckbox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LegalConsentCheckbox.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/SignUp/SignUpStartAlternativePhoneCodePhoneNumberCard.tsx
const SignUpStartAlternativePhoneCodePhoneNumberCard = props => {
  const {
    handleSubmit,
    fields,
    formState,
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
  const shouldShow = name => {
    return !!fields[name] && fields[name]?.required;
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Root, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_3__.Card.Content, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Root, {
        showLogo: true,
        showDivider: true,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
          center: true,
          children: providerToDisplayData[phoneCodeProvider.channel] && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_6__.ProviderIcon, {
            id: phoneCodeProvider.channel,
            iconUrl: providerToDisplayData[phoneCodeProvider.channel].iconUrl,
            name: strategyData?.name || channel || provider,
            alt: `${strategyData?.name || channel || provider} logo`,
            size: "$7",
            sx: theme => ({
              marginBottom: theme.sizes.$6
            })
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.start.alternativePhoneCodeProvider.title", {
            provider
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Subtitle, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.start.alternativePhoneCodeProvider.subtitle", {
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
                ...formState.phoneNumber.props,
                label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.start.alternativePhoneCodeProvider.label", {
                  provider: provider || ""
                }),
                isRequired: true,
                isOptional: false,
                actionLabel: void 0,
                onActionClicked: void 0
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
            center: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_CaptchaElement_js__WEBPACK_IMPORTED_MODULE_10__.CaptchaElement, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
              gap: 6,
              sx: {
                width: "100%"
              },
              children: [shouldShow("legalAccepted") && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
                elementId: "legalAccepted",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LegalConsentCheckbox_js__WEBPACK_IMPORTED_MODULE_11__.LegalCheckbox, {
                  ...formState.legalAccepted.props,
                  isRequired: fields.legalAccepted?.required
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.SubmitButton, {
                hasArrow: true,
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("formButtonPrimary")
              })]
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Col, {
            center: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_5__.Button, {
              variant: "link",
              colorScheme: "neutral",
              onClick: onUseAnotherMethod,
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("signUp.start.alternativePhoneCodeProvider.actionLink")
            })
          })]
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartSolanaWalletsCard.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartSolanaWalletsCard.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpStartSolanaWalletsCard": () => (/* binding */ SignUpStartSolanaWalletsCard)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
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
















//#region src/components/SignUp/SignUpStartSolanaWalletsCard.tsx
const Web3SolanaWalletButtons = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | web3-solana-wallet-buttons */ "web3-solana-wallet-buttons").then(__webpack_require__.bind(__webpack_require__, /*! ../../elements/Web3SolanaWalletButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Web3SolanaWalletButtons.js")).then(m => ({
  default: m.Web3SolanaWalletButtons
})));
const SignUpStartSolanaWalletsCardInner = () => {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const ctx = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_4__.useSignUpContext)();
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
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signUp.web3Solana.title")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_8__.Header.Subtitle, {
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("signUp.web3Solana.subtitle")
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
                  redirectUrl: ctx.afterSignUpUrl || "/",
                  signUpContinueUrl: "continue",
                  strategy: "web3_solana_signature",
                  unsafeMetadata: ctx.unsafeMetadata,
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
const SignUpStartSolanaWalletsCard = (0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__.withRedirectToSignUpTask)((0,_common_withRedirect_js__WEBPACK_IMPORTED_MODULE_14__.withRedirectToAfterSignUp)((0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(SignUpStartSolanaWalletsCardInner)));

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerificationCodeForm.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerificationCodeForm.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpVerificationCodeForm": () => (/* binding */ SignUpVerificationCodeForm)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/SignIn.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignIn.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/VerificationCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/VerificationCodeCard.js");
/* harmony import */ var _useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./useCompleteSignUpFlow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryParams.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/SignUp/SignUpVerificationCodeForm.tsx
const SignUpVerificationCodeForm = props => {
  const {
    isCombinedFlow: _isCombinedFlow
  } = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_2__.useSignUpContext)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const completeSignUpFlow = (0,_useCompleteSignUpFlow_js__WEBPACK_IMPORTED_MODULE_4__.useCompleteSignUpFlow)();
  const isCombinedFlow = !!(!!react__WEBPACK_IMPORTED_MODULE_0__.useContext(_contexts_components_SignIn_js__WEBPACK_IMPORTED_MODULE_5__.SignInContext) && _isCombinedFlow);
  const goBack = () => {
    const params = (0,_clerk_shared_internal_clerk_js_queryParams__WEBPACK_IMPORTED_MODULE_1__.forwardClerkQueryParams)();
    return navigate(isCombinedFlow ? "../../" : "../", {
      searchParams: params
    });
  };
  const action = (code, resolve, reject) => {
    props.attempt(code).then(async res => {
      await resolve();
      return completeSignUpFlow({
        signUp: res,
        verifyEmailPath: "../verify-email-address",
        verifyPhonePath: "../verify-phone-number",
        protectCheckPath: "../protect-check",
        continuePath: "../continue"
      });
    }).catch(err => {
      return reject(err);
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_VerificationCodeCard_js__WEBPACK_IMPORTED_MODULE_7__.VerificationCodeCard, {
    cardTitle: props.cardTitle,
    cardSubtitle: props.cardSubtitle,
    resendButton: props.resendButton,
    onCodeEntryFinishedAction: action,
    onResendCodeClicked: props.prepare,
    safeIdentifier: props.safeIdentifier,
    onIdentityPreviewEditClicked: goBack,
    identityPreviewEditButtonAriaLabel: props.identityPreviewEditButtonAriaLabel,
    alternativeMethodsLabel: props.alternativeMethodsLabel,
    onShowAlternativeMethodsClicked: props.onShowAlternativeMethodsClicked,
    showAlternativeMethods: props.showAlternativeMethods
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyEmail.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyEmail.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpVerifyEmail": () => (/* binding */ SignUpVerifyEmail)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _SignUpEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SignUpEmailCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailCodeCard.js");
/* harmony import */ var _SignUpEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SignUpEmailLinkCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEmailLinkCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/SignUp/SignUpVerifyEmail.tsx
const SignUpVerifyEmail = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const {
    userSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)();
  const {
    attributes
  } = userSettings;
  return attributes.email_address?.verifications?.includes("email_link") ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SignUpEmailLinkCard_js__WEBPACK_IMPORTED_MODULE_3__.SignUpEmailLinkCard, {}) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_SignUpEmailCodeCard_js__WEBPACK_IMPORTED_MODULE_4__.SignUpEmailCodeCard, {});
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyPhone.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyPhone.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpVerifyPhone": () => (/* binding */ SignUpVerifyPhone)
/* harmony export */ });
/* harmony import */ var _SignUpPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./SignUpPhoneCodeCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpPhoneCodeCard.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



//#region src/components/SignUp/SignUpVerifyPhone.tsx
const SignUpVerifyPhone = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_SignUpPhoneCodeCard_js__WEBPACK_IMPORTED_MODULE_1__.SignUpPhoneCodeCard, {});
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/index.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/index.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUp": () => (/* binding */ SignUp),
/* harmony export */   "SignUpContinue": () => (/* reexport safe */ _SignUpContinue_js__WEBPACK_IMPORTED_MODULE_14__.SignUpContinue),
/* harmony export */   "SignUpEnterpriseConnections": () => (/* reexport safe */ _SignUpEnterpriseConnections_js__WEBPACK_IMPORTED_MODULE_16__.SignUpEnterpriseConnections),
/* harmony export */   "SignUpModal": () => (/* binding */ SignUpModal),
/* harmony export */   "SignUpProtectCheck": () => (/* reexport safe */ _SignUpProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.SignUpProtectCheck),
/* harmony export */   "SignUpSSOCallback": () => (/* reexport safe */ _SignUpSSOCallback_js__WEBPACK_IMPORTED_MODULE_12__.SignUpSSOCallback),
/* harmony export */   "SignUpStart": () => (/* reexport safe */ _SignUpStart_js__WEBPACK_IMPORTED_MODULE_18__.SignUpStart),
/* harmony export */   "SignUpVerifyEmail": () => (/* reexport safe */ _SignUpVerifyEmail_js__WEBPACK_IMPORTED_MODULE_10__.SignUpVerifyEmail),
/* harmony export */   "SignUpVerifyPhone": () => (/* reexport safe */ _SignUpVerifyPhone_js__WEBPACK_IMPORTED_MODULE_11__.SignUpVerifyPhone)
/* harmony export */ });
/* harmony import */ var _lazyModules_components_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../lazyModules/components.js */ "./node_modules/@clerk/ui/dist/no-rhc/lazyModules/components.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../router/VirtualRouter.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../contexts/CoreSessionContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreSessionContext.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/EmailLinkCompleteFlowCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/EmailLinkCompleteFlowCard.js");
/* harmony import */ var _hooks_usePreloadTasks_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/usePreloadTasks.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePreloadTasks.js");
/* harmony import */ var _SignIn_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../SignIn/buildOAuthCallbackParams.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignIn/buildOAuthCallbackParams.js");
/* harmony import */ var _SignUpStartSolanaWalletsCard_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./SignUpStartSolanaWalletsCard.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStartSolanaWalletsCard.js");
/* harmony import */ var _SignUpContinue_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./SignUpContinue.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpContinue.js");
/* harmony import */ var _SignUpEnterpriseConnections_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./SignUpEnterpriseConnections.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpEnterpriseConnections.js");
/* harmony import */ var _SignUpProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./SignUpProtectCheck.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpProtectCheck.js");
/* harmony import */ var _SignUpSSOCallback_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./SignUpSSOCallback.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpSSOCallback.js");
/* harmony import */ var _SignUpStart_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./SignUpStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpStart.js");
/* harmony import */ var _SignUpVerifyEmail_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./SignUpVerifyEmail.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyEmail.js");
/* harmony import */ var _SignUpVerifyPhone_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./SignUpVerifyPhone.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/SignUpVerifyPhone.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






















//#region src/components/SignUp/index.tsx
function RedirectToSignUp() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    clerk.redirectToSignUp();
  }, [clerk]);
  return null;
}
function SignUpRoutes() {
  (0,_hooks_usePreloadTasks_js__WEBPACK_IMPORTED_MODULE_2__.usePreloadTasks)();
  const signUpContext = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.useSignUpContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_5__.Flow.Root, {
    flow: "signUp",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_6__.Switch, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "protect-check",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.SignUpProtectCheck, {
          oauthCallbackParams: (0,_SignIn_buildOAuthCallbackParams_js__WEBPACK_IMPORTED_MODULE_9__.buildSignUpOAuthCallbackParams)(signUpContext)
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "verify-email-address",
        canActivate: clerk => !!clerk.client.signUp.emailAddress,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpVerifyEmail_js__WEBPACK_IMPORTED_MODULE_10__.SignUpVerifyEmail, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "verify-phone-number",
        canActivate: clerk => !!clerk.client.signUp.phoneNumber,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpVerifyPhone_js__WEBPACK_IMPORTED_MODULE_11__.SignUpVerifyPhone, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "sso-callback",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpSSOCallback_js__WEBPACK_IMPORTED_MODULE_12__.SignUpSSOCallback, {
          signUpUrl: signUpContext.signUpUrl,
          signInUrl: signUpContext.signInUrl,
          signUpForceRedirectUrl: signUpContext.afterSignUpUrl,
          signInForceRedirectUrl: signUpContext.afterSignInUrl,
          secondFactorUrl: signUpContext.secondFactorUrl,
          continueSignUpUrl: "../continue",
          verifyEmailAddressUrl: "../verify-email-address",
          verifyPhoneNumberUrl: "../verify-phone-number",
          signUpProtectCheckUrl: "../protect-check",
          unsafeMetadata: signUpContext.unsafeMetadata
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "verify",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_EmailLinkCompleteFlowCard_js__WEBPACK_IMPORTED_MODULE_13__.SignUpEmailLinkFlowComplete, {
          redirectUrlComplete: signUpContext.afterSignUpUrl,
          ssoCallbackUrl: signUpContext.ssoCallbackUrl,
          oidcPrompt: signUpContext.oidcPrompt,
          verifyEmailPath: "../verify-email-address",
          verifyPhonePath: "../verify-phone-number"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "continue",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "protect-check",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpProtectCheck_js__WEBPACK_IMPORTED_MODULE_8__.SignUpProtectCheck, {
            continuePath: ".."
          })
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "verify-email-address",
          canActivate: clerk => !!clerk.client.signUp.emailAddress,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpVerifyEmail_js__WEBPACK_IMPORTED_MODULE_10__.SignUpVerifyEmail, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          path: "verify-phone-number",
          canActivate: clerk => !!clerk.client.signUp.phoneNumber,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpVerifyPhone_js__WEBPACK_IMPORTED_MODULE_11__.SignUpVerifyPhone, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
          index: true,
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpContinue_js__WEBPACK_IMPORTED_MODULE_14__.SignUpContinue, {})
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "tasks",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_lazyModules_components_js__WEBPACK_IMPORTED_MODULE_15__.SessionTasks, {
          redirectUrlComplete: signUpContext.afterSignUpUrl
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "enterprise-connections",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpEnterpriseConnections_js__WEBPACK_IMPORTED_MODULE_16__.SignUpEnterpriseConnections, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        path: "choose-wallet",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpStartSolanaWalletsCard_js__WEBPACK_IMPORTED_MODULE_17__.SignUpStartSolanaWalletsCard, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        index: true,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SignUpStart_js__WEBPACK_IMPORTED_MODULE_18__.SignUpStart, {})
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RedirectToSignUp, {})
      })]
    })
  });
}
SignUpRoutes.displayName = "SignUp";
const SignUp = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_19__.withCoreSessionSwitchGuard)(SignUpRoutes);
const InternalSignUp = (0,_contexts_CoreSessionContext_js__WEBPACK_IMPORTED_MODULE_19__.withCoreSessionSwitchGuard)(SignUpRoutes);
const SignUpModal = props => {
  const signUpProps = {
    signInUrl: `/${_router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_20__.VIRTUAL_ROUTER_BASE_PATH}/sign-in`,
    waitlistUrl: `/${_router_VirtualRouter_js__WEBPACK_IMPORTED_MODULE_20__.VIRTUAL_ROUTER_BASE_PATH}/waitlist`,
    ...props
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_7__.Route, {
    path: "sign-up",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.SignUpContext.Provider, {
      value: {
        componentName: "SignUp",
        ...signUpProps,
        routing: "virtual",
        mode: "modal"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(InternalSignUp, {
          ...signUpProps,
          routing: "virtual"
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/signUpFormHelpers.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/signUpFormHelpers.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "determineActiveFields": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.determineActiveFields),
/* harmony export */   "determineRequiredIdentifier": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.determineRequiredIdentifier),
/* harmony export */   "emailOrPhone": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.emailOrPhone),
/* harmony export */   "getInitialActiveIdentifier": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.getInitialActiveIdentifier),
/* harmony export */   "minimizeFieldsForExistingSignup": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.minimizeFieldsForExistingSignup),
/* harmony export */   "showFormFields": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__.showFormFields),
/* harmony export */   "signUpFormHelpers_exports": () => (/* binding */ signUpFormHelpers_exports)
/* harmony export */ });
/* harmony import */ var _virtual_rolldown_runtime_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../_virtual/_rolldown/runtime.js */ "./node_modules/@clerk/ui/dist/no-rhc/_virtual/_rolldown/runtime.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/signUpFormFields */ "./node_modules/@clerk/shared/dist/internal/clerk-js/signUpFormFields.mjs");



//#region src/components/SignUp/signUpFormHelpers.ts
var signUpFormHelpers_exports = /* @__PURE__ */(0,_virtual_rolldown_runtime_js__WEBPACK_IMPORTED_MODULE_1__.__exportAll)({});

(0,_virtual_rolldown_runtime_js__WEBPACK_IMPORTED_MODULE_1__.__reExport)(signUpFormHelpers_exports, _clerk_shared_internal_clerk_js_signUpFormFields__WEBPACK_IMPORTED_MODULE_0__);

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/useCompleteSignUpFlow.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useCompleteSignUpFlow": () => (/* binding */ useCompleteSignUpFlow)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/SignUp.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignUp.js");
/* harmony import */ var _util_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./util.js */ "./node_modules/@clerk/shared/dist/internal/clerk-js/completeSignUpFlow.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");






//#region src/components/SignUp/useCompleteSignUpFlow.ts
const useCompleteSignUpFlow = () => {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    afterSignUpUrl,
    ssoCallbackUrl,
    oidcPrompt,
    navigateOnSetActive
  } = (0,_contexts_components_SignUp_js__WEBPACK_IMPORTED_MODULE_3__.useSignUpContext)();
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(_ref => {
    let {
      signUp,
      handleComplete,
      ...paths
    } = _ref;
    return (0,_util_js__WEBPACK_IMPORTED_MODULE_4__.completeSignUpFlow)({
      ...paths,
      signUp,
      navigate,
      redirectUrl: ssoCallbackUrl,
      redirectUrlComplete: afterSignUpUrl || "/",
      oidcPrompt,
      handleComplete: handleComplete ?? (() => setActive({
        session: signUp.createdSessionId,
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
      }))
    });
  }, [navigate, setActive, afterSignUpUrl, ssoCallbackUrl, oidcPrompt, navigateOnSetActive]);
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/util.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/SignUp/util.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "completeSignUpFlow": () => (/* reexport safe */ _clerk_shared_internal_clerk_js_completeSignUpFlow__WEBPACK_IMPORTED_MODULE_1__.completeSignUpFlow),
/* harmony export */   "isSignUpPendingOAuthTransfer": () => (/* binding */ isSignUpPendingOAuthTransfer)
/* harmony export */ });
/* harmony import */ var _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/constants */ "./node_modules/@clerk/shared/dist/internal/clerk-js/constants.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_completeSignUpFlow__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/completeSignUpFlow */ "./node_modules/@clerk/shared/dist/internal/clerk-js/completeSignUpFlow.mjs");



//#region src/components/SignUp/util.ts
function isSignUpPendingOAuthTransfer(signUp) {
  if (signUp.status !== "missing_requirements") return false;
  if (signUp.protectCheck || signUp.missingFields.some(mf => mf === "protect_check")) return false;
  const externalAccount = signUp.verifications?.externalAccount;
  return externalAccount?.status === "transferable" && externalAccount.error?.code === _clerk_shared_internal_clerk_js_constants__WEBPACK_IMPORTED_MODULE_0__.ERROR_CODES.EXTERNAL_ACCOUNT_EXISTS;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/LegalConsentCheckbox.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/LegalConsentCheckbox.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LegalCheckbox": () => (/* binding */ LegalCheckbox)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _primitives_hooks_useFormField_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../primitives/hooks/useFormField.js */ "./node_modules/@clerk/ui/dist/no-rhc/primitives/hooks/useFormField.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _FieldControl_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./FieldControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FieldControl.js");
/* harmony import */ var _LinkRenderer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./LinkRenderer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LinkRenderer.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/elements/LegalConsentCheckbox.tsx
const LegalCheckboxLabel = props => {
  const {
    termsUrl,
    privacyPolicyUrl
  } = props;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_0__.useLocalizations)();
  const {
    placeholder,
    ...inputProps
  } = (0,_primitives_hooks_useFormField_js__WEBPACK_IMPORTED_MODULE_1__.sanitizeInputProps)((0,_primitives_hooks_useFormField_js__WEBPACK_IMPORTED_MODULE_1__.useFormField)());
  let localizationKey;
  if (termsUrl && privacyPolicyUrl) localizationKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("signUp.legalConsent.checkbox.label__termsOfServiceAndPrivacyPolicy", {
    termsOfServiceLink: termsUrl,
    privacyPolicyLink: privacyPolicyUrl
  });else if (termsUrl) localizationKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("signUp.legalConsent.checkbox.label__onlyTermsOfService", {
    termsOfServiceLink: termsUrl
  });else if (privacyPolicyUrl) localizationKey = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("signUp.legalConsent.checkbox.label__onlyPrivacyPolicy", {
    privacyPolicyLink: privacyPolicyUrl
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.FormLabel, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldCheckboxLabel,
    htmlFor: inputProps.id,
    isDisabled: inputProps.isDisabled,
    sx: t => ({
      paddingInlineStart: t.space.$1x5,
      textAlign: "start"
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Text, {
      variant: "body",
      as: "span",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_LinkRenderer_js__WEBPACK_IMPORTED_MODULE_6__.LinkRenderer, {
        text: t(localizationKey),
        isExternal: true,
        sx: t => ({
          textDecoration: "underline",
          textUnderlineOffset: t.space.$1
        })
      })
    })
  });
};
const LegalCheckbox = props => {
  const {
    displayConfig
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_7__.useEnvironment)();
  const {
    parsedOptions
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_8__.useAppearance)();
  const termsLink = parsedOptions.termsPageUrl || displayConfig.termsUrl;
  const privacyPolicy = parsedOptions.privacyPageUrl || displayConfig.privacyPolicyUrl;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_FieldControl_js__WEBPACK_IMPORTED_MODULE_9__.Field.Root, {
    ...props,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      justify: "center",
      align: "start",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_FieldControl_js__WEBPACK_IMPORTED_MODULE_9__.Field.CheckboxIndicator, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldCheckboxInput,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldInput.setId("legalAccepted")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(LegalCheckboxLabel, {
        termsUrl: termsLink,
        privacyPolicyUrl: privacyPolicy
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/LinkRenderer.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/LinkRenderer.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LinkRenderer": () => (/* binding */ LinkRenderer)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/LinkRenderer.tsx
const LINK_REGEX = /\[([^\]]+)\]\(([^)]+)\)/g;
const LinkRenderer = (0,react__WEBPACK_IMPORTED_MODULE_0__.memo)(_ref => {
  let {
    text,
    ...linkProps
  } = _ref;
  const memoizedLinkProps = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => linkProps, [linkProps]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const parts = [];
    let lastIndex = 0;
    text.replace(LINK_REGEX, (match, linkText, url, offset) => {
      if (offset > lastIndex) parts.push(text.slice(lastIndex, offset));
      parts.push( /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Link, {
        href: url,
        ...memoizedLinkProps,
        children: linkText
      }, offset));
      lastIndex = offset + match.length;
      return match;
    });
    if (lastIndex < text.length) parts.push(text.slice(lastIndex));
    return parts;
  }, [text, memoizedLinkProps]);
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/block.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/block.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgBlock)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/block.svg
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
var SvgBlock = function SvgBlock(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "m4.38 4.38 7.24 7.24M13.25 8a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/usernameUtils.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/usernameUtils.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "createUsernameError": () => (/* binding */ createUsernameError)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");


//#region src/utils/usernameUtils.ts
const INVALID_LENGTH = "form_username_invalid_length";
const NEEDS_NON_NUMBER_CHAR = "form_username_needs_non_number_char";
const createUsernameError = (errors, localizationConfig) => {
  const {
    t,
    usernameSettings
  } = localizationConfig;
  const clerkApiError = errors[0];
  if (!localizationConfig) return clerkApiError;
  if (clerkApiError?.code === INVALID_LENGTH) return t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)(`unstable__errors.${INVALID_LENGTH}`, {
    min_length: usernameSettings.min_length,
    max_length: usernameSettings.max_length
  }));
  if (clerkApiError?.code === NEEDS_NON_NUMBER_CHAR) return t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_0__.localizationKeys)(`unstable__errors.${NEEDS_NON_NUMBER_CHAR}`));
  return clerkApiError;
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=signup.chunk.js.map