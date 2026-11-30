"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["userprofile"],{

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/hex.mjs":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/hex.mjs ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "toHex": () => (/* binding */ toHex)
/* harmony export */ });
//#region src/internal/clerk-js/hex.ts
function toHex(stringToConvert) {
  return stringToConvert.split("").map(c => c.charCodeAt(0).toString(16).padStart(2, "0")).join("");
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3EthProviders.mjs":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3EthProviders.mjs ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getInjectedWeb3EthProviders": () => (/* binding */ getInjectedWeb3EthProviders)
/* harmony export */ });
//#region src/internal/clerk-js/injectedWeb3EthProviders.ts
var InjectedWeb3EthProviders = class InjectedWeb3EthProviders {
  #providers = [];
  #providerIdMap = {
    metamask: "MetaMask",
    okx_wallet: "OKX Wallet"
  };
  static #instance = null;
  constructor() {
    if (typeof window === "undefined") return;
    window.addEventListener("eip6963:announceProvider", this.#onAnnouncement);
    window.dispatchEvent(new Event("eip6963:requestProvider"));
  }
  static getInstance() {
    if (!InjectedWeb3EthProviders.#instance) InjectedWeb3EthProviders.#instance = new InjectedWeb3EthProviders();
    return InjectedWeb3EthProviders.#instance;
  }
  get = provider => {
    const ethProvider = this.#providers.find(p => p.info.name === this.#providerIdMap[provider])?.provider;
    if (ethProvider !== void 0) return ethProvider;
    return window.ethereum;
  };
  #onAnnouncement = event => {
    if (this.#providers.some(p => p.info.uuid === event.detail.info.uuid)) return;
    this.#providers.push(event.detail);
  };
};
const getInjectedWeb3EthProviders = () => InjectedWeb3EthProviders.getInstance();

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3SolanaProviders.mjs":
/*!*******************************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3SolanaProviders.mjs ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getInjectedWeb3SolanaProviders": () => (/* binding */ getInjectedWeb3SolanaProviders)
/* harmony export */ });
//#region src/internal/clerk-js/injectedWeb3SolanaProviders.ts
var InjectedWeb3SolanaProviders = class InjectedWeb3SolanaProviders {
  #wallets = void 0;
  #initialized = false;
  static #instance = null;
  constructor() {}
  async #initialize() {
    if (this.#initialized) return;
    this.#initialized = true;
    const wallets = await __webpack_require__.e(/*! import() */ "node_modules_clerk_shared_dist__chunks_esm-vhKiNaSe_mjs").then(__webpack_require__.bind(__webpack_require__, /*! ../../_chunks/esm-vhKiNaSe.mjs */ "./node_modules/@clerk/shared/dist/_chunks/esm-vhKiNaSe.mjs")).then(mod => mod.getWallets());
    this.#wallets = wallets.get();
    wallets.on("register", () => {
      this.#wallets = wallets.get();
    });
    wallets.on("unregister", () => {
      this.#wallets = wallets.get();
    });
  }
  #isSolanaWallet(wallet) {
    return wallet.chains?.some(chain => chain.startsWith("solana:")) ?? false;
  }
  #hasSignMessage(wallet) {
    return "solana:signMessage" in wallet.features;
  }
  static getInstance() {
    if (!InjectedWeb3SolanaProviders.#instance) InjectedWeb3SolanaProviders.#instance = new InjectedWeb3SolanaProviders();
    return InjectedWeb3SolanaProviders.#instance;
  }
  get = async walletName => {
    await this.#initialize();
    const wallet = (this.#wallets || []).find(w => w.name === walletName && this.#isSolanaWallet(w) && this.#hasSignMessage(w));
    if (wallet && this.#isSolanaWallet(wallet)) return wallet;
    if (typeof window === "undefined") return;
    const fallbackProvider = window.solana;
    if (fallbackProvider && typeof fallbackProvider.connect === "function" && typeof fallbackProvider.signMessage === "function") return fallbackProvider;
  };
};
const getInjectedWeb3SolanaProviders = () => InjectedWeb3SolanaProviders.getInstance();

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/web3.mjs":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/web3.mjs ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "createWeb3": () => (/* binding */ createWeb3)
/* harmony export */ });
/* harmony import */ var _chunks_clerkRuntimeError_DlesLWqO_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../_chunks/clerkRuntimeError-DlesLWqO.mjs */ "./node_modules/@clerk/shared/dist/_chunks/clerkRuntimeError-DlesLWqO.mjs");
/* harmony import */ var _chunks_error_CXBRMH7P_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../_chunks/error-CXBRMH7P.mjs */ "./node_modules/@clerk/shared/dist/_chunks/error-CXBRMH7P.mjs");
/* harmony import */ var _hex_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./hex.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/hex.mjs");
/* harmony import */ var _injectedWeb3EthProviders_mjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./injectedWeb3EthProviders.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3EthProviders.mjs");
/* harmony import */ var _injectedWeb3SolanaProviders_mjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./injectedWeb3SolanaProviders.mjs */ "./node_modules/@clerk/shared/dist/internal/clerk-js/injectedWeb3SolanaProviders.mjs");






//#region src/internal/clerk-js/web3.ts
const StandardConnect = `standard:connect`;
const SolanaSignMessage = `solana:signMessage`;
function createWeb3(moduleManager) {
  const errorThrower = (0,_chunks_error_CXBRMH7P_mjs__WEBPACK_IMPORTED_MODULE_1__.y)({
    packageName: "@clerk/shared"
  });
  async function getWeb3Identifier(params) {
    const {
      provider,
      walletName
    } = params;
    const walletProvider = await getWeb3Wallet(provider, walletName);
    if (!walletProvider) return "";
    if (provider === "solana") {
      const identifiers = await walletProvider.features[StandardConnect].connect();
      return identifiers && identifiers.accounts[0].address || "";
    }
    const identifiers = await walletProvider.request({
      method: "eth_requestAccounts"
    });
    return identifiers && identifiers[0] || "";
  }
  const generateWeb3Signature = async params => {
    const {
      identifier,
      nonce,
      provider,
      walletName = ""
    } = params;
    const wallet = await getWeb3Wallet(provider, walletName);
    if (!wallet) return "";
    if (provider === "solana") try {
      const solanaWallet = wallet;
      const walletAccount = solanaWallet.accounts.find(a => a.address === identifier);
      if (!walletAccount) {
        console.warn(`Wallet account with address ${identifier} not found`);
        return "";
      }
      const signedMessages = await solanaWallet.features[SolanaSignMessage]?.signMessage({
        account: walletAccount,
        message: new TextEncoder().encode(nonce)
      });
      return signedMessages?.[0]?.signature ? btoa(String.fromCharCode(...signedMessages[0].signature)) : "";
    } catch (err) {
      if (err instanceof Error && err.message.includes("User rejected the request.")) throw new _chunks_clerkRuntimeError_DlesLWqO_mjs__WEBPACK_IMPORTED_MODULE_0__.t("Web3 signature request was rejected by the user.", {
        code: "web3_signature_request_rejected"
      });
      throw new _chunks_clerkRuntimeError_DlesLWqO_mjs__WEBPACK_IMPORTED_MODULE_0__.t("An error occurred while generating the Solana signature.", {
        code: "web3_solana_signature_generation_failed",
        cause: err instanceof Error ? err : void 0
      });
    }
    return await wallet.request({
      method: "personal_sign",
      params: [`0x${(0,_hex_mjs__WEBPACK_IMPORTED_MODULE_2__.toHex)(nonce)}`, identifier]
    });
  };
  async function getMetamaskIdentifier() {
    return await getWeb3Identifier({
      provider: "metamask"
    });
  }
  async function getCoinbaseWalletIdentifier() {
    return await getWeb3Identifier({
      provider: "coinbase_wallet"
    });
  }
  async function getOKXWalletIdentifier() {
    return await getWeb3Identifier({
      provider: "okx_wallet"
    });
  }
  async function getBaseIdentifier() {
    return await getWeb3Identifier({
      provider: "base"
    });
  }
  async function getSolanaIdentifier(walletName) {
    return await getWeb3Identifier({
      provider: "solana",
      walletName
    });
  }
  async function generateSignatureWithMetamask(params) {
    return await generateWeb3Signature({
      ...params,
      provider: "metamask"
    });
  }
  async function generateSignatureWithCoinbaseWallet(params) {
    return await generateWeb3Signature({
      ...params,
      provider: "coinbase_wallet"
    });
  }
  async function generateSignatureWithOKXWallet(params) {
    return await generateWeb3Signature({
      ...params,
      provider: "okx_wallet"
    });
  }
  async function generateSignatureWithBase(params) {
    return await generateWeb3Signature({
      ...params,
      provider: "base"
    });
  }
  async function generateSignatureWithSolana(params) {
    return await generateWeb3Signature({
      ...params,
      provider: "solana"
    });
  }
  async function getWeb3Wallet(provider, walletName) {
    if (provider === "coinbase_wallet") {
      const coinbaseModule = await moduleManager.import("@coinbase/wallet-sdk");
      if (!coinbaseModule) return null;
      return coinbaseModule.createCoinbaseWalletSDK({
        appName: typeof window !== "undefined" && window.Clerk?.__internal_environment?.displayConfig?.applicationName || typeof document !== "undefined" && document.title || "Web3 Application",
        preference: {
          options: "all"
        }
      }).getProvider();
    }
    if (provider === "base") try {
      const baseModule = await moduleManager.import("@base-org/account");
      if (!baseModule) return null;
      return baseModule.createBaseAccountSDK({
        appName: typeof window !== "undefined" && window.Clerk?.__internal_environment?.displayConfig?.applicationName || typeof document !== "undefined" && document.title || "Web3 Application"
      }).getProvider();
    } catch {
      return null;
    }
    if (provider === "solana") {
      if (!walletName || walletName.length === 0) {
        errorThrower.throw("Wallet name must be provided to get Solana wallet provider");
        return;
      }
      return await (0,_injectedWeb3SolanaProviders_mjs__WEBPACK_IMPORTED_MODULE_4__.getInjectedWeb3SolanaProviders)().get(walletName);
    }
    return (0,_injectedWeb3EthProviders_mjs__WEBPACK_IMPORTED_MODULE_3__.getInjectedWeb3EthProviders)().get(provider);
  }
  return {
    getWeb3Identifier,
    generateWeb3Signature,
    getMetamaskIdentifier,
    getCoinbaseWalletIdentifier,
    getOKXWalletIdentifier,
    getBaseIdentifier,
    getSolanaIdentifier,
    generateSignatureWithMetamask,
    generateSignatureWithCoinbaseWallet,
    generateSignatureWithOKXWallet,
    generateSignatureWithBase,
    generateSignatureWithSolana
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ALLOWED_PROTOCOLS": () => (/* binding */ ALLOWED_PROTOCOLS),
/* harmony export */   "CLERK_BEFORE_UNLOAD_EVENT": () => (/* binding */ CLERK_BEFORE_UNLOAD_EVENT),
/* harmony export */   "windowNavigate": () => (/* binding */ windowNavigate)
/* harmony export */ });
//#region src/internal/clerk-js/windowNavigate.ts
const CLERK_BEFORE_UNLOAD_EVENT = "clerk:beforeunload";
/**
* Additional protocols can be provided using the `allowedRedirectProtocols` Clerk option.
*/
const ALLOWED_PROTOCOLS = ["http:", "https:", "wails:", "chrome-extension:"];
const SCHEME_RELATIVE_PREFIX = /^[/\\][/\\]/;
/**
* Normalizes a string the same way the WHATWG URL parser does before it parses: strip leading C0
* control and space characters, then remove ASCII tab/LF/CR from anywhere. Without this, inputs
* like `/\t/evil.com` or `\x00//evil.com` slip past the scheme-relative check yet still resolve
* scheme-relative (inheriting the base's allowlisted scheme) and redirect cross-origin.
*/
function stripUrlParserIgnoredChars(to) {
  let start = 0;
  while (start < to.length && to.charCodeAt(start) <= 32) start++;
  let result = "";
  for (let i = start; i < to.length; i++) {
    const code = to.charCodeAt(i);
    if (code !== 9 && code !== 10 && code !== 13) result += to[i];
  }
  return result;
}
/**
* Helper utility to navigate via window.location.href. Also dispatches a clerk:beforeunload custom event.
*
* Navigations whose protocol is not in the allowlist (e.g. `javascript:`, `data:`) are aborted.
* Scheme-relative inputs (`//host`, `\\host`) are also rejected: they adopt the base URL's scheme,
* which is always in the allowlist, so they would otherwise pass the protocol check while
* redirecting cross-origin.
*
* Callers that have already validated against an extended allowlist should pass it via
* `options.allowedProtocols` so legitimate custom protocols (Wails, Tauri, etc.) are honored.
*
* @deprecated Use `clerk.__internal_windowNavigate` instead. It honors the customer-supplied
* `allowedRedirectProtocols` option by default, so internal call sites can't accidentally
* bypass it by forgetting to pass `options.allowedProtocols`. The bare export will be removed
* in the next major version.
*/
function windowNavigate(to, options) {
  if (typeof to === "string" && SCHEME_RELATIVE_PREFIX.test(stripUrlParserIgnoredChars(to))) {
    console.warn(`Clerk: scheme-relative navigation to "${to}" is not allowed. Provide a same-origin path or an absolute URL.`);
    return;
  }
  const toURL = new URL(to, window.location.href);
  if (!(options?.allowedProtocols ?? ALLOWED_PROTOCOLS).includes(toURL.protocol)) {
    console.warn(`Clerk: "${toURL.protocol}" is not a valid navigation protocol. Aborting navigation. If you think this is a mistake, please open an issue.`);
    return;
  }
  window.dispatchEvent(new CustomEvent(CLERK_BEFORE_UNLOAD_EVENT));
  window.location.href = toURL.href;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountPage.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountPage.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AccountPage": () => (/* binding */ AccountPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _AccountSections_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./AccountSections.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountSections.js");
