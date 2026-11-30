"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["web3-solana-wallet-buttons"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/WalletInitialIcon.js":
/*!************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/WalletInitialIcon.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "WalletInitialIcon": () => (/* binding */ WalletInitialIcon)
/* harmony export */ });
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/common/WalletInitialIcon.tsx
const WalletInitialIcon = props => {
  const {
    value,
    id,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Box, {
    as: "span",
    elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.walletIcon, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.web3SolanaWalletButtonsWalletInitialIcon],
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_2__.descriptors.web3SolanaWalletButtonsWalletInitialIcon.setId(id),
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_3__.common.centeredFlex("inline-flex"),
      width: t.space.$4,
      height: t.space.$4,
      borderRadius: t.radii.$sm,
      color: t.colors.$colorPrimaryForeground,
      backgroundColor: t.colors.$primary500
    }),
    ...rest,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Text, {
      as: "span",
      variant: "buttonSmall",
      sx: {
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_3__.common.centeredFlex("inline-flex"),
        width: "100%"
      },
      children: value[0].toUpperCase() ?? ""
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Web3SolanaWalletButtons.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Web3SolanaWalletButtons.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Web3SolanaWalletButtons": () => (/* binding */ Web3SolanaWalletButtons)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_sleep_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/sleep.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/sleep.js");
/* harmony import */ var _utils_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./utils.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/utils.js");
/* harmony import */ var _LinkRenderer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./LinkRenderer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LinkRenderer.js");
/* harmony import */ var _common_WalletInitialIcon_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../common/WalletInitialIcon.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/WalletInitialIcon.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _wallet_standard_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wallet-standard/core */ "./node_modules/@wallet-standard/app/lib/esm/wallets.js");