/* harmony import */ var _UserProfileSection_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./UserProfileSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileSection.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/UserProfile/AccountPage.tsx
const AccountPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.PagePanel, {
      pageId: "account",
      titleKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.start.headerTitle__account"),
      alertContent: card.error,
      outerSx: t => ({
        gap: t.space.$8,
        color: t.colors.$colorForeground,
        isolation: "isolate"
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserProfileSection_js__WEBPACK_IMPORTED_MODULE_4__.UserProfileSection, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountUsername, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountEmails, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountPhone, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountConnectedAccounts, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountEnterpriseAccounts, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_AccountSections_js__WEBPACK_IMPORTED_MODULE_5__.AccountWeb3, {})]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountSections.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountSections.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AccountConnectedAccounts": () => (/* binding */ AccountConnectedAccounts),
/* harmony export */   "AccountEmails": () => (/* binding */ AccountEmails),
/* harmony export */   "AccountEnterpriseAccounts": () => (/* binding */ AccountEnterpriseAccounts),
/* harmony export */   "AccountPhone": () => (/* binding */ AccountPhone),
/* harmony export */   "AccountUsername": () => (/* binding */ AccountUsername),
/* harmony export */   "AccountWeb3": () => (/* binding */ AccountWeb3)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/utils.js");
/* harmony import */ var _ConnectedAccountsSection_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./ConnectedAccountsSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsSection.js");
/* harmony import */ var _EmailsSection_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./EmailsSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EmailsSection.js");
/* harmony import */ var _EnterpriseAccountsSection_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./EnterpriseAccountsSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EnterpriseAccountsSection.js");
/* harmony import */ var _PhoneSection_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./PhoneSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneSection.js");
/* harmony import */ var _UsernameSection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./UsernameSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameSection.js");
/* harmony import */ var _Web3Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./Web3Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Section.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserProfile/AccountSections.tsx
function AccountUsername() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    immutableAttributes
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.isAttributeAvailable)(attributes.username)) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_UsernameSection_js__WEBPACK_IMPORTED_MODULE_5__.UsernameSection, {
    isImmutable: immutableAttributes.has("username")
  });
}
function AccountEmails() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    shouldAllowIdentificationCreation,
    immutableAttributes
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.isAttributeAvailable)(attributes.email_address)) return null;
  const isImmutable = immutableAttributes.has("email_address");
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_EmailsSection_js__WEBPACK_IMPORTED_MODULE_6__.EmailsSection, {
    shouldAllowCreation: shouldAllowIdentificationCreation && !isImmutable,
    shouldAllowDeletion: !isImmutable
  });
}
function AccountPhone() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    shouldAllowIdentificationCreation,
    immutableAttributes
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!(0,_utils_js__WEBPACK_IMPORTED_MODULE_3__.isAttributeAvailable)(attributes.phone_number)) return null;
  const isImmutable = immutableAttributes.has("phone_number");
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_PhoneSection_js__WEBPACK_IMPORTED_MODULE_7__.PhoneSection, {
    shouldAllowCreation: shouldAllowIdentificationCreation && !isImmutable,
    shouldAllowDeletion: !isImmutable
  });
}
function AccountConnectedAccounts() {
  const {
    social
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    shouldAllowIdentificationCreation
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!social || Object.values(social).filter(p => p.enabled).length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ConnectedAccountsSection_js__WEBPACK_IMPORTED_MODULE_8__.ConnectedAccountsSection, {
    shouldAllowCreation: shouldAllowIdentificationCreation
  });
}
function AccountEnterpriseAccounts() {
  const {
    enterpriseSSO
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user || !enterpriseSSO.enabled) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_EnterpriseAccountsSection_js__WEBPACK_IMPORTED_MODULE_9__.EnterpriseAccountsSection, {});
}
function AccountWeb3() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    shouldAllowIdentificationCreation
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_2__.useUserProfileContext)();
  if (!attributes.web3_wallet?.enabled) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_Web3Section_js__WEBPACK_IMPORTED_MODULE_10__.Web3Section, {
    shouldAllowCreation: shouldAllowIdentificationCreation
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ActiveDevicesSection.js":
/*!*******************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ActiveDevicesSection.js ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ActiveDevicesSection": () => (/* binding */ ActiveDevicesSection)
/* harmony export */ });
/* harmony import */ var _hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/useFetch.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useFetch.js");
/* harmony import */ var _hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useLoadingStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_device_laptop_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../icons/device-laptop.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/device-laptop.js");
/* harmony import */ var _icons_device_mobile_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../icons/device-mobile.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/device-mobile.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/utils.js");
/* harmony import */ var _elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/FullHeightLoader.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FullHeightLoader.js");
/* harmony import */ var _utils_getRelativeToNowDateKey_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../utils/getRelativeToNowDateKey.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/getRelativeToNowDateKey.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/UserProfile/ActiveDevicesSection.tsx
const ActiveDevicesSection = () => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useSession)();
  const {
    data: sessions,
    isLoading
  } = (0,_hooks_useFetch_js__WEBPACK_IMPORTED_MODULE_1__.useFetch)(user?.getSessions, {
    userId: user?.id
  }, void 0, "user-sessions");
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.start.activeDevicesSection.title"),
    centered: false,
    id: "activeDevices",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.ItemList, {
      id: "activeDevices",
      disableAnimation: true,
      children: isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_5__.FullHeightLoader, {}) : sessions?.sort((0,_utils_js__WEBPACK_IMPORTED_MODULE_6__.currentSessionFirst)(session.id)).map(sa => {
        if (!isSignedInStatus(sa.status)) return null;
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DeviceItem, {
          session: sa
        }, sa.id);
      })
    })
  });
};
const isSignedInStatus = status => {
  return ["active", "pending"].includes(status);
};
const DeviceItem = _ref => {
  let {
    session
  } = _ref;
  const isCurrent = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useSession)().session?.id === session.id;
  const status = (0,_hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_7__.useLoadingStatus)();
  const revokeSession = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useReverification)(session.revoke.bind(session));
  const revoke = async () => {
    if (isCurrent || !session) return;
    status.setLoading();
    return revokeSession().catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [], status.setError)).finally(() => status.setIdle());
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Item, {
    id: "activeDevices",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDeviceListItem,
    elementId: isCurrent ? _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDeviceListItem.setId("current") : void 0,
    sx: {
      alignItems: "flex-start",
      opacity: status.isLoading ? .5 : 1
    },
    isDisabled: status.isLoading,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(DeviceInfo, {
        session
      }), !isCurrent && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(ActiveDeviceMenu, {
        revoke
      })]
    })
  });
};
const DeviceInfo = props => {
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useSession)();
  const isCurrent = session?.id === props.session.id;
  const isCurrentlyImpersonating = !!session?.actor;
  const isImpersonationSession = !!props.session.actor;
  const {
    city,
    country,
    browserName,
    browserVersion,
    deviceType,
    ipAddress,
    isMobile
  } = props.session.latestActivity;
  const title = deviceType ? deviceType : isMobile ? "Mobile device" : "Desktop device";
  const browser = `${browserName || ""} ${browserVersion || ""}`.trim() || "Web browser";
  const location = [city || "", country || ""].filter(Boolean).join(", ").trim() || null;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_10__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDevice,
    elementId: isCurrent ? _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDevice.setId("current") : void 0,
    sx: t => ({
      width: "100%",
      overflow: "hidden",
      gap: t.space.$4,
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_12__.mqu.sm]: {
        gap: t.space.$2
      }
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
      sx: theme => ({
        [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_12__.mqu.sm]: {
          padding: `0`
        },
        borderRadius: theme.radii.$md
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Icon, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDeviceIcon,
        elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.activeDeviceIcon.setId(isMobile ? "mobile" : "desktop"),
        icon: isMobile ? _icons_device_mobile_js__WEBPACK_IMPORTED_MODULE_13__["default"] : _icons_device_laptop_js__WEBPACK_IMPORTED_MODULE_14__["default"],
        sx: theme => ({
          "--cl-chassis-bottom": "#444444",
          "--cl-chassis-back": "#343434",
          "--cl-chassis-screen": "#575757",
          "--cl-screen": "#000000",
          width: theme.space.$8,
          height: theme.space.$8
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Col, {
      align: "start",
      gap: 1,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Flex, {
        center: true,
        gap: 2,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
          children: title
        }), isCurrent && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Badge, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("badge__thisDevice"),
          colorScheme: isCurrentlyImpersonating ? "danger" : "primary"
        }), isCurrentlyImpersonating && !isImpersonationSession && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Badge, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("badge__userDevice")
        }), !isCurrent && isImpersonationSession && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Badge, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("badge__otherImpersonatorDevice"),
          colorScheme: "danger"
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
        colorScheme: "secondary",
        children: browser
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
        colorScheme: "secondary",
        children: [ipAddress, " (", location, ")"]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
        colorScheme: "secondary",
        children: t((0,_utils_getRelativeToNowDateKey_js__WEBPACK_IMPORTED_MODULE_15__.getRelativeToNowDateKey)(props.session.lastActiveAt))
      })]
    })]
  });
};
const ActiveDeviceMenu = _ref2 => {
  let {
    revoke
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_16__.ThreeDotsMenu, {
    actions: [{
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.start.activeDevicesSection.destructiveAction"),
      isDestructive: true,
      onClick: revoke
    }].filter(a => a !== null)
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AddAuthenticatorApp.js":
/*!******************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AddAuthenticatorApp.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddAuthenticatorApp": () => (/* binding */ AddAuthenticatorApp)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _common_QRCode_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../common/QRCode.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/QRCode.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/ClipboardInput.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js");
/* harmony import */ var _elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FullHeightLoader.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FullHeightLoader.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/UserProfile/AddAuthenticatorApp.tsx
const AddAuthenticatorApp = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(props => {
  const {
    title,
    onSuccess,
    onReset,
    pendingTotpRef
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const createTOTP = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useReverification)(() => user?.createTOTP());
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__.useActionContext)();
  const [totp, setTOTP] = react__WEBPACK_IMPORTED_MODULE_1__.useState(pendingTotpRef.current);
  const [displayFormat, setDisplayFormat] = react__WEBPACK_IMPORTED_MODULE_1__.useState("qr");
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    if (!user) return;
    if (pendingTotpRef.current) return;
    createTOTP().then(totp => {
      pendingTotpRef.current = totp;
      setTOTP(totp);
    }).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkRuntimeError)(err) && err.code === "reverification_cancelled") return close();
      return (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], card.setError);
    });
  }, []);
  if (card.error) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__.FormContainer, {
    headerTitle: title
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__.FormContainer, {
    headerTitle: title,
    headerSubtitle: displayFormat == "qr" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.infoText__ableToScan") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.infoText__unableToScan"),
    children: [!totp && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_9__.FullHeightLoader, {}), totp && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Col, {
        gap: 4,
        children: [displayFormat == "qr" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_QRCode_js__WEBPACK_IMPORTED_MODULE_11__.QRCode, {
          justify: "center",
          url: totp.uri || ""
        }), displayFormat == "uri" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
            colorScheme: "secondary",
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.inputLabel__unableToScan1")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_12__.ClipboardInput, {
            value: totp.secret
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
            colorScheme: "secondary",
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.inputLabel__unableToScan2")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_ClipboardInput_js__WEBPACK_IMPORTED_MODULE_12__.ClipboardInput, {
            value: totp.uri
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
        justify: "between",
        align: "center",
        sx: {
          width: "100%"
        },
        children: [displayFormat == "qr" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
          variant: "link",
          textVariant: "buttonLarge",
          onClick: () => setDisplayFormat("uri"),
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.buttonUnableToScan__nonPrimary")
        }), displayFormat == "uri" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
          variant: "link",
          textVariant: "buttonLarge",
          onClick: () => setDisplayFormat("qr"),
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.mfaTOTPPage.authenticatorApp.buttonAbleToScan__nonPrimary")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__.FormButtonContainer, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
            onClick: onSuccess,
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.formButtonPrimary__continue"),
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__.descriptors.formButtonPrimary
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
            variant: "ghost",
            onClick: onReset,
            localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.formButtonReset"),
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_14__.descriptors.formButtonReset
          })]
        })]
      })]
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsMenu.js":
/*!********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsMenu.js ***!
  \********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddConnectedAccount": () => (/* binding */ AddConnectedAccount)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_sleep_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/sleep.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/sleep.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _oauthTransport_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./oauthTransport.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/oauthTransport.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryStateParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryStateParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/UserProfile/ConnectedAccountsMenu.tsx
const ConnectMenuButton = props => {
  const {
    strategy
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const {
    strategyToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_4__.useEnabledThirdPartyProviders)();
  const {
    additionalOAuthScopes,
    componentName,
    mode
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_5__.useUserProfileContext)();
  const isModal = mode === "modal";
  const createExternalAccount = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(redirectUrl => {
    const socialProvider = strategy.replace("oauth_", "");
    const decoratedRedirectUrl = isModal ? (0,_clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_0__.appendModalState)({
      url: redirectUrl,
      componentName,
      socialProvider
    }) : redirectUrl;
    const additionalScopes = additionalOAuthScopes ? additionalOAuthScopes[socialProvider] : [];
    return user?.createExternalAccount({
      strategy,
      redirectUrl: decoratedRedirectUrl,
      additionalScopes
    });
  });
  const connect = async () => {
    if (!user) return;
    card.setLoading(strategy);
    const transport = clerk.__internal_oauthTransport;
    try {
      if (transport) {
        const {
          callbackUrl
        } = await (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_6__.openOAuthTransportWithClerkErrors)(transport, (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_6__.getExternalVerificationRedirectURL)(await createExternalAccount(String(await transport.getRedirectUrl()))));
        await (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_6__.reloadUserAfterOAuthCallback)(user, callbackUrl);
        (0,_utils_sleep_js__WEBPACK_IMPORTED_MODULE_7__.sleep)(2e3).then(() => card.setIdle(strategy));
        return;
      }
      const url = (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_6__.getExternalVerificationRedirectURL)(await createExternalAccount(window.location.href));
      (0,_utils_sleep_js__WEBPACK_IMPORTED_MODULE_7__.sleep)(2e3).then(() => card.setIdle(strategy));
      navigate(url.href);
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(err, [], card.setError);
      card.setIdle(strategy);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenuItem, {
    id: strategyToDisplayData[strategy].id,
    onClick: connect,
    isDisabled: card.isLoading,
    variant: "ghost",
    isLoading: card.loadingMetadata === strategy,
    focusRing: false,
    closeAfterClick: false,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.connectedAccountPage.socialButtonsBlockButton", {
      provider: strategyToDisplayData[strategy].name
    }),
    sx: t => ({
      justifyContent: "start",
      gap: t.space.$2
    }),
    leftIcon: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_12__.ProviderIcon, {
      id: strategyToDisplayData[strategy].id,
      iconUrl: strategyToDisplayData[strategy].iconUrl,
      name: strategyToDisplayData[strategy].name,
      isLoading: card.loadingMetadata === strategy,
      isDisabled: card.isLoading,
      alt: `Connect ${strategyToDisplayData[strategy].name} account`,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.providerIcon,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.providerIcon.setId(strategyToDisplayData[strategy].id)
    })
  }, strategy);
};
const AddConnectedAccount = _ref => {
  let {
    onClick
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    strategies
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_4__.useEnabledThirdPartyProviders)();
  const enabledStrategies = strategies.filter(s => s.startsWith("oauth"));
  const connectedStrategies = user?.verifiedExternalAccounts.map(a => `oauth_${a.provider}`);
  const unconnectedStrategies = enabledStrategies.filter(provider => {
    return !connectedStrategies.includes(provider);
  });
  if (unconnectedStrategies.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenu, {
    triggerLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.start.connectedAccountsSection.primaryButton"),
    id: "connectedAccounts",
    onClick,
    children: unconnectedStrategies.map(strategy => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(ConnectMenuButton, {
      strategy
    }, strategy))
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsSection.js":
/*!***********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsSection.js ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ConnectedAccountsSection": () => (/* binding */ ConnectedAccountsSection)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _oauthTransport_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./oauthTransport.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/oauthTransport.js");
/* harmony import */ var _ConnectedAccountsMenu_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./ConnectedAccountsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ConnectedAccountsMenu.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryStateParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryStateParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






















//#region src/components/UserProfile/ConnectedAccountsSection.tsx
const RemoveConnectedAccountScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_5__.RemoveConnectedAccountForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const errorCodesForReconnect = ["external_account_missing_refresh_token", "oauth_fetch_user_error", "oauth_token_exchange_error", "external_account_email_address_verification_required"];
const ConnectedAccountsSection = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.withCardStateProvider)(_ref => {
  let {
    shouldAllowCreation = true
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const hasExternalAccounts = Boolean(user?.externalAccounts?.length);
  const [actionValue, setActionValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!user || !shouldAllowCreation && !hasExternalAccounts) return null;
  const accounts = [...user.verifiedExternalAccounts, ...user.unverifiedExternalAccounts.filter(a => a.verification?.error)];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.connectedAccountsSection.title"),
    centered: false,
    id: "connectedAccounts",
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Root, {
      value: actionValue,
      onChange: setActionValue,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.ItemList, {
        id: "connectedAccounts",
        children: accounts.map(account => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ConnectedAccount, {
          account
        }, account.id))
      }), shouldAllowCreation && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_ConnectedAccountsMenu_js__WEBPACK_IMPORTED_MODULE_11__.AddConnectedAccount, {
        onClick: () => setActionValue(null)
      })]
    })]
  });
});
const ConnectedAccount = _ref2 => {
  let {
    account
  } = _ref2;
  const {
    additionalOAuthScopes,
    componentName,
    mode
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_12__.useUserProfileContext)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_13__.useRouter)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_6__.useCardState)();
  const accountId = account.id;
  const isModal = mode === "modal";
  const label = account.username || account.emailAddress;
  const fallbackErrorMessage = account.verification?.error?.longMessage;
  const additionalScopes = findAdditionalScopes(account, additionalOAuthScopes);
  const reauthorizationRequired = additionalScopes.length > 0 && account.approvedScopes != "";
  const shouldDisplayReconnect = errorCodesForReconnect.includes(account.verification?.error?.code || "") || reauthorizationRequired;
  const verificationStrategy = account.verification?.strategy;
  const strategy = verificationStrategy === "google_one_tap" ? "oauth_google" : verificationStrategy || `oauth_${account.provider}`;
  const createExternalAccount = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useReverification)(redirectUrl => user?.createExternalAccount({
    strategy,
    redirectUrl,
    additionalScopes
  }));
  const {
    providerToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_14__.useEnabledThirdPartyProviders)();
  if (!user) return null;
  const connectedAccountErrorMessage = shouldDisplayReconnect ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)(`userProfile.start.connectedAccountsSection.subtitle__disconnected`) : fallbackErrorMessage;
  const reconnect = async () => {
    const transport = clerk.__internal_oauthTransport;
    try {
      const redirectUrl = transport ? String(await transport.getRedirectUrl()) : window.location.href;
      const decoratedRedirectUrl = isModal ? (0,_clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_1__.appendModalState)({
        url: redirectUrl,
        componentName
      }) : redirectUrl;
      let response;
      if (reauthorizationRequired) response = await account.reauthorize({
        additionalScopes,
        redirectUrl: decoratedRedirectUrl
      });else response = await createExternalAccount(decoratedRedirectUrl);
      const url = (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_15__.getExternalVerificationRedirectURL)(response);
      if (transport) {
        const {
          callbackUrl
        } = await (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_15__.openOAuthTransportWithClerkErrors)(transport, url);
        await (0,_oauthTransport_js__WEBPACK_IMPORTED_MODULE_15__.reloadUserAfterOAuthCallback)(user, callbackUrl);
        return;
      }
      await navigate(url.href);
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__.handleError)(err, [], card.setError);
    }
  };
  const providerData = providerToDisplayData[account.provider];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.Item, {
      id: "connectedAccounts",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Flex, {
        align: "center",
        sx: t => ({
          overflow: "hidden",
          gap: t.space.$2
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_18__.ProviderIcon, {
          id: account.provider,
          iconUrl: providerData?.iconUrl,
          name: providerData?.name || account.provider,
          alt: providerData?.name || account.provider,
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_19__.descriptors.providerIcon,
          elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_19__.descriptors.socialButtonsProviderIcon.setId(account.provider),
          sx: {
            flexShrink: 0
          }
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Box, {
          sx: {
            whiteSpace: "nowrap",
            overflow: "hidden"
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Flex, {
            gap: 1,
            center: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
              sx: t => ({
                color: t.colors.$colorForeground
              }),
              children: `${providerData?.name || account.provider}`
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
              truncate: true,
              as: "span",
              colorScheme: "secondary",
              children: label ? `• ${label}` : ""
            })]
          })
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(ConnectedAccountMenu, {
        account
      })]
    }), shouldDisplayReconnect && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Box, {
      sx: t => ({
        padding: `${t.sizes.$none} ${t.sizes.$none} ${t.sizes.$1x5} ${t.sizes.$8x5}`
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
        colorScheme: "secondary",
        sx: t => ({
          paddingInlineEnd: t.sizes.$1x5,
          display: "inline-block"
        }),
        localizationKey: connectedAccountErrorMessage
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Button, {
        sx: {
          display: "inline-block"
        },
        onClick: reconnect,
        variant: "link",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.connectedAccountsSection.actionLabel__connectionFailed")
      })]
    }), account.verification?.error?.code && !shouldDisplayReconnect && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_17__.Text, {
      colorScheme: "danger",
      sx: t => ({
        padding: `${t.sizes.$none} ${t.sizes.$1x5} ${t.sizes.$1x5} ${t.sizes.$8x5}`
      }),
      children: fallbackErrorMessage
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Open, {
      value: `remove-${accountId}`,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Card, {
        variant: "destructive",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RemoveConnectedAccountScreen, {
          accountId: account.id
        })
      })
    })]
  }, account.id);
};
const ConnectedAccountMenu = _ref3 => {
  let {
    account
  } = _ref3;
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__.useActionContext)();
  const accountId = account.id;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_20__.ThreeDotsMenu, {
    actions: [{
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.connectedAccountsSection.destructiveActionTitle"),
      isDestructive: true,
      onClick: () => open(`remove-${accountId}`)
    }].filter(a => a !== null)
  });
};
function findAdditionalScopes(account, scopes) {
  if (!scopes) return [];
  const additionalScopes = scopes[account.provider] || [];
  const currentScopes = account.approvedScopes.split(" ");
  if (additionalScopes.filter(scope => !currentScopes.includes(scope)).length === 0) return [];
  return additionalScopes;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteSection.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteSection.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DeleteSection": () => (/* binding */ DeleteSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _DeleteUserForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DeleteUserForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteUserForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/components/UserProfile/DeleteSection.tsx
const DeleteUserScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_DeleteUserForm_js__WEBPACK_IMPORTED_MODULE_2__.DeleteUserForm, {
    onSuccess: close,
    onReset: close
  });
};
const DeleteSection = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.start.dangerSection.title"),
    id: "danger",
    sx: {
      alignItems: "center",
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_5__.mqu.md]: {
        alignItems: "flex-start"
      }
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Closed, {
        value: "delete",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Item, {
          id: "danger",
          sx: t => ({
            paddingInlineStart: t.space.$1
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Trigger, {
            value: "delete",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_3__.ProfileSection.Button, {
              id: "danger",
              variant: "ghost",
              colorScheme: "danger",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.start.dangerSection.deleteAccountButton")
            })
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Open, {
        value: "delete",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Card, {
          variant: "destructive",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(DeleteUserScreen, {})
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteUserForm.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteUserForm.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DeleteUserForm": () => (/* binding */ DeleteUserForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SignOut.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SignOut.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/useMultipleSessions.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useMultipleSessions.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/UserProfile/DeleteUserForm.tsx
const DeleteUserForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  const {
    onReset
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    afterSignOutUrl,
    afterMultiSessionSingleSignOutUrl
  } = (0,_contexts_components_SignOut_js__WEBPACK_IMPORTED_MODULE_2__.useSignOutContext)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    otherSessions
  } = (0,_hooks_useMultipleSessions_js__WEBPACK_IMPORTED_MODULE_4__.useMultipleSessions)({
    user
  });
  const {
    setActive
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const deleteUserWithReverification = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useReverification)(() => user?.delete());
  const confirmationField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_5__.useFormControl)("deleteConfirmation", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.deletePage.actionDescription"),
    isRequired: true,
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldInputPlaceholder__confirmDeletionUserAccount")
  });
  const canSubmit = confirmationField.value === (t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("formFieldInputPlaceholder__confirmDeletionUserAccount")) || "Delete account");
  const deleteUser = async () => {
    if (!canSubmit) return;
    try {
      await deleteUserWithReverification();
      return await setActive({
        session: null,
        redirectUrl: otherSessions.length === 0 ? afterSignOutUrl : afterMultiSessionSingleSignOutUrl
      });
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(e, [], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.deletePage.title"),
    sx: t => ({
      gap: t.space.$0x5
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
      onSubmit: deleteUser,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Col, {
        gap: 1,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
          colorScheme: "secondary",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.deletePage.messageLine1")
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_11__.Text, {
          colorScheme: "danger",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.deletePage.messageLine2")
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
        elementId: confirmationField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...confirmationField.props,
          ignorePasswordManager: true
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__.FormButtons, {
        submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.deletePage.confirm"),
        colorScheme: "danger",
        isDisabled: !canSubmit,
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EmailsSection.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EmailsSection.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EmailsSection": () => (/* binding */ EmailsSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/utils.js");
/* harmony import */ var _EmailForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./EmailForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EmailForm.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/UserProfile/EmailsSection.tsx
const RemoveEmailScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveEmailForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const EmailScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_EmailForm_js__WEBPACK_IMPORTED_MODULE_5__.EmailForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const EmailsSection = _ref => {
  let {
    shouldAllowCreation = true,
    shouldAllowDeletion = true
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.title"),
    centered: false,
    id: "emailAddresses",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Root, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.ItemList, {
        id: "emailAddresses",
        children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.sortIdentificationBasedOnVerification)(user?.emailAddresses, user?.primaryEmailAddressId).map(email => {
          const emailId = email.id;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Item, {
              id: "emailAddresses",
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
                sx: t => ({
                  overflow: "hidden",
                  gap: t.space.$1,
                  alignItems: "center"
                }),
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
                  sx: t => ({
                    color: t.colors.$colorForeground
                  }),
                  truncate: true,
                  children: email.emailAddress
                }), user?.primaryEmailAddressId === emailId && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Badge, {
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("badge__primary")
                }), email.verification.status !== "verified" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Badge, {
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("badge__unverified")
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EmailMenu, {
                email,
                shouldAllowDeletion
              })]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
              value: `remove-${emailId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
                variant: "destructive",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RemoveEmailScreen, {
                  emailId
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
              value: `verify-${emailId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EmailScreen, {
                  emailId
                })
              })
            })]
          }, email.emailAddress);
        }), shouldAllowCreation && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Trigger, {
            value: "add",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.ArrowButton, {
              id: "emailAddresses",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.primaryButton")
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
            value: "add",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(EmailScreen, {})
            })
          })]
        })]
      })
    })
  });
};
const EmailMenu = _ref2 => {
  let {
    email,
    shouldAllowDeletion = true
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  const emailId = email.id;
  const isPrimary = user?.primaryEmailAddressId === emailId;
  const isVerified = email.verification.status === "verified";
  const setPrimary = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => {
    return user?.update({
      primaryEmailAddressId: emailId
    });
  });
  const actions = [isPrimary && !isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.detailsAction__primary"),
    onClick: () => open(`verify-${emailId}`)
  } : null, !isPrimary && isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.detailsAction__nonPrimary"),
    onClick: () => {
      setPrimary().catch(e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_12__.handleError)(e, [], card.setError));
    }
  } : null, !isPrimary && !isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.detailsAction__unverified"),
    onClick: () => open(`verify-${emailId}`)
  } : null, shouldAllowDeletion ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.emailAddressesSection.destructiveAction"),
    isDestructive: true,
    onClick: () => open(`remove-${emailId}`)
  } : null].filter(a => a !== null);
  if (actions.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_13__.ThreeDotsMenu, {
    actions
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EnterpriseAccountsSection.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EnterpriseAccountsSection.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnterpriseAccountsSection": () => (/* binding */ EnterpriseAccountsSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_windowNavigate_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/windowNavigate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_sleep_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/sleep.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/sleep.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/queryStateParams */ "./node_modules/@clerk/shared/dist/internal/clerk-js/queryStateParams.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");

















//#region src/components/UserProfile/EnterpriseAccountsSection.tsx
const EnterpriseConnectMenuButton = props => {
  const {
    connection
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const {
    componentName,
    mode
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_4__.useUserProfileContext)();
  const isModal = mode === "modal";
  const loadingKey = `enterprise_${connection.id}`;
  const createExternalAccount = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useReverification)(() => {
    const redirectUrl = isModal ? (0,_clerk_shared_internal_clerk_js_queryStateParams__WEBPACK_IMPORTED_MODULE_1__.appendModalState)({
      url: window.location.href,
      componentName
    }) : window.location.href;
    return user?.createExternalAccount({
      enterpriseConnectionId: connection.id,
      redirectUrl
    });
  });
  const connect = () => {
    if (!user) return;
    card.setLoading(loadingKey);
    return createExternalAccount().then(res => {
      if (res?.verification?.externalVerificationRedirectURL) {
        (0,_utils_sleep_js__WEBPACK_IMPORTED_MODULE_5__.sleep)(2e3).then(() => card.setIdle(loadingKey));
        (0,_utils_windowNavigate_js__WEBPACK_IMPORTED_MODULE_6__.clerkWindowNavigate)(clerk, res.verification.externalVerificationRedirectURL);
      }
    }).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(err, [], card.setError);
      card.setIdle(loadingKey);
    });
  };
  const providerIconId = (0,_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_8__.getEnterpriseProviderIconId)(connection.provider);
  const providerIconUrl = connection.logoPublicUrl?.trim() || "";
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenuItem, {
    id: connection.id,
    onClick: connect,
    isDisabled: card.isLoading,
    variant: "ghost",
    isLoading: card.loadingMetadata === loadingKey,
    focusRing: false,
    closeAfterClick: false,
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.connectedAccountPage.socialButtonsBlockButton", {
      provider: connection.name
    }),
    sx: t => ({
      justifyContent: "start",
      gap: t.space.$2
    }),
    leftIcon: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_8__.ProviderIcon, {
      id: providerIconId,
      iconUrl: providerIconUrl || void 0,
      name: connection.name,
      isLoading: card.loadingMetadata === loadingKey,
      isDisabled: card.isLoading,
      alt: `Connect ${connection.name} account`,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.providerIcon,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.providerIcon.setId(providerIconId)
    })
  }, connection.id);
};
const AddEnterpriseAccount = _ref => {
  let {
    onClick,
    enterpriseConnections
  } = _ref;
  if (enterpriseConnections.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenu, {
    triggerLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.start.enterpriseAccountsSection.primaryButton"),
    id: "enterpriseAccounts",
    onClick,
    children: enterpriseConnections.map(connection => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(EnterpriseConnectMenuButton, {
      connection
    }, connection.id))
  });
};
const EnterpriseAccountsSection = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(() => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const [actionValue, setActionValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const activeEnterpriseAccounts = user?.enterpriseAccounts.filter(_ref2 => {
    let {
      enterpriseConnection
    } = _ref2;
    return enterpriseConnection?.active;
  });
  const {
    data: userEnterpriseConnections = []
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__internal_useUserEnterpriseConnections)({
    withOrganizationAccountLinking: true
  });
  const linkableEnterpriseConnections = userEnterpriseConnections.filter(c => c.allowOrganizationAccountLinking && !user?.enterpriseAccounts?.some(a => a.enterpriseConnectionId === c.id));
  if (!activeEnterpriseAccounts?.length && !linkableEnterpriseConnections.length) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.start.enterpriseAccountsSection.title"),
    id: "enterpriseAccounts",
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_13__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_14__.Action.Root, {
      value: actionValue,
      onChange: setActionValue,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ItemList, {
        id: "enterpriseAccounts",
        children: activeEnterpriseAccounts?.map(account => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(EnterpriseAccount, {
          account
        }, account.id))
      }), linkableEnterpriseConnections.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(AddEnterpriseAccount, {
        enterpriseConnections: linkableEnterpriseConnections,
        onClick: () => setActionValue(null)
      })]
    })]
  });
});
const EnterpriseAccount = _ref3 => {
  let {
    account
  } = _ref3;
  const label = account.emailAddress;
  const connectionName = account?.enterpriseConnection?.name;
  const error = account.verification?.error?.longMessage;
  const accountId = account.id ?? "";
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.Item, {
      id: "enterpriseAccounts",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Flex, {
        align: "center",
        sx: t => ({
          overflow: "hidden",
          gap: t.space.$2
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(EnterpriseAccountProviderIcon, {
          account
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Box, {
          sx: {
            whiteSpace: "nowrap",
            overflow: "hidden"
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Flex, {
            gap: 1,
            center: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Text, {
              truncate: true,
              colorScheme: "body",
              children: connectionName
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Text, {
              truncate: true,
              as: "span",
              colorScheme: "secondary",
              children: label ? `• ${label}` : ""
            }), error && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Badge, {
              colorScheme: "danger",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("badge__requiresAction")
            })]
          })
        })]
      })
    })
  }, accountId);
};
const EnterpriseAccountProviderIcon = _ref4 => {
  let {
    account
  } = _ref4;
  const {
    provider,
    enterpriseConnection
  } = account;
  const providerWithoutPrefix = (0,_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_8__.getEnterpriseProviderIconId)(provider);
  const connectionName = enterpriseConnection?.name ?? providerWithoutPrefix;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_9__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_8__.ProviderIcon, {
    id: providerWithoutPrefix,
    iconUrl: enterpriseConnection?.logoPublicUrl,
    name: connectionName,
    alt: `${connectionName}'s icon`,
    elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.providerIcon],
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_12__.descriptors.enterpriseButtonsProviderIcon.setId(account.provider),
    sx: {
      flexShrink: 0
    }
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeCreateForm.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeCreateForm.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaBackupCodeCreateForm": () => (/* binding */ MfaBackupCodeCreateForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FullHeightLoader.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FullHeightLoader.js");
/* harmony import */ var _MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./MfaBackupCodeList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeList.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/UserProfile/MfaBackupCodeCreateForm.tsx
const MfaBackupCodeCreateForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    autoFocus: optionAutoFocus
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_4__.useAppearance)().parsedOptions;
  const createBackupCode = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.useReverification)(() => user?.createBackupCode());
  const [backupCode, setBackupCode] = react__WEBPACK_IMPORTED_MODULE_1__.useState(void 0);
  react__WEBPACK_IMPORTED_MODULE_1__.useEffect(() => {
    if (backupCode || !user) return;
    createBackupCode().then(backupCode => setBackupCode(backupCode)).catch(err => {
      if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isReverificationCancelledError)(err)) return onReset();
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_5__.handleError)(err, [], card.setError);
    });
  }, []);
  if (card.error) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.backupCodePage.title")
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.backupCodePage.title"),
    children: !backupCode ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FullHeightLoader_js__WEBPACK_IMPORTED_MODULE_9__.FullHeightLoader, {}) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.backupCodePage.successMessage")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_11__.MfaBackupCodeList, {
        subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.backupCodePage.subtitle__codelist"),
        backupCodes: backupCode.codes
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_12__.FormButtonContainer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
          autoFocus: optionAutoFocus,
          onClick: onSuccess,
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.formButtonPrimary__finish"),
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.formButtonPrimary
        })
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeScreen.js":
/*!******************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeScreen.js ***!
  \******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaBackupCodeScreen": () => (/* binding */ MfaBackupCodeScreen)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _MfaBackupCodeCreateForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./MfaBackupCodeCreateForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeCreateForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/UserProfile/MfaBackupCodeScreen.tsx