//#region src/elements/Web3SolanaWalletButtons.tsx
const SOCIAL_BUTTON_BLOCK_THRESHOLD = 2;
const SOCIAL_BUTTON_PRE_TEXT_THRESHOLD = 1;
const MAX_STRATEGIES_PER_ROW = 5;
const isSolanaSignInWallet = wallet => wallet.chains.some(chain => chain.startsWith("solana:")) && "standard:connect" in wallet.features && "solana:signMessage" in wallet.features;
const getRegisteredWallets = () => typeof window === "undefined" ? [] : (0,_wallet_standard_core__WEBPACK_IMPORTED_MODULE_1__.getWallets)().get();
const useInstalledSolanaWallets = () => {
  const [wallets, setWallets] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(getRegisteredWallets);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const registry = (0,_wallet_standard_core__WEBPACK_IMPORTED_MODULE_1__.getWallets)();
    const update = () => setWallets(registry.get());
    update();
    const offRegister = registry.on("register", update);
    const offUnregister = registry.on("unregister", update);
    return () => {
      offRegister();
      offUnregister();
    };
  }, []);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => wallets.filter(isSolanaSignInWallet).map(wallet => ({
    name: wallet.name,
    icon: wallet.icon
  })), [wallets]);
};
const Web3SolanaWalletButtons = _ref => {
  let {
    web3AuthCallback
  } = _ref;
  const card = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useCardState)();
  const installedWallets = useInstalledSolanaWallets();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const startWeb3AuthFlow = walletName => async () => {
    card.setLoading(walletName);
    try {
      await web3AuthCallback({
        walletName
      });
    } catch {
      await (0,_utils_sleep_js__WEBPACK_IMPORTED_MODULE_4__.sleep)(1e3);
    } finally {
      card.setIdle();
    }
  };
  const {
    strategyRows
  } = (0,_utils_js__WEBPACK_IMPORTED_MODULE_5__.distributeStrategiesIntoRows)(installedWallets, MAX_STRATEGIES_PER_ROW, void 0);
  const strategyRowOneLength = strategyRows.at(0)?.length ?? 0;
  const shouldForceSingleColumnOnMobile = installedWallets.length === 2;
  const ButtonElement = installedWallets.length <= SOCIAL_BUTTON_BLOCK_THRESHOLD ? WalletButtonBlock : WalletButtonIcon;
  if (installedWallets.length === 0) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_7__.Card.Alert, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_LinkRenderer_js__WEBPACK_IMPORTED_MODULE_8__.LinkRenderer, {
      text: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("web3SolanaWalletButtons.noneAvailable", {
        solanaWalletsLink: "https://solana.com/solana-wallets"
      })),
      isExternal: true,
      sx: t => ({
        textDecoration: "underline",
        textUnderlineOffset: t.space.$1,
        color: "inherit"
      })
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
    direction: "col",
    gap: 2,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.web3SolanaWalletButtonsRoot,
    children: strategyRows.map((row, rowIndex) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Grid, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.web3SolanaWalletButtons,
      gap: 2,
      sx: t => ({
        justifyContent: "center",
        [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_12__.mqu.sm]: {
          gridTemplateColumns: shouldForceSingleColumnOnMobile ? "repeat(1, minmax(0, 1fr))" : void 0
        },
        gridTemplateColumns: installedWallets.length < 1 ? `repeat(1, minmax(0, 1fr))` : `repeat(${row.length}, ${rowIndex === 0 ? `minmax(0, 1fr)` : `minmax(0, calc((100% - (${strategyRowOneLength} - 1) * ${t.sizes.$2}) / ${strategyRowOneLength}))`})`
      }),
      children: row.map(w => {
        const label = installedWallets.length === SOCIAL_BUTTON_PRE_TEXT_THRESHOLD ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("web3SolanaWalletButtons.continue", {
          walletName: w.name
        }) : w.name;
        const imageOrInitial = w.icon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Image, {
          elementDescriptor: [_customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.walletIcon, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.web3SolanaWalletButtonsWalletInitialIcon],
          isDisabled: card.isLoading,
          isLoading: card.loadingMetadata === w.name,
          src: w.icon,
          alt: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_9__.localizationKeys)("web3SolanaWalletButtons.connect", {
            walletName: w.name
          })),
          sx: theme => ({
            width: theme.sizes.$4,
            height: "auto",
            maxWidth: "100%"
          })
        }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_common_WalletInitialIcon_js__WEBPACK_IMPORTED_MODULE_13__.WalletInitialIcon, {
          value: w.name,
          isDisabled: card.isLoading,
          id: w.name
        });
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(ButtonElement, {
          id: w.name,
          onClick: startWeb3AuthFlow(w.name),
          isLoading: card.loadingMetadata === w.name,
          isDisabled: card.isLoading,
          label: t(label),
          icon: imageOrInitial
        }, w.name);
      })
    }, row.map(r => {
      return r.name;
    }).join("-")))
  });
};
const WalletButtonIcon = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    icon,
    label,
    id,
    ...rest
  } = props;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Button, {
    ref,
    "aria-label": label,
    textVariant: "buttonLarge",
    variant: "outline",
    colorScheme: "neutral",
    hoverAsFocus: true,
    sx: t => ({
      minHeight: t.sizes.$8,
      width: "100%"
    }),
    ...rest,
    children: icon
  });
});
const WalletButtonBlock = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((props, ref) => {
  const {
    id,
    icon,
    isLoading,
    label,
    ...rest
  } = props;
  const isIconElement = (0,react__WEBPACK_IMPORTED_MODULE_0__.isValidElement)(icon);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.SimpleButton, {
    variant: "outline",
    block: true,
    isLoading,
    hoverAsFocus: true,
    ref,
    ...rest,
    sx: theme => [{
      gap: theme.space.$4,
      position: "relative",
      justifyContent: "flex-start"
    }, props.sx],
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
      justify: "center",
      align: "center",
      as: "span",
      gap: 3,
      sx: {
        width: "100%",
        overflow: "hidden"
      },
      children: [(isLoading || icon) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Flex, {
        as: "span",
        center: true,
        sx: theme => ({
          flex: `0 0 ${theme.space.$4}`
        }),
        children: isLoading ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Spinner, {
          size: "sm",
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_11__.descriptors.spinner
        }) : !isIconElement && icon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Icon, {
          icon,
          sx: [theme => ({
            color: theme.colors.$neutralAlpha600,
            width: theme.sizes.$4,
            position: "absolute"
          })]
        }) : icon
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_6__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_10__.Text, {
        as: "span",
        truncate: true,
        variant: "buttonLarge",
        children: label
      })]
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/utils.js":
/*!**************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/utils.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "distributeStrategiesIntoRows": () => (/* binding */ distributeStrategiesIntoRows)
/* harmony export */ });
//#region src/elements/utils.ts
function distributeStrategiesIntoRows(strategies, maxStrategiesPerRow, lastAuthenticationStrategy) {
  if (lastAuthenticationStrategy && strategies.includes(lastAuthenticationStrategy)) {
    const remainingStrategies = strategies.filter(strategy => strategy !== lastAuthenticationStrategy);
    if (remainingStrategies.length === 0) return {
      strategyRows: [[lastAuthenticationStrategy]],
      lastAuthenticationStrategyPresent: true
    };
    const remainingRows = distributeStrategiesIntoRows(remainingStrategies, maxStrategiesPerRow, null);
    return {
      strategyRows: [[lastAuthenticationStrategy], ...remainingRows.strategyRows],
      lastAuthenticationStrategyPresent: true
    };
  }
  if (strategies.length <= maxStrategiesPerRow) return {
    strategyRows: [strategies],
    lastAuthenticationStrategyPresent: false
  };
  const numRows = Math.ceil(strategies.length / maxStrategiesPerRow);
  const strategiesPerRow = Math.ceil(strategies.length / numRows);
  const strategyRows = Array.from({
    length: numRows
  }, () => []);
  let currentArrayIndex = 0;
  for (const strategy of strategies) {
    strategyRows[currentArrayIndex].push(strategy);
    if (strategyRows[currentArrayIndex].length === strategiesPerRow) currentArrayIndex++;
  }
  return {
    strategyRows,
    lastAuthenticationStrategyPresent: false
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@wallet-standard/app/lib/esm/wallets.js":
/*!**************************************************************!*\
  !*** ./node_modules/@wallet-standard/app/lib/esm/wallets.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DEPRECATED_getWallets": () => (/* binding */ DEPRECATED_getWallets),
/* harmony export */   "getWallets": () => (/* binding */ getWallets)
/* harmony export */ });
var __classPrivateFieldGet = undefined && undefined.__classPrivateFieldGet || function (receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
};
var __classPrivateFieldSet = undefined && undefined.__classPrivateFieldSet || function (receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
};
var _AppReadyEvent_detail;
let wallets = undefined;
const registeredWalletsSet = new Set();
function addRegisteredWallet(wallet) {
  cachedWalletsArray = undefined;
  registeredWalletsSet.add(wallet);
}
function removeRegisteredWallet(wallet) {
  cachedWalletsArray = undefined;
  registeredWalletsSet.delete(wallet);
}
const listeners = {};
/**
 * Get an API for {@link Wallets.get | getting}, {@link Wallets.on | listening for}, and
 * {@link Wallets.register | registering} {@link "@wallet-standard/base".Wallet | Wallets}.
 *
 * When called for the first time --
 *
 * This dispatches a {@link "@wallet-standard/base".WindowAppReadyEvent} to notify each Wallet that the app is ready
 * to register it.
 *
 * This also adds a listener for {@link "@wallet-standard/base".WindowRegisterWalletEvent} to listen for a notification
 * from each Wallet that the Wallet is ready to be registered by the app.
 *
 * This combination of event dispatch and listener guarantees that each Wallet will be registered synchronously as soon
 * as the app is ready whether the app loads before or after each Wallet.
 *
 * @return API for getting, listening for, and registering Wallets.
 *
 * @group App
 */