const MfaBackupCodeScreen = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_1__.useWizard)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_1__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(AddBackupCode, {
      onContinue: wizard.nextStep
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_MfaBackupCodeCreateForm_js__WEBPACK_IMPORTED_MODULE_3__.MfaBackupCodeCreateForm, {
      onSuccess,
      onReset
    })]
  });
});
const AddBackupCode = props => {
  const {
    onContinue
  } = props;
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_5__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.backupCodePage.title"),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.backupCodePage.infoText1")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.backupCodePage.infoText2")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_8__.FormButtonContainer, {
      sx: {
        marginTop: 0
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Button, {
        textVariant: "buttonSmall",
        onClick: onContinue,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.formButtonPrimary__finish"),
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formButtonPrimary
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Button, {
        variant: "ghost",
        onClick: close,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.formButtonReset"),
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.formButtonReset
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaForm.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaForm.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaForm": () => (/* binding */ MfaForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _utils_mfa_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/mfa.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/mfa.js");
/* harmony import */ var _MfaBackupCodeScreen_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./MfaBackupCodeScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeScreen.js");
/* harmony import */ var _MfaPhoneCodeScreen_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./MfaPhoneCodeScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaPhoneCodeScreen.js");
/* harmony import */ var _MfaTOTPScreen_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./MfaTOTPScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaTOTPScreen.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserProfile/MfaForm.tsx
const MfaForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset,
    selectedStrategy = void 0
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    userSettings: {
      attributes
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  if (!user) return null;
  const title = (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.mfaPage.title");
  const secondFactorsAvailableToAdd = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => (0,_utils_mfa_js__WEBPACK_IMPORTED_MODULE_5__.getSecondFactorsAvailableToAdd)(attributes, user), []);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (secondFactorsAvailableToAdd.length === 0) card.setError("There are no second factors available to add");
  }, []);
  if (card.error) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_7__.FormContainer, {
    headerTitle: title
  });
  if (secondFactorsAvailableToAdd.length === 0 && !selectedStrategy) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(MfaPageIfSingleOrCurrent, {
    onSuccess,
    onReset,
    method: selectedStrategy || secondFactorsAvailableToAdd[0]
  });
});
const MfaPageIfSingleOrCurrent = props => {
  const {
    method,
    onSuccess,
    onReset
  } = props;
  switch (method) {
    case "phone_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MfaPhoneCodeScreen_js__WEBPACK_IMPORTED_MODULE_8__.MfaPhoneCodeScreen, {
        onSuccess,
        onReset
      });
    case "totp":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MfaTOTPScreen_js__WEBPACK_IMPORTED_MODULE_9__.MfaTOTPScreen, {
        onSuccess,
        onReset
      });
    case "backup_code":
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_MfaBackupCodeScreen_js__WEBPACK_IMPORTED_MODULE_10__.MfaBackupCodeScreen, {
        onSuccess,
        onReset
      });
    default:
      return null;
  }
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaPhoneCodeScreen.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaPhoneCodeScreen.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaPhoneCodeScreen": () => (/* binding */ MfaPhoneCodeScreen)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_plus_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../icons/plus.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/plus.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_IconButton_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../elements/IconButton.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/IconButton.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/phoneUtils.js */ "./node_modules/@clerk/shared/dist/phone/index.mjs");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _VerifyWithCode_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./VerifyWithCode.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyWithCode.js");
/* harmony import */ var _elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/SuccessPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SuccessPage.js");
/* harmony import */ var _MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./MfaBackupCodeList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeList.js");
/* harmony import */ var _PhoneForm_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./PhoneForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/UserProfile/MfaPhoneCodeScreen.tsx
const MfaPhoneCodeScreen = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onReset,
    onSuccess
  } = props;
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef();
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__.useWizard)({
    defaultStep: 2
  });
  const isInstanceWithBackupCodes = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_4__.useEnvironment)().userSettings.attributes.backup_code?.enabled;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_PhoneForm_js__WEBPACK_IMPORTED_MODULE_6__.AddPhone, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.phoneNumberPage.title"),
      resourceRef: ref,
      onSuccess: wizard.nextStep,
      onUseExistingNumberClick: () => wizard.goToStep(2),
      onReset
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(MFAVerifyPhone, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.title"),
      resourceRef: ref,
      onSuccess: () => isInstanceWithBackupCodes ? wizard.goToStep(3) : onSuccess(),
      onReset: () => wizard.goToStep(2)
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AddMfa, {
      onSuccess: isInstanceWithBackupCodes ? wizard.nextStep : onSuccess,
      onReset,
      onAddPhoneClick: () => wizard.goToStep(0),
      onUnverifiedPhoneClick: phone => {
        ref.current = phone;
        wizard.goToStep(1);
      },
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.title"),
      resourceRef: ref
    }), isInstanceWithBackupCodes && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_8__.SuccessPage, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.successTitle"),
      text: ref.current?.backupCodes && ref.current?.backupCodes.length > 0 ? [(0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.successMessage1"), (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.successMessage2")] : [(0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.successMessage1")],
      onFinish: onReset,
      contents: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_9__.MfaBackupCodeList, {
        backupCodes: ref.current?.backupCodes
      })
    })]
  });
});
const EnableMFAButtonForPhone = props => {
  const {
    phone,
    onSuccess,
    onUnverifiedPhoneClick,
    resourceRef
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const setReservedForSecondFactor = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => phone.setReservedForSecondFactor({
    reserved: true
  }));
  const {
    country
  } = (0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_10__.getCountryFromPhoneString)(phone.phoneNumber);
  const formattedPhone = (0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_10__.stringToFormattedPhoneString)(phone.phoneNumber);
  const enableMfa = async () => {
    if (phone.verification.status !== "verified") return onUnverifiedPhoneClick(phone);
    card.setLoading(phone.id);
    try {
      await setReservedForSecondFactor();
      resourceRef.current = phone;
      onSuccess();
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_11__.handleError)(err, [], card.setError);
    } finally {
      card.setIdle();
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Button, {
    variant: "outline",
    colorScheme: "neutral",
    sx: {
      justifyContent: "start"
    },
    onClick: enableMfa,
    isLoading: card.loadingMetadata === phone.id,
    isDisabled: card.isLoading,
    children: [country.iso.toUpperCase(), " ", formattedPhone]
  }, phone.id);
};
const MFAVerifyPhone = props => {
  const {
    title,
    onSuccess,
    resourceRef,
    onReset
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const phone = resourceRef.current;
  const setReservedForSecondFactor = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => phone?.setReservedForSecondFactor({
    reserved: true
  }));
  const enableMfa = async () => {
    card.setLoading(phone?.id);
    try {
      await setReservedForSecondFactor();
      resourceRef.current = phone;
      onSuccess();
    } catch (err) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_11__.handleError)(err, [], card.setError);
    } finally {
      card.setIdle();
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
    headerTitle: title,
    headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.phoneNumberPage.verifySubtitle", {
      identifier: resourceRef.current?.phoneNumber || ""
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_VerifyWithCode_js__WEBPACK_IMPORTED_MODULE_14__.VerifyWithCode, {
      nextStep: () => {
        enableMfa();
      },
      identification: resourceRef.current,
      identifier: resourceRef.current?.phoneNumber,
      prepareVerification: resourceRef.current?.prepareVerification,
      onReset
    })
  });
};
const AddMfa = props => {
  const {
    onSuccess,
    onReset,
    title,
    onAddPhoneClick,
    onUnverifiedPhoneClick,
    resourceRef
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  if (!user) return null;
  const availableMethods = user.phoneNumbers.filter(p => !p.reservedForSecondFactor);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_13__.FormContainer, {
    headerTitle: title,
    gap: 1,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Text, {
      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)(availableMethods.length ? "userProfile.mfaPhoneCodePage.subtitle__availablePhoneNumbers" : "userProfile.mfaPhoneCodePage.subtitle__unavailablePhoneNumbers"),
      colorScheme: "secondary"
    }), availableMethods.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Col, {
      gap: 2,
      children: availableMethods.map(phone => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(EnableMFAButtonForPhone, {
        onSuccess,
        phone,
        onUnverifiedPhoneClick,
        resourceRef
      }, phone.id))
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_15__.FormButtonContainer, {
      sx: {
        flexDirection: "row",
        justifyContent: "space-between"
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_IconButton_js__WEBPACK_IMPORTED_MODULE_16__.IconButton, {
        variant: "ghost",
        "aria-label": "Add phone number",
        icon: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Icon, {
          icon: _icons_plus_js__WEBPACK_IMPORTED_MODULE_17__["default"],
          sx: t => ({
            marginInlineEnd: t.space.$2
          })
        }),
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.mfaPhoneCodePage.primaryButton__addPhoneNumber"),
        onClick: onAddPhoneClick
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Button, {
        variant: "ghost",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.formButtonReset"),
        onClick: onReset
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaScreens.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaScreens.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaBackupCodeCreateScreen": () => (/* binding */ MfaBackupCodeCreateScreen),
/* harmony export */   "MfaScreen": () => (/* binding */ MfaScreen),
/* harmony export */   "RemoveMfaPhoneCodeScreen": () => (/* binding */ RemoveMfaPhoneCodeScreen),
/* harmony export */   "RemoveMfaTOTPScreen": () => (/* binding */ RemoveMfaTOTPScreen)
/* harmony export */ });
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var _MfaBackupCodeCreateForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./MfaBackupCodeCreateForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeCreateForm.js");
/* harmony import */ var _MfaForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./MfaForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaForm.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/components/UserProfile/MfaScreens.tsx
const RemoveMfaTOTPScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_2__.RemoveMfaTOTPForm, {
    onSuccess: close,
    onReset: close
  });
};
const RemoveMfaPhoneCodeScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_2__.RemoveMfaPhoneCodeForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const MfaBackupCodeCreateScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_MfaBackupCodeCreateForm_js__WEBPACK_IMPORTED_MODULE_3__.MfaBackupCodeCreateForm, {
    onSuccess: close,
    onReset: close
  });
};
const MfaScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_0__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_MfaForm_js__WEBPACK_IMPORTED_MODULE_4__.MfaForm, {
    onSuccess: close,
    onReset: close,
    selectedStrategy: props.selectedStrategy
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaSection.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaSection.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaSection": () => (/* binding */ MfaSection)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_auth_app_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../icons/auth-app.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/auth-app.js");
/* harmony import */ var _icons_three_dots_circle_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../icons/three-dots-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/three-dots-circle.js");
/* harmony import */ var _icons_mobile_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../icons/mobile.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/mobile.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_mfa_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/mfa.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/mfa.js");
/* harmony import */ var _elements_FormattedPhoneNumber_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/FormattedPhoneNumber.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormattedPhoneNumber.js");
/* harmony import */ var _MfaScreens_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./MfaScreens.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaScreens.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");



















//#region src/components/UserProfile/MfaSection.tsx
const MfaSection = () => {
  const {
    userSettings: {
      attributes,
      signUp
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const [actionValue, setActionValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!user) return null;
  const secondFactors = (0,_utils_mfa_js__WEBPACK_IMPORTED_MODULE_3__.getSecondFactors)(attributes);
  const secondFactorsAvailableToAdd = (0,_utils_mfa_js__WEBPACK_IMPORTED_MODULE_3__.getSecondFactorsAvailableToAdd)(attributes, user);
  const showTOTP = secondFactors.includes("totp") && user.totpEnabled;
  const showBackupCode = secondFactors.includes("backup_code") && user.backupCodeEnabled;
  const showPhoneCode = secondFactors.includes("phone_code");
  const mfaPhones = user.phoneNumbers.filter(ph => ph.verification.status === "verified").filter(ph => ph.reservedForSecondFactor).sort(_utils_mfa_js__WEBPACK_IMPORTED_MODULE_3__.defaultFirst);
  const hideTOTPDeleteAction = Boolean(signUp.mfa?.required && mfaPhones.length === 0);
  const hidePhoneCodeDeleteAction = Boolean(signUp.mfa?.required && !showTOTP && mfaPhones.length === 1);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.title"),
    centered: false,
    id: "mfa",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Root, {
      value: actionValue,
      onChange: setActionValue,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.ItemList, {
        id: "mfa",
        children: [showTOTP && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.Item, {
            id: "mfa",
            hoverable: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
              sx: t => ({
                gap: t.space.$2,
                alignItems: "center"
              }),
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
                icon: _icons_auth_app_js__WEBPACK_IMPORTED_MODULE_9__["default"],
                sx: theme => ({
                  color: theme.colors.$neutralAlpha700
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.totp.headerTitle")
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Badge, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("badge__default")
              })]
            }), !hideTOTPDeleteAction && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(MfaTOTPMenu, {})]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
            value: "remove-totp",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
              variant: "destructive",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MfaScreens_js__WEBPACK_IMPORTED_MODULE_10__.RemoveMfaTOTPScreen, {})
            })
          })]
        }), showPhoneCode && mfaPhones.map(phone => {
          const isDefault = !showTOTP && phone.defaultSecondFactor;
          const phoneId = phone.id;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.Item, {
              id: "mfa",
              hoverable: true,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
                sx: t => ({
                  gap: t.space.$2,
                  alignItems: "center"
                }),
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
                  icon: _icons_mobile_js__WEBPACK_IMPORTED_MODULE_11__["default"],
                  sx: theme => ({
                    color: theme.colors.$neutralAlpha700
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
                  children: ["SMS Code ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormattedPhoneNumber_js__WEBPACK_IMPORTED_MODULE_12__.FormattedPhoneNumberText, {
                    value: phone.phoneNumber
                  })]
                }), isDefault && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Badge, {
                  localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("badge__default")
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(MfaPhoneCodeMenu, {
                phone,
                showSetDefaultAction: !showTOTP && !phone.defaultSecondFactor,
                hidePhoneCodeDeleteAction
              })]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
              value: `remove-${phoneId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
                variant: "destructive",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MfaScreens_js__WEBPACK_IMPORTED_MODULE_10__.RemoveMfaPhoneCodeScreen, {
                  phoneId
                })
              })
            })]
          }, phoneId);
        }), showBackupCode && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.Item, {
            id: "mfa",
            hoverable: true,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
              sx: t => ({
                gap: t.space.$2,
                alignItems: "center"
              }),
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
                icon: _icons_three_dots_circle_js__WEBPACK_IMPORTED_MODULE_13__["default"],
                sx: theme => ({
                  color: theme.colors.$neutralAlpha700
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
                localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.backupCodes.headerTitle")
              })]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(MfaBackupCodeMenu, {})]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
            value: "regenerate",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MfaScreens_js__WEBPACK_IMPORTED_MODULE_10__.MfaBackupCodeCreateScreen, {})
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(MfaAddMenu, {
          secondFactorsAvailableToAdd,
          onClick: () => setActionValue(null)
        })]
      })
    })
  });
};
const MfaPhoneCodeMenu = _ref => {
  let {
    phone,
    showSetDefaultAction,
    hidePhoneCodeDeleteAction
  } = _ref;
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_14__.useActionContext)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_15__.useCardState)();
  const phoneId = phone.id;
  const makeDefaultSecondFactor = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => phone.makeDefaultSecondFactor());
  const actions = [showSetDefaultAction ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.phoneCode.actionLabel__setDefault"),
    onClick: () => makeDefaultSecondFactor().catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__.handleError)(err, [], card.setError))
  } : null, !hidePhoneCodeDeleteAction ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.phoneCode.destructiveActionLabel"),
    isDestructive: true,
    onClick: () => open(`remove-${phoneId}`)
  } : null].filter(a => a !== null);
  if (actions.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_17__.ThreeDotsMenu, {
    actions
  });
};
const MfaBackupCodeMenu = () => {
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_14__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_17__.ThreeDotsMenu, {
    actions: [{
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.backupCodes.actionLabel__regenerate"),
      onClick: () => open("regenerate")
    }].filter(a => a !== null)
  });
};
const MfaTOTPMenu = () => {
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_14__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_17__.ThreeDotsMenu, {
    actions: [{
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.totp.destructiveActionTitle"),
      isDestructive: true,
      onClick: () => open("remove-totp")
    }].filter(a => a !== null)
  });
};
const strategiesMap = {
  phone_code: {
    icon: _icons_mobile_js__WEBPACK_IMPORTED_MODULE_11__["default"],
    text: "SMS code",
    key: "phone_code"
  },
  totp: {
    icon: _icons_auth_app_js__WEBPACK_IMPORTED_MODULE_9__["default"],
    text: "Authenticator application",
    key: "totp"
  },
  backup_code: {
    icon: _icons_three_dots_circle_js__WEBPACK_IMPORTED_MODULE_13__["default"],
    text: "Backup code",
    key: "backup_code"
  }
};
const MfaAddMenu = props => {
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_14__.useActionContext)();
  const {
    secondFactorsAvailableToAdd,
    onClick
  } = props;
  const [selectedStrategy, setSelectedStrategy] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)();
  const strategies = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => secondFactorsAvailableToAdd.map(key => {
    return strategiesMap[key] || null;
  }).filter(element => element !== null), [secondFactorsAvailableToAdd]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
    children: [secondFactorsAvailableToAdd.length > 0 && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Closed, {
      value: "multi-factor",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.ActionMenu, {
        id: "mfa",
        triggerLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.start.mfaSection.primaryButton"),
        onClick,
        children: strategies.map(method => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_5__.ProfileSection.ActionMenuItem, {
          id: method.key,
          localizationKey: method.text,
          leftIcon: method.icon,
          onClick: () => {
            setSelectedStrategy(method.key);
            open("multi-factor");
          }
        }, method.key))
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
      value: "multi-factor",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
        children: selectedStrategy && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_MfaScreens_js__WEBPACK_IMPORTED_MODULE_10__.MfaScreen, {
          selectedStrategy
        })
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaTOTPScreen.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaTOTPScreen.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MfaTOTPScreen": () => (/* binding */ MfaTOTPScreen)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/SuccessPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/SuccessPage.js");
/* harmony import */ var _MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./MfaBackupCodeList.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaBackupCodeList.js");
/* harmony import */ var _AddAuthenticatorApp_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./AddAuthenticatorApp.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AddAuthenticatorApp.js");
/* harmony import */ var _VerifyTOTP_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./VerifyTOTP.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyTOTP.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/UserProfile/MfaTOTPScreen.tsx
const MfaTOTPScreen = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  const {
    onReset
  } = props;
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__.useWizard)();
  const pendingTotpRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef();
  const verifiedTotpRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_2__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_AddAuthenticatorApp_js__WEBPACK_IMPORTED_MODULE_4__.AddAuthenticatorApp, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.mfaTOTPPage.title"),
      onSuccess: wizard.nextStep,
      onReset,
      pendingTotpRef
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_VerifyTOTP_js__WEBPACK_IMPORTED_MODULE_6__.VerifyTOTP, {
      onSuccess: wizard.nextStep,
      onReset,
      onBack: wizard.prevStep,
      verifiedTotpRef
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_SuccessPage_js__WEBPACK_IMPORTED_MODULE_7__.SuccessPage, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.mfaTOTPPage.title"),
      text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.mfaTOTPPage.successMessage"),
      onFinish: onReset,
      contents: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_MfaBackupCodeList_js__WEBPACK_IMPORTED_MODULE_8__.MfaBackupCodeList, {
        subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.backupCodePage.successSubtitle"),
        backupCodes: verifiedTotpRef.current?.backupCodes
      })
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasskeySection.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasskeySection.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PasskeySection": () => (/* binding */ PasskeySection)
/* harmony export */ });
/* harmony import */ var _hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../hooks/useLoadingStatus.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useLoadingStatus.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var _utils_getRelativeToNowDateKey_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../utils/getRelativeToNowDateKey.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/getRelativeToNowDateKey.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





















//#region src/components/UserProfile/PasskeySection.tsx
const RemovePasskeyScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemovePasskeyForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const PasskeyScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(UpdatePasskeyForm, {
    onSuccess: close,
    onReset: close,
    passkey: props.passkey
  });
};
const UpdatePasskeyForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset,
    passkey
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const passkeyNameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("passkeyName", passkey.name || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("formFieldLabel__passkeyName"),
    isRequired: true
  });
  const canSubmit = passkeyNameField.value.length > 1 && passkey.name !== passkeyNameField.value;
  const addEmail = async e => {
    e.preventDefault();
    return passkey.update({
      name: passkeyNameField.value
    }).then(onSuccess).catch(e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(e, [passkeyNameField], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.passkeyScreen.title__rename"),
    headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.passkeyScreen.subtitle__rename"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
      onSubmit: addEmail,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
        elementId: passkeyNameField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...passkeyNameField.props,
          autoComplete: "off"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtons, {
        submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.formButtonPrimary__save"),
        isDisabled: !canSubmit,
        onReset
      })]
    })
  });
});
const PasskeySection = () => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const [actionValue, setActionValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!user) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_12__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.passkeysSection.title"),
    centered: false,
    id: "passkeys",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Root, {
      value: actionValue,
      onChange: setActionValue,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_12__.ProfileSection.ItemList, {
        id: "passkeys",
        children: [user.passkeys.map(passkey => {
          const passkeyId = passkey.id;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PasskeyItem, {
              ...passkey
            }, passkeyId), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Open, {
              value: `remove-${passkeyId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Card, {
                variant: "destructive",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RemovePasskeyScreen, {
                  passkey
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Open, {
              value: `rename-${passkeyId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_13__.Action.Card, {
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PasskeyScreen, {
                  passkey
                })
              })
            })]
          }, passkeyId);
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(AddPasskeyButton, {
          onClick: () => setActionValue(null)
        })]
      })
    })
  });
};
const PasskeyItem = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_12__.ProfileSection.Item, {
    id: "passkeys",
    hoverable: true,
    sx: {
      alignItems: "flex-start"
    },
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PasskeyInfo, {
      ...props
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(ActiveDeviceMenu, {
      passkey: props
    })]
  });
};
const PasskeyInfo = props => {
  const {
    name,
    createdAt,
    lastUsedAt
  } = props;
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_14__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Flex, {
    sx: t => ({
      width: "100%",
      overflow: "hidden",
      gap: t.space.$4,
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_16__.mqu.sm]: {
        gap: t.space.$2
      }
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Col, {
      align: "start",
      gap: 1,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Text, {
        children: name
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Text, {
        colorScheme: "secondary",
        children: ["Created: ", t((0,_utils_getRelativeToNowDateKey_js__WEBPACK_IMPORTED_MODULE_17__.getRelativeToNowDateKey)(createdAt))]
      }), lastUsedAt && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_15__.Text, {
        colorScheme: "secondary",
        children: ["Last used: ", t((0,_utils_getRelativeToNowDateKey_js__WEBPACK_IMPORTED_MODULE_17__.getRelativeToNowDateKey)(lastUsedAt))]
      })]
    })
  });
};
const ActiveDeviceMenu = _ref => {
  let {
    passkey
  } = _ref;
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  const passkeyId = passkey.id;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_18__.ThreeDotsMenu, {
    actions: [{
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.passkeysSection.menuAction__rename"),
      onClick: () => open(`rename-${passkeyId}`)
    }, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.passkeysSection.menuAction__destructive"),
      isDestructive: true,
      onClick: () => open(`remove-${passkeyId}`)
    }]
  });
};
const AddPasskeyButton = _ref2 => {
  let {
    onClick
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const {
    isSatellite
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const createPasskey = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => user?.createPasskey());
  const status = (0,_hooks_useLoadingStatus_js__WEBPACK_IMPORTED_MODULE_19__.useLoadingStatus)();
  const handleCreatePasskey = async () => {
    onClick?.();
    if (!user) return;
    card.setError(void 0);
    status.setLoading();
    try {
      await createPasskey();
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_8__.handleError)(e, [], card.setError);
    } finally {
      status.setIdle();
    }
  };
  if (isSatellite) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_12__.ProfileSection.ArrowButton, {
    id: "passkeys",
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.passkeysSection.primaryButton"),
    onClick: handleCreatePasskey,
    isLoading: status.isLoading
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordForm.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordForm.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PasswordForm": () => (/* binding */ PasswordForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/passwordUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/passwordUtils.js");
/* harmony import */ var _hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/usePassword.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePassword.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_InformationBox_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/InformationBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InformationBox.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/UserProfile/PasswordForm.tsx
const generateSuccessPageText = (userHasPassword, sessionSignOut) => {
  const localizedTexts = [];
  if (userHasPassword) localizedTexts.push((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.successMessage__update"));else localizedTexts.push((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.successMessage__set"));
  if (sessionSignOut) localizedTexts.push((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.successMessage__signOutOfOtherSessions"));
  return localizedTexts;
};
const PasswordForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.withCardStateProvider)(props => {
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_4__.useLocalizations)();
  const {
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const pendingPasswordRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)();
  const updatePasswordWithReverification = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)((reverification, user, opts) => reverification?.passwordReset ? user.reload().catch(() => user) : user.updatePassword(...opts), {
    passReverificationResult: true,
    onNeedsReverification: _ref => {
      let {
        level,
        complete,
        cancel
      } = _ref;
      clerk.__internal_openReverification({
        level,
        resetPassword: pendingPasswordRef.current,
        afterVerification: complete,
        afterVerificationCancelled: cancel
      });
    }
  });
  if (!user) return null;
  const {
    userSettings: {
      passwordSettings
    },
    authConfig: {
      reverification
    }
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_5__.useEnvironment)();
  const {
    session
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSession)();
  const title = user.passwordEnabled ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.title__update") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.title__set");
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const passwordEditDisabled = user.enterpriseAccounts.some(ea => ea.active);
  const currentPasswordRequired = user.passwordEnabled && !reverification;
  const successPagePropsRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.title__set")
  });
  const currentPasswordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("currentPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("formFieldLabel__currentPassword"),
    isRequired: true,
    validatePassword: false,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_7__.createPasswordConfirmationError)(errors, {
      t
    })
  });
  const passwordField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("newPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("formFieldLabel__newPassword"),
    isRequired: true,
    validatePassword: true,
    buildErrorMessage: errors => (0,_utils_passwordUtils_js__WEBPACK_IMPORTED_MODULE_7__.createPasswordError)(errors, {
      t,
      locale,
      passwordSettings
    })
  });
  const confirmField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("confirmPassword", "", {
    type: "password",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("formFieldLabel__confirmPassword"),
    isRequired: true
  });
  const sessionsField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("signOutOfOtherSessions", "", {
    type: "checkbox",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("formFieldLabel__signOutOfOtherSessions"),
    defaultChecked: true
  });
  const {
    setConfirmPasswordFeedback,
    isPasswordMatch
  } = (0,_hooks_usePassword_js__WEBPACK_IMPORTED_MODULE_8__.useConfirmPassword)({
    passwordField,
    confirmPasswordField: confirmField
  });
  const canSubmit = (currentPasswordRequired ? currentPasswordField.value && isPasswordMatch : isPasswordMatch) && passwordField.value && confirmField.value;
  const validateForm = () => {
    if (passwordField.value) setConfirmPasswordFeedback(confirmField.value);
  };
  const updatePassword = async () => {
    if (!canSubmit) return;
    try {
      successPagePropsRef.current = {
        title: user.passwordEnabled ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.title__update") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.title__set"),
        text: generateSuccessPageText(user.passwordEnabled, !!sessionsField.checked)
      };
      const opts = {
        newPassword: passwordField.value,
        signOutOfOtherSessions: sessionsField.checked,
        currentPassword: currentPasswordRequired ? currentPasswordField.value : void 0
      };
      pendingPasswordRef.current = {
        password: opts.newPassword,
        signOutOfOtherSessions: !!opts.signOutOfOtherSessions
      };
      await updatePasswordWithReverification(user, [opts]);
      onSuccess();
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_9__.handleError)(e, [currentPasswordField, passwordField, confirmField], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_11__.FormContainer, {
    headerTitle: title,
    children: [passwordEditDisabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_InformationBox_js__WEBPACK_IMPORTED_MODULE_12__.InformationBox, {
      message: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.readonly")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.Root, {
      onSubmit: updatePassword,
      onBlur: validateForm,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)("input", {
        readOnly: true,
        "data-testid": "hidden-identifier",
        id: "identifier-field",
        name: "identifier",
        value: session?.publicUserData.identifier || "",
        style: {
          display: "none"
        }
      }), currentPasswordRequired && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ControlRow, {
        elementId: currentPasswordField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.PasswordInput, {
          ...currentPasswordField.props,
          minLength: 6,
          isRequired: true,
          autoFocus: true,
          isDisabled: passwordEditDisabled
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ControlRow, {
        elementId: passwordField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.PasswordInput, {
          ...passwordField.props,
          minLength: 6,
          isRequired: true,
          autoFocus: !user.passwordEnabled,
          isDisabled: passwordEditDisabled,
          autoComplete: "new-password"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ControlRow, {
        elementId: confirmField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.PasswordInput, {
          ...confirmField.props,
          onChange: e => {
            if (e.target.value) setConfirmPasswordFeedback(e.target.value);
            return confirmField.props.onChange(e);
          },
          isRequired: true,
          isDisabled: passwordEditDisabled,
          autoComplete: "new-password"
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ControlRow, {
        elementId: sessionsField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.Checkbox, {
          ...sessionsField.props,
          description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passwordPage.checkboxInfoText__signOutOfOtherSessions"),
          isDisabled: passwordEditDisabled
        })
      }), passwordEditDisabled ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_14__.FormButtonContainer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_13__.Form.ResetButton, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.formButtonReset"),
          block: false,
          onClick: onReset
        })
      }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_10__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_14__.FormButtons, {
        isDisabled: !canSubmit,
        onReset
      })]
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordSection.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordSection.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PasswordSection": () => (/* binding */ PasswordSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _PasswordForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./PasswordForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/UserProfile/PasswordSection.tsx
const PasswordScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PasswordForm_js__WEBPACK_IMPORTED_MODULE_3__.PasswordForm, {
    onSuccess: close,
    onReset: close
  });
};
const PasswordSection = () => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user) return null;
  const {
    passwordEnabled
  } = user;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Root, {
    centered: false,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.passwordSection.title"),
    id: "password",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Closed, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Item, {
          id: "password",
          sx: t => ({
            paddingInlineStart: !passwordEnabled ? "0" : void 0,
            paddingTop: t.space.$0x25,
            paddingBottom: t.space.$0x25
          }),
          children: [passwordEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Text, {
            variant: "h2",
            children: "••••••••••"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Trigger, {
            value: "edit",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Button, {
              id: "password",
              localizationKey: passwordEnabled ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.passwordSection.primaryButton__updatePassword") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.passwordSection.primaryButton__setPassword")
            })
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Open, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_6__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(PasswordScreen, {})
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneForm.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneForm.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddPhone": () => (/* binding */ AddPhone),
/* harmony export */   "PhoneForm": () => (/* binding */ PhoneForm)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../common/Wizard.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js");
/* harmony import */ var _VerifyWithCode_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./VerifyWithCode.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyWithCode.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");














//#region src/components/UserProfile/PhoneForm.tsx
const PhoneForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    phoneId: id,
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const phoneNumberRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(user?.phoneNumbers.find(a => a.id === id));
  const wizard = (0,_common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__.useWizard)({
    defaultStep: phoneNumberRef.current ? 1 : 0
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_common_Wizard_js__WEBPACK_IMPORTED_MODULE_3__.Wizard, {
    ...wizard.props,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(AddPhone, {
      resourceRef: phoneNumberRef,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.phoneNumberPage.title"),
      onSuccess: wizard.nextStep,
      onReset
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(VerifyPhone, {
      resourceRef: phoneNumberRef,
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.phoneNumberPage.verifyTitle"),
      onSuccess,
      onReset
    })]
  });
});
const AddPhone = props => {
  const {
    title,
    onSuccess,
    onReset,
    onUseExistingNumberClick,
    resourceRef
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const createPhoneNumber = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)((user, opt) => user.createPhoneNumber(opt));
  const phoneField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_6__.useFormControl)("phoneNumber", "", {
    type: "tel",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__phoneNumber"),
    isRequired: true
  });
  const canSubmit = phoneField.value.length > 1 && user?.username !== phoneField.value;
  const hasExistingNumber = !!user?.phoneNumbers?.length && onUseExistingNumberClick;
  const addPhone = async e => {
    e.preventDefault();
    if (!user) return;
    return createPhoneNumber(user, {
      phoneNumber: phoneField.value
    }).then(res => {
      resourceRef.current = res;
      onSuccess();
    }).catch(e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(e, [phoneField], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
    headerTitle: title,
    gap: 1,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.Root, {
      gap: 4,
      onSubmit: addPhone,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.phoneNumberPage.infoText"),
        colorScheme: "secondary"
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
        elementId: phoneField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.PhoneInput, {
          ...phoneField.props,
          autoFocus: true
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
        justify: hasExistingNumber ? "between" : "end",
        children: [hasExistingNumber && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
          variant: "ghost",
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.mfaPhoneCodePage.backButton"),
          onClick: onUseExistingNumberClick
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtons, {
          submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.formButtonPrimary__add"),
          isDisabled: !canSubmit,
          onReset
        })]
      })]
    })
  });
};
const VerifyPhone = props => {
  const {
    title,
    onSuccess,
    resourceRef,
    onReset
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
    headerTitle: title,
    headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.phoneNumberPage.verifySubtitle", {
      identifier: resourceRef.current?.phoneNumber || ""
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_VerifyWithCode_js__WEBPACK_IMPORTED_MODULE_12__.VerifyWithCode, {
      nextStep: onSuccess,
      identification: resourceRef.current,
      identifier: resourceRef.current?.phoneNumber,
      prepareVerification: resourceRef.current?.prepareVerification,
      onReset
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneSection.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneSection.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PhoneSection": () => (/* binding */ PhoneSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../utils/phoneUtils.js */ "./node_modules/@clerk/shared/dist/phone/index.mjs");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/utils.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var _PhoneForm_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./PhoneForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PhoneForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/UserProfile/PhoneSection.tsx
const RemovePhoneScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemovePhoneForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const PhoneScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_PhoneForm_js__WEBPACK_IMPORTED_MODULE_5__.PhoneForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const PhoneSection = _ref => {
  let {
    shouldAllowCreation = true,
    shouldAllowDeletion = true
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const hasPhoneNumbers = Boolean(user?.phoneNumbers?.length);
  if (!shouldAllowCreation && !hasPhoneNumbers) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Root, {
    centered: false,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.title"),
    id: "phoneNumbers",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Root, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.ItemList, {
        id: "phoneNumbers",
        children: [(0,_utils_js__WEBPACK_IMPORTED_MODULE_9__.sortIdentificationBasedOnVerification)(user?.phoneNumbers, user?.primaryPhoneNumberId).map(phone => {
          const phoneId = phone.id;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.Item, {
              id: "phoneNumbers",
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Box, {
                sx: {
                  whiteSpace: "nowrap",
                  overflow: "hidden"
                },
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
                  gap: 2,
                  center: true,
                  children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
                    sx: t => ({
                      color: t.colors.$colorForeground
                    }),
                    children: (0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_11__.stringToFormattedPhoneString)(phone.phoneNumber)
                  }), user?.primaryPhoneNumberId === phoneId && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Badge, {
                    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("badge__primary")
                  }), phone.verification.status !== "verified" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Badge, {
                    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("badge__unverified")
                  })]
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PhoneMenu, {
                phone,
                shouldAllowDeletion
              })]
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
              value: `remove-${phoneId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
                variant: "destructive",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RemovePhoneScreen, {
                  phoneId
                })
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
              value: `verify-${phoneId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PhoneScreen, {
                  phoneId
                })
              })
            })]
          }, phoneId);
        }), shouldAllowCreation && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.Fragment, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Trigger, {
            value: "add",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_6__.ProfileSection.ArrowButton, {
              id: "phoneNumbers",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.primaryButton")
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Open, {
            value: "add",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_8__.Action.Card, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(PhoneScreen, {})
            })
          })]
        })]
      })
    })
  });
};
const PhoneMenu = _ref2 => {
  let {
    phone,
    shouldAllowDeletion = true
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_12__.useCardState)();
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const phoneId = phone.id;
  const setPrimary = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(user => {
    return user.update({
      primaryPhoneNumberId: phone.id
    });
  });
  if (!user) return null;
  const isPrimary = user.primaryPhoneNumberId === phone.id;
  const isVerified = phone.verification.status === "verified";
  const actions = [isPrimary && !isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.detailsAction__primary"),
    onClick: () => open(`verify-${phoneId}`)
  } : null, !isPrimary && isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.detailsAction__nonPrimary"),
    onClick: () => setPrimary(user).catch(e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_13__.handleError)(e, [], card.setError))
  } : null, !isPrimary && !isVerified ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.detailsAction__unverified"),
    onClick: () => open(`verify-${phoneId}`)
  } : null, shouldAllowDeletion ? {
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.phoneNumbersSection.destructiveAction"),
    isDestructive: true,
    onClick: () => open(`remove-${phoneId}`)
  } : null].filter(a => a !== null);
  if (actions.length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_14__.ThreeDotsMenu, {
    actions
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ProfileForm.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ProfileForm.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProfileForm": () => (/* binding */ ProfileForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _utils_image_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/image.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/image.js");
/* harmony import */ var _elements_InformationBox_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/InformationBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InformationBox.js");
/* harmony import */ var _UserProfileAvatarUploader_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./UserProfileAvatarUploader.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileAvatarUploader.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");















//#region src/components/UserProfile/ProfileForm.tsx
const ProfileForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  if (!user) return null;
  const {
    first_name,
    last_name
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_3__.useEnvironment)().userSettings.attributes;
  const showFirstName = first_name?.enabled;
  const showLastName = last_name?.enabled;
  const userFirstName = user.firstName || "";
  const userLastName = user.lastName || "";
  const firstNameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__.useFormControl)("firstName", user.firstName || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__firstName"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldInputPlaceholder__firstName"),
    isRequired: last_name?.required
  });
  const lastNameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__.useFormControl)("lastName", user.lastName || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__lastName"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldInputPlaceholder__lastName"),
    isRequired: last_name?.required
  });
  const userInfoChanged = showFirstName && firstNameField.value !== userFirstName || showLastName && lastNameField.value !== userLastName;
  const optionalFieldsChanged = userInfoChanged;
  const hasRequiredFields = showFirstName && first_name.required || showLastName && last_name.required;
  const requiredFieldsFilled = hasRequiredFields && !!lastNameField.value && !!firstNameField.value && optionalFieldsChanged;
  const nameEditDisabled = user.enterpriseAccounts.some(ea => ea.active);
  const onSubmit = async e => {
    e.preventDefault();
    return (userInfoChanged ? user.update({
      firstName: firstNameField.value,
      lastName: lastNameField.value
    }) : Promise.resolve()).then(onSuccess).catch(err => {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [firstNameField, lastNameField], card.setError);
    });
  };
  const uploadAvatar = file => {
    return user.setProfileImage({
      file
    }).then(() => {
      card.setIdle();
      onSuccess?.();
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError));
  };
  const onAvatarRemove = () => {
    user.setProfileImage({
      file: null
    }).then(() => {
      card.setIdle();
      onSuccess?.();
    }).catch(err => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_6__.handleError)(err, [], card.setError));
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.profilePage.title"),
    children: [nameEditDisabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_InformationBox_js__WEBPACK_IMPORTED_MODULE_9__.InformationBox, {
      message: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.profilePage.readonly")
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
      onSubmit,
      sx: t => ({
        gap: t.space.$6
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_UserProfileAvatarUploader_js__WEBPACK_IMPORTED_MODULE_11__.UserProfileAvatarUploader, {
        user,
        onAvatarChange: uploadAvatar,
        onAvatarRemove: (0,_utils_image_js__WEBPACK_IMPORTED_MODULE_12__.isDefaultImage)(user.imageUrl) ? null : onAvatarRemove
      }), (showFirstName || showLastName) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
        elementId: "name",
        children: [showFirstName && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...firstNameField.props,
          isDisabled: nameEditDisabled,
          autoFocus: true
        }), showLastName && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...lastNameField.props,
          isDisabled: nameEditDisabled,
          autoFocus: !showFirstName
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_7__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_13__.FormButtons, {
        isDisabled: hasRequiredFields ? !requiredFieldsFilled : !optionalFieldsChanged,
        onReset
      })]
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RemoveConnectedAccountForm": () => (/* binding */ RemoveConnectedAccountForm),
/* harmony export */   "RemoveEmailForm": () => (/* binding */ RemoveEmailForm),
/* harmony export */   "RemoveMfaPhoneCodeForm": () => (/* binding */ RemoveMfaPhoneCodeForm),
/* harmony export */   "RemoveMfaTOTPForm": () => (/* binding */ RemoveMfaTOTPForm),
/* harmony export */   "RemovePasskeyForm": () => (/* binding */ RemovePasskeyForm),
/* harmony export */   "RemovePhoneForm": () => (/* binding */ RemovePhoneForm),
/* harmony export */   "RemoveWeb3WalletForm": () => (/* binding */ RemoveWeb3WalletForm)
/* harmony export */ });
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../common/RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/RemoveResourceForm.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/UserProfile/RemoveResourceForm.tsx
const RemoveEmailForm = props => {
  const {
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    emailId: id
  } = props;
  const resource = user?.emailAddresses.find(e => e.id === id);
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef(resource?.emailAddress);
  const unableToSignInText = resource?.verification?.status === "verified" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.emailAddressPage.removeResource.messageLine2") : void 0;
  if (!ref.current) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.emailAddressPage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.emailAddressPage.removeResource.messageLine1", {
      identifier: ref.current
    }),
    messageLine2: unableToSignInText,
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.emailAddressPage.removeResource.successMessage", {
      emailAddress: ref.current
    }),
    deleteResource: () => Promise.resolve(resource?.destroy()),
    onSuccess,
    onReset
  });
};
const RemovePhoneForm = props => {
  const {
    phoneId: id,
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const resource = user?.phoneNumbers.find(e => e.id === id);
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef(resource?.phoneNumber);
  const unableToSignInText = resource?.verification?.status === "verified" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.phoneNumberPage.removeResource.messageLine2") : void 0;
  if (!ref.current) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.phoneNumberPage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.phoneNumberPage.removeResource.messageLine1", {
      identifier: ref.current
    }),
    messageLine2: unableToSignInText,
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.phoneNumberPage.removeResource.successMessage", {
      phoneNumber: ref.current
    }),
    deleteResource: () => Promise.resolve(resource?.destroy()),
    onSuccess,
    onReset
  });
};
const RemoveConnectedAccountForm = props => {
  const {
    accountId: id,
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const resource = user?.externalAccounts.find(e => e.id === id);
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef(resource?.provider);
  const {
    providerToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_5__.useEnabledThirdPartyProviders)();
  if (!ref.current) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.connectedAccountPage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.connectedAccountPage.removeResource.messageLine1", {
      identifier: providerToDisplayData[ref.current]?.name || ""
    }),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.connectedAccountPage.removeResource.messageLine2"),
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.connectedAccountPage.removeResource.successMessage", {
      connectedAccount: providerToDisplayData[ref.current]?.name || ""
    }),
    deleteResource: () => Promise.resolve(resource?.destroy()),
    onSuccess,
    onReset
  });
};
const RemoveWeb3WalletForm = props => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    walletId: id,
    onSuccess,
    onReset
  } = props;
  const resource = user?.web3Wallets.find(e => e.id === id);
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef(resource?.web3Wallet);
  const unableToSignInText = resource?.verification?.status === "verified" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.web3WalletPage.removeResource.messageLine2") : void 0;
  if (!ref.current) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.web3WalletPage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.web3WalletPage.removeResource.messageLine1", {
      identifier: ref.current
    }),
    messageLine2: unableToSignInText,
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.web3WalletPage.removeResource.successMessage", {
      web3Wallet: ref.current
    }),
    deleteResource: () => Promise.resolve(resource?.destroy()),
    onSuccess,
    onReset
  });
};
const RemoveMfaPhoneCodeForm = props => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    phoneId: id,
    onSuccess,
    onReset
  } = props;
  const resource = user?.phoneNumbers.find(e => e.id === id);
  const ref = react__WEBPACK_IMPORTED_MODULE_0__.useRef(resource?.phoneNumber);
  if (!ref.current) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaPhoneCodePage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaPhoneCodePage.removeResource.messageLine1", {
      identifier: ref.current
    }),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaPhoneCodePage.removeResource.messageLine2"),
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaPhoneCodePage.removeResource.successMessage", {
      mfaPhoneCode: ref.current
    }),
    deleteResource: () => Promise.resolve(resource?.setReservedForSecondFactor({
      reserved: false
    })),
    onSuccess,
    onReset
  });
};
const RemoveMfaTOTPForm = props => {
  const {
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  if (!user) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaTOTPPage.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaTOTPPage.removeResource.messageLine1"),
    messageLine2: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaTOTPPage.removeResource.messageLine2"),
    successMessage: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.mfaTOTPPage.removeResource.successMessage"),
    deleteResource: user.disableTOTP,
    onSuccess,
    onReset
  });
};
const RemovePasskeyForm = props => {
  const {
    onSuccess,
    onReset,
    passkey
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveResourceForm, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passkeyScreen.removeResource.title"),
    messageLine1: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.passkeyScreen.removeResource.messageLine1", {
      name: passkey.name || ""
    }),
    deleteResource: passkey.delete,
    onSuccess,
    onReset
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecurityPage.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecurityPage.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecurityPage": () => (/* binding */ SecurityPage)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _ActiveDevicesSection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ActiveDevicesSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ActiveDevicesSection.js");
/* harmony import */ var _SecuritySections_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./SecuritySections.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecuritySections.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/UserProfile/SecurityPage.tsx
const SecurityPage = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.withCardStateProvider)(() => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.Page, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.PagePanel, {
      pageId: "security",
      titleKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.start.headerTitle__security"),
      alertContent: card.error,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SecuritySections_js__WEBPACK_IMPORTED_MODULE_4__.SecurityPassword, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SecuritySections_js__WEBPACK_IMPORTED_MODULE_4__.SecurityPasskeys, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SecuritySections_js__WEBPACK_IMPORTED_MODULE_4__.SecurityMfa, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_ActiveDevicesSection_js__WEBPACK_IMPORTED_MODULE_5__.ActiveDevicesSection, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_SecuritySections_js__WEBPACK_IMPORTED_MODULE_4__.SecurityDelete, {})]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecuritySections.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecuritySections.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SecurityDelete": () => (/* binding */ SecurityDelete),
/* harmony export */   "SecurityMfa": () => (/* binding */ SecurityMfa),
/* harmony export */   "SecurityPasskeys": () => (/* binding */ SecurityPasskeys),
/* harmony export */   "SecurityPassword": () => (/* binding */ SecurityPassword)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _utils_mfa_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/mfa.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/mfa.js");
/* harmony import */ var _DeleteSection_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./DeleteSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/DeleteSection.js");
/* harmony import */ var _MfaSection_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./MfaSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/MfaSection.js");
/* harmony import */ var _PasskeySection_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./PasskeySection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasskeySection.js");
/* harmony import */ var _PasswordSection_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./PasswordSection.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PasswordSection.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/UserProfile/SecuritySections.tsx
function SecurityPassword() {
  const {
    instanceIsPasswordBased
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  if (!instanceIsPasswordBased) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PasswordSection_js__WEBPACK_IMPORTED_MODULE_3__.PasswordSection, {});
}
function SecurityPasskeys() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  const {
    shouldAllowIdentificationCreation
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_4__.useUserProfileContext)();
  if (!attributes.passkey?.enabled || !shouldAllowIdentificationCreation) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_PasskeySection_js__WEBPACK_IMPORTED_MODULE_5__.PasskeySection, {});
}
function SecurityMfa() {
  const {
    attributes
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_1__.useEnvironment)().userSettings;
  if ((0,_utils_mfa_js__WEBPACK_IMPORTED_MODULE_6__.getSecondFactors)(attributes).length === 0) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_MfaSection_js__WEBPACK_IMPORTED_MODULE_7__.MfaSection, {});
}
function SecurityDelete() {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user?.deleteSelfEnabled) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_DeleteSection_js__WEBPACK_IMPORTED_MODULE_8__.DeleteSection, {});
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileAvatarUploader.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileAvatarUploader.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfileAvatarUploader": () => (/* binding */ UserProfileAvatarUploader)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_AvatarUploader_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/AvatarUploader.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/AvatarUploader.js");
/* harmony import */ var _elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/UserAvatar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserAvatar.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/UserProfile/UserProfileAvatarUploader.tsx
const UserProfileAvatarUploader = props => {
  const {
    user,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_AvatarUploader_js__WEBPACK_IMPORTED_MODULE_1__.AvatarUploader, {
    ...rest,
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)("userProfile.profilePage.imageFormTitle"),
    avatarPreview: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_UserAvatar_js__WEBPACK_IMPORTED_MODULE_3__.UserAvatar, {
      size: theme => theme.sizes.$12,
      ...user
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileNavbar.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileNavbar.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfileNavbar": () => (/* binding */ UserProfileNavbar)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/components/UserProfile/UserProfileNavbar.tsx
const UserProfileNavbar = props => {
  const {
    pages,
    apiKeysProps
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_1__.useUserProfileContext)();
  const routes = pages.routes.filter(r => r.id !== _constants_js__WEBPACK_IMPORTED_MODULE_2__.USER_PROFILE_NAVBAR_ROUTE_ID.API_KEYS || !apiKeysProps?.hide);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_4__.NavbarContextProvider, {
    contentRef: props.contentRef,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_4__.NavBar, {
      title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.navbar.title"),
      description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.navbar.description"),
      routes,
      contentRef: props.contentRef
    }), props.children]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileRoutes.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileRoutes.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfileRoutes": () => (/* binding */ UserProfileRoutes)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _common_CustomPageContentContainer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/CustomPageContentContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/CustomPageContentContainer.js");
/* harmony import */ var _AccountPage_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./AccountPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/AccountPage.js");
/* harmony import */ var _SecurityPage_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./SecurityPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/SecurityPage.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");











//#region src/components/UserProfile/UserProfileRoutes.tsx
const BillingPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | up-billing-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_Subscriptions_badge_js-node_modules_cler-1ec17d"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_common_DevOnly_js-node_modules_clerk_ui_dist_no-rhc-2a3dc9"), __webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_AccountCredits_AccountCredits_js-node_mo-59b886"), __webpack_require__.e("up-billing-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./BillingPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/BillingPage.js")).then(module => ({
  default: module.BillingPage
})));
const APIKeysPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | up-api-keys-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_APIKeys_APIKeys_js"), __webpack_require__.e("up-api-keys-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./APIKeysPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/APIKeysPage.js")).then(module => ({
  default: module.APIKeysPage
})));
const PlansPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => Promise.all(/*! import() | up-plans-page */[__webpack_require__.e("vendors-node_modules_clerk_ui_dist_no-rhc_components_PricingTable_PricingTable_js"), __webpack_require__.e("up-plans-page")]).then(__webpack_require__.bind(__webpack_require__, /*! ./PlansPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PlansPage.js")).then(module => ({
  default: module.PlansPage
})));
const StatementPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | statement-page */ "statement-page").then(__webpack_require__.bind(__webpack_require__, /*! ../Statements/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Statements/index.js")).then(module => ({
  default: module.StatementPage
})));
const PaymentAttemptPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | payment-attempt-page */ "payment-attempt-page").then(__webpack_require__.bind(__webpack_require__, /*! ../PaymentAttempts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentAttempts/index.js")).then(module => ({
  default: module.PaymentAttemptPage
})));
const CreditHistoryPage = (0,react__WEBPACK_IMPORTED_MODULE_0__.lazy)(() => __webpack_require__.e(/*! import() | credit-history-page */ "credit-history-page").then(__webpack_require__.bind(__webpack_require__, /*! ../AccountCredits/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/AccountCredits/index.js")).then(module => ({
  default: module.CreditHistoryPage
})));
const UserProfileRoutes = () => {
  const {
    pages,
    shouldShowBilling,
    apiKeysProps
  } = (0,_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_1__.useUserProfileContext)();
  const {
    apiKeysSettings,
    commerceSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const isAccountPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_3__.USER_PROFILE_NAVBAR_ROUTE_ID.ACCOUNT;
  const isSecurityPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_3__.USER_PROFILE_NAVBAR_ROUTE_ID.SECURITY;
  const isBillingPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_3__.USER_PROFILE_NAVBAR_ROUTE_ID.BILLING;
  const isAPIKeysPageRoot = pages.routes[0].id === _constants_js__WEBPACK_IMPORTED_MODULE_3__.USER_PROFILE_NAVBAR_ROUTE_ID.API_KEYS;
  const customPageRoutesWithContents = pages.contents?.map((customPage, index) => {
    const shouldFirstCustomItemBeOnRoot = !isAccountPageRoot && !isSecurityPageRoot && index === 0;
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
        path: isAccountPageRoot ? void 0 : "account",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_AccountPage_js__WEBPACK_IMPORTED_MODULE_8__.AccountPage, {})
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isSecurityPageRoot ? void 0 : "security",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_SecurityPage_js__WEBPACK_IMPORTED_MODULE_9__.SecurityPage, {})
          })
        })
      }), commerceSettings.billing.user.enabled && shouldShowBilling ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isBillingPageRoot ? void 0 : "billing",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(BillingPage, {})
            })
          }), commerceSettings.billing.user.hasPaidPlans ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            path: "plans",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PlansPage, {})
            })
          }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            path: "statement/:statementId",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(StatementPage, {})
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            path: "payment-attempt/:paymentAttemptId",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PaymentAttemptPage, {})
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            path: "credit-history",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CreditHistoryPage, {})
            })
          })]
        })
      }) : null, apiKeysSettings.user_api_keys_enabled && !apiKeysProps?.hide && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
        path: isAPIKeysPageRoot ? void 0 : "api-keys",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_7__.Switch, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_5__.Route, {
            index: true,
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(react__WEBPACK_IMPORTED_MODULE_0__.Suspense, {
              fallback: "",
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(APIKeysPage, {})
            })
          })
        })
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileSection.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileSection.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfileSection": () => (/* binding */ UserProfileSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/UserPreview.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/UserPreview.js");
/* harmony import */ var _ProfileForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./ProfileForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/ProfileForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/UserProfile/UserProfileSection.tsx
const ProfileScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_ProfileForm_js__WEBPACK_IMPORTED_MODULE_3__.ProfileForm, {
    onSuccess: close,
    onReset: close
  });
};
const UserProfileSection = () => {
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user) return null;
  const {
    username,
    primaryEmailAddress,
    primaryPhoneNumber,
    primaryWeb3Wallet,
    ...userWithoutIdentifiers
  } = user;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.profileSection.title"),
    id: "profile",
    sx: {
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__.mqu.md]: {
        alignItems: "flex-start"
      }
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Closed, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Item, {
          id: "profile",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_UserPreview_js__WEBPACK_IMPORTED_MODULE_8__.UserPreview, {
            user: userWithoutIdentifiers,
            size: "lg",
            mainIdentifierVariant: "subtitle",
            sx: t => ({
              color: t.colors.$colorForeground
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Trigger, {
            value: "edit",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Button, {
              id: "profile",
              localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.profileSection.primaryButton")
            })
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(ProfileScreen, {})
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameForm.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameForm.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UsernameForm": () => (/* binding */ UsernameForm)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/usernameUtils.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/usernameUtils.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/UserProfile/UsernameForm.tsx
const UsernameForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  const updateUsername = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useReverification)(username => user?.update({
    username
  }));
  const {
    userSettings
  } = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_1__.useCardState)();
  const {
    t,
    locale
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    usernameSettings
  } = userSettings;
  const usernameField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_4__.useFormControl)("username", user?.username || "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldLabel__username"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("formFieldInputPlaceholder__username"),
    buildErrorMessage: errors => (0,_utils_usernameUtils_js__WEBPACK_IMPORTED_MODULE_6__.createUsernameError)(errors, {
      t,
      locale,
      usernameSettings
    })
  });
  if (!user) return null;
  const isUsernameRequired = userSettings.attributes.username?.required;
  const canSubmit = (isUsernameRequired ? usernameField.value.length > 0 : true) && user.username !== usernameField.value;
  const submitUpdate = async () => {
    try {
      await updateUsername(usernameField.value);
      onSuccess();
    } catch (e) {
      (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_7__.handleError)(e, [usernameField], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_9__.FormContainer, {
    headerTitle: user.username ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.usernamePage.title__update") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.usernamePage.title__set"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.Root, {
      onSubmit: submitUpdate,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.ControlRow, {
        elementId: usernameField.id,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_10__.Form.PlainInput, {
          ...usernameField.props,
          autoFocus: true,
          isRequired: isUsernameRequired
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtons, {
        isDisabled: !canSubmit,
        onReset
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameSection.js":
/*!**************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameSection.js ***!
  \**************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UsernameSection": () => (/* binding */ UsernameSection)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _UsernameForm_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./UsernameForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UsernameForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/components/UserProfile/UsernameSection.tsx
const UsernameScreen = () => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_1__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UsernameForm_js__WEBPACK_IMPORTED_MODULE_3__.UsernameForm, {
    onSuccess: close,
    onReset: close
  });
};
const UsernameSection = _ref => {
  let {
    isImmutable
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useUser)();
  if (!user) return null;
  if (isImmutable && !user.username) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.usernameSection.title"),
    id: "username",
    sx: {
      alignItems: "center",
      [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_6__.mqu.md]: {
        alignItems: "flex-start"
      }
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Closed, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Item, {
          id: "username",
          sx: {
            paddingInlineStart: !user.username ? "0" : void 0
          },
          children: [user.username && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
            truncate: true,
            sx: t => ({
              color: t.colors.$colorForeground
            }),
            children: user.username
          }), !isImmutable && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Trigger, {
            value: "edit",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_4__.ProfileSection.Button, {
              id: "username",
              localizationKey: user.username ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.usernameSection.primaryButton__updateUsername") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("userProfile.start.usernameSection.primaryButton__setUsername")
            })
          })]
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Open, {
        value: "edit",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_7__.Action.Card, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(UsernameScreen, {})
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyTOTP.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyTOTP.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VerifyTOTP": () => (/* binding */ VerifyTOTP)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/CodeControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/CodeControl.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/UserProfile/VerifyTOTP.tsx
const VerifyTOTP = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withCardStateProvider)(props => {
  const {
    onSuccess,
    onReset,
    onBack,
    verifiedTotpRef
  } = props;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const otp = (0,_elements_CodeControl_js__WEBPACK_IMPORTED_MODULE_3__.useFieldOTP)({
    onCodeEntryFinished: (code, resolve, reject) => {
      user?.verifyTOTP({
        code
      }).then(totp => resolve(totp)).catch(reject);
    },
    onResolve: a => {
      verifiedTotpRef.current = a;
      onSuccess();
    }
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_5__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.mfaTOTPPage.title"),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Col, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_8__.Form.OTPInput, {
        ...otp,
        label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.mfaTOTPPage.verifyTitle"),
        description: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.mfaTOTPPage.verifySubtitle")
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_9__.FormButtonContainer, {
      sx: {
        marginTop: 0
      },
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Button, {
        onClick: onReset,
        variant: "ghost",
        isDisabled: otp.isLoading,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("userProfile.formButtonReset"),
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.formButtonReset
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Button, {
        onClick: onBack,
        variant: "ghost",
        isDisabled: otp.isLoading,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("backButton"),
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.backLink
      })]
    })]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Form.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Form.js ***!
  \*******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddWeb3WalletActionMenu": () => (/* binding */ AddWeb3WalletActionMenu)
/* harmony export */ });
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _contexts_ModuleManagerContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/ModuleManagerContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/ModuleManagerContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/web3CallbackErrorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/web3CallbackErrorHandler.js");
/* harmony import */ var _Web3SelectSolanaWalletScreen_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./Web3SelectSolanaWalletScreen.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3SelectSolanaWalletScreen.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _clerk_shared_internal_clerk_js_web3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/web3 */ "./node_modules/@clerk/shared/dist/internal/clerk-js/web3.mjs");
















//#region src/components/UserProfile/Web3Form.tsx
const AddWeb3WalletActionMenu = () => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_3__.useCardState)();
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_4__.useActionContext)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const {
    strategies,
    strategyToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_5__.useEnabledThirdPartyProviders)();
  const moduleManager = (0,_contexts_ModuleManagerContext_js__WEBPACK_IMPORTED_MODULE_6__.useModuleManager)();
  const enabledStrategies = strategies.filter(s => s.startsWith("web3"));
  const connectedStrategies = user?.verifiedWeb3Wallets?.map(w => w.verification.strategy) ?? [];
  const unconnectedStrategies = enabledStrategies.filter(strategy => {
    return !connectedStrategies.includes(strategy) && strategyToDisplayData[strategy];
  });
  const createWeb3Wallet = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(identifier => user?.createWeb3Wallet({
    web3Wallet: identifier
  }));
  if (unconnectedStrategies.length === 0) return null;
  const connect = async _ref => {
    let {
      strategy,
      walletName
    } = _ref;
    const web3 = (0,_clerk_shared_internal_clerk_js_web3__WEBPACK_IMPORTED_MODULE_2__.createWeb3)(moduleManager);
    if (strategy === "web3_solana_signature" && !walletName) {
      open("web3Wallets");
      return;
    }
    const provider = strategy.replace("web3_", "").replace("_signature", "");
    card.setError(void 0);
    try {
      card.setLoading(strategy);
      const identifier = await web3.getWeb3Identifier({
        provider,
        walletName
      });
      if (!user) throw new Error("user is not defined");
      if (!identifier) throw new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError("A Web3 Wallet extension cannot be found. Please install one to continue.", {
        code: "web3_missing_identifier"
      });
      let web3Wallet = await createWeb3Wallet(identifier);
      web3Wallet = await web3Wallet?.prepareVerification({
        strategy
      });
      const message = web3Wallet?.verification.message;
      const signature = await web3.generateWeb3Signature({
        identifier,
        nonce: message,
        provider,
        walletName
      });
      await web3Wallet?.attemptVerification({
        signature
      });
      card.setIdle();
    } catch (err) {
      card.setIdle();
      (0,_utils_web3CallbackErrorHandler_js__WEBPACK_IMPORTED_MODULE_7__.web3CallbackErrorHandler)(err, card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Closed, {
      value: "web3Wallets",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenu, {
        id: "web3Wallets",
        triggerLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.start.web3WalletsSection.primaryButton"),
        children: unconnectedStrategies.map(strategy => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_10__.ProfileSection.ActionMenuItem, {
          id: strategyToDisplayData[strategy].id,
          onClick: () => {
            connect({
              strategy
            });
          },
          isLoading: card.loadingMetadata === strategy,
          isDisabled: card.isLoading,
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_11__.localizationKeys)("userProfile.web3WalletPage.web3WalletButtonsBlockButton", {
            provider: strategyToDisplayData[strategy].name
          }),
          sx: t => ({
            justifyContent: "start",
            gap: t.space.$2
          }),
          leftIcon: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_12__.ProviderIcon, {
            id: strategyToDisplayData[strategy].id,
            iconUrl: strategyToDisplayData[strategy].iconUrl,
            name: strategyToDisplayData[strategy].name,
            isLoading: card.loadingMetadata === strategy,
            isDisabled: card.isLoading,
            alt: `Connect ${strategyToDisplayData[strategy].name}`,
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.providerIcon,
            elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_13__.descriptors.providerIcon.setId(strategyToDisplayData[strategy].id)
          })
        }, strategy))
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Open, {
      value: "web3Wallets",
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_9__.Action.Card, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_8__.jsx)(_Web3SelectSolanaWalletScreen_js__WEBPACK_IMPORTED_MODULE_14__.Web3SelectSolanaWalletScreen, {
          onConnect: connect
        })
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Section.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Section.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Web3Section": () => (/* binding */ Web3Section)
/* harmony export */ });
/* harmony import */ var _hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/useEnabledThirdPartyProviders.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useEnabledThirdPartyProviders.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../common/ProviderIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/ProviderIcon.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/Action/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/index.js");
/* harmony import */ var _elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/ThreeDotsMenu.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ThreeDotsMenu.js");
/* harmony import */ var _elements_Section_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/Section.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Section.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/utils.js");
/* harmony import */ var _RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./RemoveResourceForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/RemoveResourceForm.js");
/* harmony import */ var _Web3Form_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./Web3Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3Form.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");


















//#region src/components/UserProfile/Web3Section.tsx
const RemoveWeb3WalletScreen = props => {
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_RemoveResourceForm_js__WEBPACK_IMPORTED_MODULE_4__.RemoveWeb3WalletForm, {
    onSuccess: close,
    onReset: close,
    ...props
  });
};
const shortenWeb3Address = address => {
  if (address.length <= 10) return address;
  return address.slice(0, 6) + "..." + address.slice(-4);
};
const Web3Section = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.withCardStateProvider)(_ref => {
  let {
    shouldAllowCreation = true
  } = _ref;
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const {
    strategyToDisplayData
  } = (0,_hooks_useEnabledThirdPartyProviders_js__WEBPACK_IMPORTED_MODULE_6__.useEnabledThirdPartyProviders)();
  const hasWeb3Wallets = Boolean(user?.web3Wallets?.length);
  const [actionValue, setActionValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  if (!shouldAllowCreation && !hasWeb3Wallets) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.Root, {
    title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.web3WalletsSection.title"),
    centered: false,
    id: "web3Wallets",
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_9__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Root, {
      value: actionValue,
      onChange: setActionValue,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.ItemList, {
        id: "web3Wallets",
        children: (0,_utils_js__WEBPACK_IMPORTED_MODULE_11__.sortIdentificationBasedOnVerification)(user?.web3Wallets, user?.primaryWeb3WalletId).map(wallet => {
          const strategy = wallet.verification.strategy;
          const walletId = wallet.id;
          const displayData = strategyToDisplayData[strategy] ?? null;
          if (!displayData && strategy !== "admin") return null;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_elements_Section_js__WEBPACK_IMPORTED_MODULE_7__.ProfileSection.Item, {
              id: "web3Wallets",
              align: "start",
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Flex, {
                sx: t => ({
                  alignItems: "center",
                  gap: t.space.$2,
                  width: "100%"
                }),
                children: [displayData?.iconUrl && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_common_ProviderIcon_js__WEBPACK_IMPORTED_MODULE_13__.ProviderIcon, {
                  id: displayData.id,
                  iconUrl: displayData.iconUrl,
                  name: displayData.name,
                  alt: displayData.name
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Box, {
                  sx: {
                    whiteSpace: "nowrap",
                    overflow: "hidden"
                  },
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Flex, {
                    gap: 2,
                    justify: "start",
                    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Text, {
                      children: displayData ? `${displayData.name} (${shortenWeb3Address(wallet.web3Wallet)})` : shortenWeb3Address(wallet.web3Wallet)
                    }), user?.primaryWeb3WalletId === walletId && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Badge, {
                      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("badge__primary")
                    }), wallet.verification.status !== "verified" && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_12__.Badge, {
                      localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("badge__unverified")
                    })]
                  })
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Web3WalletMenu, {
                walletId,
                isVerified: wallet.verification.status === "verified"
              })]
            }, walletId), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Open, {
              value: `remove-${walletId}`,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_Action_index_js__WEBPACK_IMPORTED_MODULE_10__.Action.Card, {
                variant: "destructive",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(RemoveWeb3WalletScreen, {
                  walletId: wallet.id
                })
              })
            })]
          }, wallet.id);
        })
      }), shouldAllowCreation && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_Web3Form_js__WEBPACK_IMPORTED_MODULE_14__.AddWeb3WalletActionMenu, {})]
    })]
  });
});
const Web3WalletMenu = _ref2 => {
  let {
    walletId,
    isVerified
  } = _ref2;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_5__.useCardState)();
  const {
    open
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_2__.useActionContext)();
  const {
    user
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const isPrimary = user?.primaryWeb3WalletId === walletId;
  const setPrimary = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useReverification)(() => {
    return user?.update({
      primaryWeb3WalletId: walletId
    });
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_elements_ThreeDotsMenu_js__WEBPACK_IMPORTED_MODULE_15__.ThreeDotsMenu, {
    actions: [!isPrimary && isVerified ? {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.web3WalletsSection.detailsAction__nonPrimary"),
      onClick: () => {
        setPrimary().catch(e => (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_16__.handleError)(e, [], card.setError));
      }
    } : null, {
      label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_8__.localizationKeys)("userProfile.start.web3WalletsSection.destructiveAction"),
      isDestructive: true,
      onClick: () => open(`remove-${walletId}`)
    }].filter(a => a !== null)
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3SelectSolanaWalletScreen.js":
/*!***************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/Web3SelectSolanaWalletScreen.js ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Web3SelectSolanaWalletScreen": () => (/* binding */ Web3SelectSolanaWalletScreen)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Action/ActionRoot.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");













//#region src/components/UserProfile/Web3SelectSolanaWalletScreen.tsx
const Web3SolanaWalletButtons = (0,react__WEBPACK_IMPORTED_MODULE_1__.lazy)(() => __webpack_require__.e(/*! import() | web3-solana-wallet-buttons */ "web3-solana-wallet-buttons").then(__webpack_require__.bind(__webpack_require__, /*! ../../elements/Web3SolanaWalletButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Web3SolanaWalletButtons.js")).then(m => ({
  default: m.Web3SolanaWalletButtons
})));
const Web3SelectSolanaWalletScreen = _ref => {
  let {
    onConnect
  } = _ref;
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const {
    close
  } = (0,_elements_Action_ActionRoot_js__WEBPACK_IMPORTED_MODULE_3__.useActionContext)();
  const onClick = async _ref2 => {
    let {
      walletName
    } = _ref2;
    card.setLoading(walletName);
    try {
      await onConnect({
        strategy: "web3_solana_signature",
        walletName
      });
      card.setIdle();
      close();
    } catch (err) {
      card.setIdle();
      if (err instanceof Error) (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(err, [], card.setError);else (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_4__.handleError)(new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError("An error occurred while generating the Solana signature.", {
        code: "web3_solana_signature_generation_failed",
        cause: err instanceof Error ? err : void 0
      }), [], card.setError);
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_6__.FormContainer, {
    headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.web3WalletsSection.web3SelectSolanaWalletScreen.title"),
    headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.start.web3WalletsSection.web3SelectSolanaWalletScreen.subtitle"),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_8__.Form.Root, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(react__WEBPACK_IMPORTED_MODULE_1__.Suspense, {
        fallback: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Flex, {
          direction: "row",
          align: "center",
          justify: "center",
          sx: t => ({
            height: "100%",
            minHeight: t.sizes.$32
          }),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Spinner, {
            size: "lg",
            colorScheme: "primary",
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.spinner
          })
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(Web3SolanaWalletButtons, {
          web3AuthCallback: onClick
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_11__.FormButtonContainer, {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_9__.Button, {
          type: "button",
          variant: "ghost",
          onClick: () => {
            close();
          },
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_7__.localizationKeys)("userProfile.formButtonReset"),
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_10__.descriptors.formButtonReset
        })
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/index.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/index.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UserProfile": () => (/* binding */ UserProfile),
/* harmony export */   "UserProfileModal": () => (/* binding */ UserProfileModal)
/* harmony export */ });
/* harmony import */ var _constants_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../constants.js */ "./node_modules/@clerk/ui/dist/no-rhc/constants.js");
/* harmony import */ var _contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../contexts/CoreUserContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/CoreUserContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _router_Route_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../router/Route.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Route.js");
/* harmony import */ var _router_Switch_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/Switch.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/Switch.js");
/* harmony import */ var _contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../contexts/components/UserProfile.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/UserProfile.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _VerifyWithLink_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./VerifyWithLink.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/VerifyWithLink.js");
/* harmony import */ var _elements_Navbar_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Navbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Navbar.js");
/* harmony import */ var _UserProfileNavbar_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./UserProfileNavbar.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileNavbar.js");
/* harmony import */ var _UserProfileRoutes_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./UserProfileRoutes.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/UserProfileRoutes.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/UserProfile/index.tsx
const _UserProfile = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Root, {
    flow: "userProfile",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_2__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_router_Switch_js__WEBPACK_IMPORTED_MODULE_3__.Switch, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_4__.Route, {
          path: "verify",
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_VerifyWithLink_js__WEBPACK_IMPORTED_MODULE_5__.VerificationSuccessPage, {})
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_4__.Route, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(AuthenticatedRoutes, {})
        })]
      })
    })
  });
};
const AuthenticatedRoutes = (0,_contexts_CoreUserContext_js__WEBPACK_IMPORTED_MODULE_6__.withCoreUserGuard)(() => {
  const contentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_7__.ProfileCard.Root, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_UserProfileNavbar_js__WEBPACK_IMPORTED_MODULE_8__.UserProfileNavbar, {
      contentRef,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Navbar_js__WEBPACK_IMPORTED_MODULE_9__.NavbarMenuButtonRow, {
        navbarTitleLocalizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_10__.localizationKeys)("userProfile.navbar.title")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_7__.ProfileCard.Content, {
        contentRef,
        scrollBoxId: _constants_js__WEBPACK_IMPORTED_MODULE_11__.USER_PROFILE_CARD_SCROLLBOX_ID,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_UserProfileRoutes_js__WEBPACK_IMPORTED_MODULE_12__.UserProfileRoutes, {})
      })]
    })
  });
});
const UserProfile = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__.withCardStateProvider)(_UserProfile);
const InternalUserProfile = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_13__.withCardStateProvider)(_UserProfile);
const UserProfileModal = props => {
  const userProfileProps = {
    ...props,
    routing: "virtual",
    componentName: "UserProfile",
    mode: "modal"
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_router_Route_js__WEBPACK_IMPORTED_MODULE_4__.Route, {
    path: "user",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_contexts_components_UserProfile_js__WEBPACK_IMPORTED_MODULE_14__.UserProfileContext.Provider, {
      value: userProfileProps,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("div", {
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(InternalUserProfile, {
          ...userProfileProps
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/oauthTransport.js":
/*!*************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/oauthTransport.js ***!
  \*************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getExternalVerificationRedirectURL": () => (/* binding */ getExternalVerificationRedirectURL),
/* harmony export */   "openOAuthTransportWithClerkErrors": () => (/* binding */ openOAuthTransportWithClerkErrors),
/* harmony export */   "reloadUserAfterOAuthCallback": () => (/* binding */ reloadUserAfterOAuthCallback)
/* harmony export */ });
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");


//#region src/components/UserProfile/oauthTransport.ts
function getExternalVerificationRedirectURL(response) {
  const url = response?.verification?.externalVerificationRedirectURL;
  if (!url) throw new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError("OAuth flow did not receive a verification URL.", {
    code: "oauth_missing_verification_url"
  });
  return url;
}
async function openOAuthTransportWithClerkErrors(transport, url) {
  try {
    return await transport.open(url);
  } catch (cause) {
    throw new _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.ClerkRuntimeError("The OAuth transport failed to complete the flow.", {
      code: "something_went_wrong",
      cause: cause instanceof Error ? cause : void 0
    });
  }
}
async function reloadUserAfterOAuthCallback(user, callbackUrl) {
  const nonce = new URL(callbackUrl).searchParams.get("rotating_token_nonce");
  if (nonce) {
    await user.reload({
      rotatingTokenNonce: nonce
    });
    return;
  }
  await user.reload();
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js":
/*!**************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Action/ActionRoot.js ***!
  \**************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ActionRoot": () => (/* binding */ ActionRoot),
/* harmony export */   "useActionContext": () => (/* binding */ useActionContext)
/* harmony export */ });
/* harmony import */ var _Animated_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/elements/Action/ActionRoot.tsx
const [ActionContext, useActionContext, _] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("ActionContext");
const ActionRoot = props => {
  const {
    animate = true,
    children,
    value: controlledValue,
    onChange
  } = props;
  const [internalValue, setInternalValue] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const active = controlledValue !== void 0 ? controlledValue : internalValue;
  const close = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (onChange) onChange(null);else setInternalValue(null);
  }, [onChange]);
  const open = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(newValue => {
    if (onChange) onChange(newValue);else setInternalValue(newValue);
  }, [onChange]);
  const body = /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(ActionContext.Provider, {
    value: {
      value: {
        active,
        open,
        close
      }
    },
    children
  });
  if (animate) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_Animated_js__WEBPACK_IMPORTED_MODULE_3__.Animated, {
    children: body
  });
  return body;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/ClipboardInput.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClipboardInput": () => (/* binding */ ClipboardInput)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../icons/clipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js");
/* harmony import */ var _icons_shield_check_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../icons/shield-check.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/ClipboardInput.tsx
const ClipboardInput = props => {
  const {
    id,
    value,
    copyIcon = _icons_clipboard_js__WEBPACK_IMPORTED_MODULE_0__["default"],
    copiedIcon = _icons_shield_check_js__WEBPACK_IMPORTED_MODULE_1__["default"],
    sx,
    ...rest
  } = props;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_2__.useClipboard)(value);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    direction: "col",
    justify: "center",
    sx: [{
      position: "relative"
    }, sx],
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Input, {
      ...rest,
      value,
      readOnly: true,
      sx: theme => ({
        paddingInlineEnd: theme.space.$7x5,
        textOverflow: "ellipsis"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Button, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldInputCopyToClipboardButton,
      variant: "ghost",
      onClick: () => onCopy(),
      sx: t => {
        return {
          position: "absolute",
          insetInlineEnd: t.space.$1,
          padding: 0,
          height: t.sizes.$6,
          aspectRatio: 1,
          borderRadius: `calc(${t.radii.$md} - ${t.space.$1})`
        };
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Icon, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.formFieldInputCopyToClipboardIcon,
        icon: hasCopied ? copiedIcon : copyIcon
      })
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormattedPhoneNumber.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FormattedPhoneNumber.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormattedPhoneNumberText": () => (/* binding */ FormattedPhoneNumberText)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/phoneUtils.js */ "./node_modules/@clerk/shared/dist/phone/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/elements/FormattedPhoneNumber.tsx
const FormattedPhoneNumberText = props => {
  const formattedPhone = (0,_utils_phoneUtils_js__WEBPACK_IMPORTED_MODULE_0__.stringToFormattedPhoneString)(props.value);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
    as: "span",
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.formattedPhoneNumberText,
    children: formattedPhone
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InformationBox.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InformationBox.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InformationBox": () => (/* binding */ InformationBox)
/* harmony export */ });
/* harmony import */ var _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../icons/information-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/information-circle.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/InformationBox.tsx
function InformationBox(props) {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    sx: t => ({
      gap: t.space.$2,
      padding: `${t.space.$3} ${t.space.$4}`,
      backgroundColor: t.colors.$neutralAlpha50,
      borderRadius: t.radii.$md
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Icon, {
      icon: _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_2__["default"],
      sx: t => ({
        opacity: t.opacity.$disabled
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      localizationKey: props.message,
      sx: t => ({
        color: t.colors.$colorMutedForeground
      })
    })]
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/clipboard.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgClipboard)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/clipboard.svg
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
var SvgClipboard = function SvgClipboard(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M6 3.25H4.75a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6.5a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H10m-4.25-.5.536 1.34a1.846 1.846 0 0 0 3.428 0l.536-1.34z"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/device-laptop.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/device-laptop.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgDeviceLaptop)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/device-laptop.svg
var _path, _path2, _path3, _path4, _path5;
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var SvgDeviceLaptop = function SvgDeviceLaptop(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 32 32"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#000",
    d: "M2.91 1.452c0-.58.077-.83.23-1.079C3.33.166 3.6 0 4.212 0h23.617c.536 0 .765.124.957.332.191.207.268.498.268 1.12v17.013c0 .58-.077.83-.192.996a1.06 1.06 0 0 1-.37.338.97.97 0 0 1-.472.118H3.905c-.306 0-.612-.125-.765-.415-.153-.166-.23-.415-.23-1.037z"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#575757",
    d: "M3.445 19.334h25.072c.115 0 .23-.083.306-.166.077-.083.077-.207.077-.58V1.45c0-.498-.038-.83-.23-.995-.191-.208-.383-.29-.842-.29H4.211c-.498 0-.766.124-.957.331-.153.166-.191.415-.191.954v17.137c0 .374 0 .498.076.581.077.083.191.166.306.166"
  })), _path3 || (_path3 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#000",
    fillRule: "evenodd",
    stroke: "#000",
    strokeWidth: .3,
    d: "M15.999.912a.11.11 0 0 0 .117.006.1.1 0 0 0 .045-.046.13.13 0 0 0 0-.128.1.1 0 0 0-.045-.046.11.11 0 0 0-.117.006.11.11 0 0 0-.118-.006.1.1 0 0 0-.044.046.13.13 0 0 0 0 .128.1.1 0 0 0 .044.046.11.11 0 0 0 .118-.006Z",
    clipRule: "evenodd"
  })), _path4 || (_path4 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#444",
    fillRule: "evenodd",
    d: "M0 19.5v-.207h32v.207s-.727.25-1.531.332c-.536.042-1.416.166-3.407.166H5.091c-1.723 0-3.177-.124-3.828-.207S0 19.5 0 19.5",
    clipRule: "evenodd"
  })), _path5 || (_path5 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "#000",
    fillRule: "evenodd",
    d: "M3.941 1.328h24.115v16.349H3.941z",
    clipRule: "evenodd"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/device-mobile.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/device-mobile.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgDeviceMobile)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/device-mobile.svg
var _path, _path2, _path3, _path4, _path5, _path6, _path7;
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
var SvgDeviceMobile = function SvgDeviceMobile(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "670.6 72.3 84 76"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-chassis-screen, #6D6D6D)",
    fillRule: "evenodd",
    d: "M712.5 107.2v-.6h.1l.2.1v7.2a.1.1 0 0 1-.2.2l-.1-.3z",
    clipRule: "evenodd"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-chassis-back, #6D6D6D)",
    fillRule: "evenodd",
    d: "M697.4 100v-.7h-.2a.1.1 0 0 0-.1.2v4.4s0 .2.2.2V100Z",
    clipRule: "evenodd"
  })), _path3 || (_path3 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-chassis-screen, #6D6D6D)",
    fillRule: "evenodd",
    d: "M697.4 94v-.7h-.2a.1.1 0 0 0-.1.2v4.4s0 .2.2.2V94Z",
    clipRule: "evenodd"
  })), _path4 || (_path4 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-chassis-back, #363636)",
    d: "M722.7 78.6c3.6 0 5.5 2.1 5.5 5.7v52.4c0 3.4-2.3 5.3-5.8 5.3H703c-3.8 0-5.8-2.4-5.7-5.4V84.3c0-3.6 2-5.7 5.6-5.7z"
  })), _path5 || (_path5 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-chassis-screen, #363636)",
    stroke: "var(--cl-chassis-bottom, black)",
    strokeWidth: .5,
    d: "M722.3 79.2c3.7 0 5.4 1.8 5.4 5.4v52c0 3.2-2.2 5-5.5 5h-19c-3.2 0-5.4-2-5.4-5v-52c0-3.6 1.8-5.4 5.5-5.4z"
  })), _path6 || (_path6 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "var(--cl-screen, black)",
    fillRule: "evenodd",
    d: "M704.9 80.3c.2 0 .3.1.3.4v.2c0 .9.8 1.7 1.6 1.7h11.8c1 0 1.7-.8 1.7-1.7v-.2c0-.3.1-.4.3-.4h3c1.6 0 3 1.7 3 3.3V137c0 1.7-1.5 3.3-3.4 3.3h-21c-2.1 0-3.3-1.3-3.3-3.2V83.6c0-1.6 1.3-3.3 2.9-3.3h3Z",
    clipRule: "evenodd"
  })), _path7 || (_path7 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fillRule: "evenodd",
    d: "M715.3 81.2a.3.3 0 0 0-.2-.4.3.3 0 1 0-.2.6.3.3 0 0 0 .4-.2m-5.1-.2c0 .2 0 .3.2.3h2.9a.3.3 0 0 0 .2-.3.3.3 0 0 0-.2-.2h-2.9a.3.3 0 0 0-.2.2",
    clipRule: "evenodd"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/three-dots-circle.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/three-dots-circle.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgThreeDotsCircle)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/three-dots-circle.svg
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
var SvgThreeDotsCircle = function SvgThreeDotsCircle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M8 13.25a5.25 5.25 0 1 0 0-10.5 5.25 5.25 0 0 0 0 10.5"
  })), _path2 || (_path2 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    fill: "currentColor",
    d: "M5.722 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0M8.283 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0M11.028 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"
  })), _path3 || (_path3 = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M5.722 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0M8.283 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0M11.028 8a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/getRelativeToNowDateKey.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/getRelativeToNowDateKey.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "getRelativeToNowDateKey": () => (/* binding */ getRelativeToNowDateKey)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _clerk_shared_date__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/date */ "./node_modules/@clerk/shared/dist/date.mjs");



//#region src/utils/getRelativeToNowDateKey.ts
const getRelativeToNowDateKey = date => {
  const relativeDate = (0,_clerk_shared_date__WEBPACK_IMPORTED_MODULE_0__.formatRelative)({
    date: date || /* @__PURE__ */new Date(),
    relativeTo: /* @__PURE__ */new Date()
  });
  if (!relativeDate) return "";
  switch (relativeDate.relativeDateCase) {
    case "previous6Days":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.previous6Days", {
        date: relativeDate.date
      });
    case "lastDay":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.lastDay", {
        date: relativeDate.date
      });
    case "sameDay":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.sameDay", {
        date: relativeDate.date
      });
    case "nextDay":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.nextDay", {
        date: relativeDate.date
      });
    case "next6Days":
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.next6Days", {
        date: relativeDate.date
      });
    default:
      return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_1__.localizationKeys)("dates.numeric", {
        date: relativeDate.date
      });
  }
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/windowNavigate.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "clerkWindowNavigate": () => (/* binding */ clerkWindowNavigate)
/* harmony export */ });
/* harmony import */ var _clerk_shared_internal_clerk_js_windowNavigate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/windowNavigate */ "./node_modules/@clerk/shared/dist/internal/clerk-js/windowNavigate.mjs");


//#region src/utils/windowNavigate.ts
function clerkWindowNavigate(clerk, to, opts) {
  const clerkWindowNavigate = clerk.__internal_windowNavigate;
  if (typeof clerkWindowNavigate === "function") return clerkWindowNavigate.call(clerk, to, opts);
  return (0,_clerk_shared_internal_clerk_js_windowNavigate__WEBPACK_IMPORTED_MODULE_0__.windowNavigate)(to);
}

//#endregion


/***/ })

}]);
//# sourceMappingURL=userprofile.chunk.js.map