function getWallets() {
  if (wallets) return wallets;
  wallets = Object.freeze({
    register,
    get,
    on
  });
  if (typeof window === 'undefined') return wallets;
  const api = Object.freeze({
    register
  });
  try {
    window.addEventListener('wallet-standard:register-wallet', _ref => {
      let {
        detail: callback
      } = _ref;
      return callback(api);
    });
  } catch (error) {
    console.error('wallet-standard:register-wallet event listener could not be added\n', error);
  }
  try {
    window.dispatchEvent(new AppReadyEvent(api));
  } catch (error) {
    console.error('wallet-standard:app-ready event could not be dispatched\n', error);
  }
  return wallets;
}
function register() {
  for (var _len = arguments.length, wallets = new Array(_len), _key = 0; _key < _len; _key++) {
    wallets[_key] = arguments[_key];
  }
  // Filter out wallets that have already been registered.
  // This prevents the same wallet from being registered twice, but it also prevents wallets from being
  // unregistered by reusing a reference to the wallet to obtain the unregister function for it.
  wallets = wallets.filter(wallet => !registeredWalletsSet.has(wallet));
  // If there are no new wallets to register, just return a no-op unregister function.
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  if (!wallets.length) return () => {};
  wallets.forEach(wallet => addRegisteredWallet(wallet));
  listeners['register']?.forEach(listener => guard(() => listener(...wallets)));
  // Return a function that unregisters the registered wallets.
  return function unregister() {
    wallets.forEach(wallet => removeRegisteredWallet(wallet));
    listeners['unregister']?.forEach(listener => guard(() => listener(...wallets)));
  };
}
let cachedWalletsArray;
function get() {
  if (!cachedWalletsArray) {
    cachedWalletsArray = [...registeredWalletsSet];
  }
  return cachedWalletsArray;
}
function on(event, listener) {
  listeners[event]?.push(listener) || (listeners[event] = [listener]);
  // Return a function that removes the event listener.
  return function off() {
    listeners[event] = listeners[event]?.filter(existingListener => listener !== existingListener);
  };
}
function guard(callback) {
  try {
    callback();
  } catch (error) {
    console.error(error);
  }
}
class AppReadyEvent extends Event {
  get detail() {
    return __classPrivateFieldGet(this, _AppReadyEvent_detail, "f");
  }
  get type() {
    return 'wallet-standard:app-ready';
  }
  constructor(api) {
    super('wallet-standard:app-ready', {
      bubbles: false,
      cancelable: false,
      composed: false
    });
    _AppReadyEvent_detail.set(this, void 0);
    __classPrivateFieldSet(this, _AppReadyEvent_detail, api, "f");
  }
  /** @deprecated */
  preventDefault() {
    throw new Error('preventDefault cannot be called');
  }
  /** @deprecated */
  stopImmediatePropagation() {
    throw new Error('stopImmediatePropagation cannot be called');
  }
  /** @deprecated */
  stopPropagation() {
    throw new Error('stopPropagation cannot be called');
  }
}
_AppReadyEvent_detail = new WeakMap();
/**
 * @deprecated Use {@link getWallets} instead.
 *
 * @group Deprecated
 */
function DEPRECATED_getWallets() {
  if (wallets) return wallets;
  wallets = getWallets();
  if (typeof window === 'undefined') return wallets;
  const callbacks = window.navigator.wallets || [];
  if (!Array.isArray(callbacks)) {
    console.error('window.navigator.wallets is not an array');
    return wallets;
  }
  const {
    register
  } = wallets;
  const push = function () {
    for (var _len2 = arguments.length, callbacks = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
      callbacks[_key2] = arguments[_key2];
    }
    return callbacks.forEach(callback => guard(() => callback({
      register
    })));
  };
  try {
    Object.defineProperty(window.navigator, 'wallets', {
      value: Object.freeze({
        push
      })
    });
  } catch (error) {
    console.error('window.navigator.wallets could not be set');
    return wallets;
  }
  push(...callbacks);
  return wallets;
}

/***/ })

}]);
//# sourceMappingURL=web3-solana-wallet-buttons.chunk.js.map