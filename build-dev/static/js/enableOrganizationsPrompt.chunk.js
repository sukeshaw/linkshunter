"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["enableOrganizationsPrompt"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/EnableOrganizationsPrompt/index.js":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/EnableOrganizationsPrompt/index.js ***!
  \*****************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EnableOrganizationsPrompt": () => (/* binding */ EnableOrganizationsPrompt)
/* harmony export */ });
/* harmony import */ var _contexts_OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../contexts/OptionsContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/OptionsContext.js");
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Modal_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../elements/Modal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js");
/* harmony import */ var _elements_Portal_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../elements/Portal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/shared.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-react.browser.esm.js");












//#region src/components/devPrompts/EnableOrganizationsPrompt/index.tsx
const organizationsDashboardUrl = "https://dashboard.clerk.com/~/organizations-settings";
const EnableOrganizationsPromptInternal = _ref => {
  let {
    caller,
    onSuccess,
    onClose
  } = _ref;
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isEnabled, setIsEnabled] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [defaultOrganizationName, setDefaultOrganizationName] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const [allowPersonalAccount, setAllowPersonalAccount] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const initialFocusRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const environment = (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
  const radioGroupLabelId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const options = (0,_contexts_OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__.useOptions)();
  const claimUrl = options.__internal_keyless_claimKeylessApplicationUrl;
  const copyKeysUrl = options.__internal_keyless_copyInstanceKeysUrl;
  const isKeyless = Boolean(claimUrl) && Boolean(copyKeysUrl);
  const isClaimed = environment.authConfig.claimedAt !== null;
  const showKeylessClaimPath = isEnabled && isKeyless && !isClaimed;
  const isComponent = !caller.startsWith("use");
  const hasPersonalAccountsEnabled = typeof environment?.organizationSettings.forceOrganizationSelection !== "undefined";
  const handleEnableOrganizations = () => {
    setIsLoading(true);
    const params = {
      enable_organizations: true
    };
    if (hasPersonalAccountsEnabled) params.organization_allow_personal_accounts = allowPersonalAccount;
    environment.__internal_enableEnvironmentSetting(params).then(async () => {
      setDefaultOrganizationName((await clerk.user?.getOrganizationMemberships())?.data[0]?.organization.name ?? null);
      setIsEnabled(true);
      setIsLoading(false);
    }).catch(() => {
      setIsLoading(false);
    });
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Portal_js__WEBPACK_IMPORTED_MODULE_5__.Portal, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Modal_js__WEBPACK_IMPORTED_MODULE_6__.Modal, {
      canCloseModal: false,
      containerSx: () => ({
        alignItems: "center"
      }),
      initialFocusRef,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_shared_js__WEBPACK_IMPORTED_MODULE_7__.PromptContainer, {
        sx: () => ({
          display: "flex",
          flexDirection: "column",
          width: "30rem",
          maxWidth: "calc(100vw - 2rem)"
        }),
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          direction: "col",
          sx: t => ({
            padding: `${t.sizes.$4} ${t.sizes.$6}`,
            paddingBottom: t.sizes.$4,
            gap: t.sizes.$2
          }),
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
            as: "header",
            align: "center",
            sx: t => ({
              gap: t.sizes.$2
            }),
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CoinFlip, {
              isEnabled
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("h1", {
              css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
                    color: white;
                    font-size: 0.875rem;
                    font-weight: 500;
                    outline: none;
                  `],
              tabIndex: -1,
              ref: initialFocusRef,
              children: isEnabled ? "Organizations feature enabled" : "Organizations feature required"
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
            direction: "col",
            align: "start",
            sx: t => ({
              gap: t.sizes.$0x5
            }),
            children: isEnabled ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("p", {
              css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
                      color: #b4b4b4;
                      font-size: 0.8125rem;
                      font-weight: 400;
                      line-height: 1.3;
                    `],
              children: [showKeylessClaimPath ? defaultOrganizationName ? `Organizations are now enabled and a default organization named "${defaultOrganizationName}" was created. Claim your application to save this configuration and access the full dashboard.` : "Organizations are now enabled! Claim your application to save this configuration and access the full dashboard." : clerk.user && defaultOrganizationName ? `The Organizations feature has been enabled for your application. A default organization named "${defaultOrganizationName}" was created automatically. You can manage or rename it in your` : `The Organizations feature has been enabled for your application. You can manage it in your`, !showKeylessClaimPath && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
                children: [" ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Link, {
                  href: organizationsDashboardUrl,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  children: "dashboard"
                }), "."]
              })]
            }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("p", {
                id: radioGroupLabelId,
                css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
                        color: #b4b4b4;
                        font-size: 0.8125rem;
                        font-weight: 400;
                        line-height: 1.23;
                      `],
                children: ["Enable Organizations to use", " ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("code", {
                  css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
                          font-size: 0.75rem;
                          color: white;
                          font-family: monospace;
                          line-height: 1.23;
                        `],
                  children: isComponent ? `<${caller} />` : caller
                }), " "]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Link, {
                href: "https://clerk.com/docs/guides/organizations/overview",
                target: "_blank",
                rel: "noopener noreferrer",
                children: "Learn more"
              })]
            })
          }), hasPersonalAccountsEnabled && !isEnabled && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
            sx: t => ({
              marginTop: t.sizes.$2
            }),
            direction: "col",
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(RadioGroup, {
              value: allowPersonalAccount ? "optional" : "required",
              onChange: value => setAllowPersonalAccount(value === "optional"),
              labelledBy: radioGroupLabelId,
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RadioGroupItem, {
                value: "required",
                label: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
                  wrap: "wrap",
                  sx: t => ({
                    columnGap: t.sizes.$2,
                    rowGap: t.sizes.$1
                  }),
                  children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                    children: "Membership required"
                  }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PromptBadge, {
                    children: "Standard"
                  })]
                }),
                description: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
                  children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                    className: "block",
                    children: "Users need to belong to at least one organization."
                  }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
                    children: "Common for most B2B SaaS applications"
                  })]
                })
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RadioGroupItem, {
                value: "optional",
                label: "Membership optional",
                description: "Users can work outside of an organization with a personal account"
              })]
            })
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
          css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              height: 1px;
              display: block;
              width: calc(100% - 2px);
              margin-inline: auto;
              background-color: #151515;
              box-shadow: 0px 1px 0px 0px #424242;
            `
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
          justify: "center",
          sx: t => ({
            padding: `${t.sizes.$4} ${t.sizes.$6}`,
            gap: t.sizes.$3,
            justifyContent: "flex-end"
          }),
          children: isEnabled ? showKeylessClaimPath ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PromptButton, {
              variant: "outline",
              onClick: () => {
                onSuccess?.();
              },
              children: clerk.user ? "Continue" : "I’ll do it later"
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Link, {
              href: claimUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              onClick: e => {
                if (claimUrl) {
                  const url = new URL(claimUrl);
                  url.searchParams.append("return_url", window.location.href);
                  e.currentTarget.href = url.href;
                }
                clerk.__internal_closeEnableOrganizationsPrompt?.();
              },
              css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
                      ${baseButtonStyles}
                      ${buttonSolidStyles}
                      color: #fde047;
                      text-decoration: none;
                    `,
              children: "Claim your application"
            })]
          }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PromptButton, {
            variant: "solid",
            onClick: () => {
              if (!clerk.user) {
                clerk.redirectToSignIn();
                clerk.__internal_closeEnableOrganizationsPrompt?.();
              } else onSuccess?.();
            },
            children: clerk.user ? "Continue" : "Sign in to continue"
          }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PromptButton, {
              variant: "outline",
              onClick: () => {
                clerk?.__internal_closeEnableOrganizationsPrompt?.();
                onClose?.();
              },
              children: "I'll remove it myself"
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(PromptButton, {
              variant: "solid",
              onClick: handleEnableOrganizations,
              disabled: isLoading,
              children: "Enable Organizations"
            })]
          })
        })]
      })
    })
  });
};
/**
* A prompt that allows the user to enable the Organizations feature for their development instance
* @internal
*/
const EnableOrganizationsPrompt = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_10__.InternalThemeProvider, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(EnableOrganizationsPromptInternal, {
      ...props
    })
  });
};
const baseButtonStyles = _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
  ${_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 1.75rem;
  padding: 0.375rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12px;
  color: white;
  text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.32);
  white-space: nowrap;
  user-select: none;
  color: white;
  outline: none;

  &:not(:disabled) {
    transition: 120ms ease-in-out;
    transition-property: background-color, border-color, box-shadow, color;
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  &:focus-visible:not(:disabled) {
    outline: 2px solid white;
    outline-offset: 2px;
  }
`;
const buttonSolidStyles = _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30.5%, rgba(0, 0, 0, 0.05) 100%), #454545;
  box-shadow:
    0 0 3px 0 rgba(253, 224, 71, 0) inset,
    0 0 0 1px rgba(255, 255, 255, 0.04) inset,
    0 1px 0 0 rgba(255, 255, 255, 0.04) inset,
    0 0 0 1px rgba(0, 0, 0, 0.12),
    0 1.5px 2px 0 rgba(0, 0, 0, 0.48);

  &:hover:not(:disabled) {
    background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30.5%, rgba(0, 0, 0, 0.15) 100%), #5f5f5f;
    box-shadow:
      0 0 3px 0 rgba(253, 224, 71, 0) inset,
      0 0 0 1px rgba(255, 255, 255, 0.04) inset,
      0 1px 0 0 rgba(255, 255, 255, 0.04) inset,
      0 0 0 1px rgba(0, 0, 0, 0.12),
      0 1.5px 2px 0 rgba(0, 0, 0, 0.48);
  }
`;
const buttonVariantStyles = {
  solid: buttonSolidStyles,
  outline: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
  border: 1px solid rgba(118, 118, 132, 0.25);
  background: rgba(69, 69, 69, 0.1);

  &:hover:not(:disabled) {
    border-color: rgba(118, 118, 132, 0.5);
  }
`
};
const PromptButton = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_ref2, ref) => {
  let {
    variant = "solid",
    ...props
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
    ref,
    type: "button",
    css: [baseButtonStyles, buttonVariantStyles[variant]],
    ...props
  });
});
const PromptBadge = _ref3 => {
  let {
    children
  } = _ref3;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
    css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
        ${_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles};
        display: inline-flex;
        align-items: center;
        padding: 0.125rem 0.375rem;
        border-radius: 0.25rem;
        font-size: 0.6875rem;
        font-weight: 500;
        line-height: 1.23;
        background-color: #ebebeb;
        color: #2b2b34;
        white-space: nowrap;
      `,
    children
  });
};
const [RadioGroupContext, useRadioGroup] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("RadioGroupContext");
const RadioGroup = _ref4 => {
  let {
    value,
    onChange,
    children,
    labelledBy
  } = _ref4;
  const name = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const contextValue = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: {
      name,
      value,
      onChange
    }
  }), [name, value, onChange]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(RadioGroupContext.Provider, {
    value: contextValue,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
      role: "radiogroup",
      direction: "col",
      gap: 3,
      "aria-orientation": "vertical",
      "aria-labelledby": labelledBy,
      children
    })
  });
};
const RADIO_INDICATOR_SIZE = "1rem";
const RADIO_GAP = "0.5rem";
const RadioGroupItem = _ref5 => {
  let {
    value,
    label,
    description
  } = _ref5;
  const {
    name,
    value: selectedValue,
    onChange
  } = useRadioGroup();
  const descriptionId = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const checked = value === selectedValue;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
    direction: "col",
    gap: 1,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("label", {
      css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
          ${_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles};
          display: flex;
          align-items: flex-start;
          gap: ${RADIO_GAP};
          cursor: pointer;
          user-select: none;

          &:has(input:focus-visible) > span:first-of-type {
            outline: 2px solid white;
            outline-offset: 2px;
          }

          &:hover:has(input:not(:checked)) > span:first-of-type {
            background-color: rgba(255, 255, 255, 0.08);
          }

          &:hover:has(input:checked) > span:first-of-type {
            background-color: rgba(108, 71, 255, 0.8);
            background-color: color-mix(in srgb, #6c47ff 80%, transparent);
          }
        `,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("input", {
        type: "radio",
        name,
        value,
        checked,
        onChange: () => onChange(value),
        "aria-describedby": description ? descriptionId : void 0,
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
            ${_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles};
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border-width: 0;
          `
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        "aria-hidden": "true",
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
            ${_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles};
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: ${RADIO_INDICATOR_SIZE};
            height: ${RADIO_INDICATOR_SIZE};
            margin-top: 0.125rem;
            flex-shrink: 0;
            border-radius: 50%;
            border: 1px solid rgba(255, 255, 255, 0.3);
            background-color: transparent;
            transition: 120ms ease-in-out;
            transition-property: border-color, background-color, box-shadow;

            ${checked && _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              border-width: 2px;
              border-color: #6c47ff;
              background-color: #6c47ff;
              background-color: color-mix(in srgb, #6c47ff 100%, transparent);
              box-shadow: 0 0 0 2px rgba(108, 71, 255, 0.2);
            `}

            &::after {
              content: '';
              position: absolute;
              width: 0.375rem;
              height: 0.375rem;
              border-radius: 50%;
              background-color: white;
              opacity: ${checked ? 1 : 0};
              transform: scale(${checked ? 1 : 0});
              transition: 120ms ease-in-out;
              transition-property: opacity, transform;
            }
          `
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              font-size: 0.875rem;
              font-weight: 500;
              line-height: 1.25;
              color: white;
            `],
        children: label
      })]
    }), description && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
      id: descriptionId,
      css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              padding-inline-start: calc(${RADIO_INDICATOR_SIZE} + ${RADIO_GAP});
              font-size: 0.75rem;
              line-height: 1.33;
              color: #c3c3c6;
              text-wrap: pretty;
            `],
      children: description
    })]
  });
};
const Link = (0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)((_ref6, ref) => {
  let {
    children,
    css: cssProp,
    ...props
  } = _ref6;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
    ref,
    ...props,
    css: [_shared_js__WEBPACK_IMPORTED_MODULE_7__.basePromptElementStyles, _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
            color: #a8a8ff;
            font-size: inherit;
            font-weight: 500;
            line-height: 1.3;
            font-size: 0.8125rem;
            min-width: 0;
          `, cssProp],
    children
  });
});
const CoinFlip = _ref7 => {
  let {
    isEnabled
  } = _ref7;
  const [rotation, setRotation] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect)(() => {
    if (isEnabled) {
      setRotation(r => r === 0 ? 180 : 0);
      return;
    }
    const interval = setInterval(() => {
      setRotation(r => r === 0 ? 180 : 0);
    }, 2e3);
    return () => clearInterval(interval);
  }, [isEnabled]);
  let frontFaceType = "idle";
  let backFaceType = "warning";
  if (isEnabled) if (rotation === 0) {
    frontFaceType = "success";
    backFaceType = "warning";
  } else {
    backFaceType = "success";
    frontFaceType = "idle";
  }
  const renderContent = type => {
    switch (type) {
      case "idle":
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_7__.ClerkLogoIcon, {});
      case "success":
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_shared_js__WEBPACK_IMPORTED_MODULE_7__.PromptSuccessIcon, {
          css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              width: 1.25rem;
              height: 1.25rem;
            `
        });
      case "warning":
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("svg", {
          css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
              width: 1.25rem;
              height: 1.25rem;
            `,
          viewBox: "0 0 20 20",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            opacity: "0.2",
            d: "M17.25 10C17.25 14.0041 14.0041 17.25 10 17.25C5.99594 17.25 2.75 14.0041 2.75 10C2.75 5.99594 5.99594 2.75 10 2.75C14.0041 2.75 17.25 5.99594 17.25 10Z",
            fill: "#EAB308"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M10 3.5C6.41015 3.5 3.5 6.41015 3.5 10C3.5 13.5899 6.41015 16.5 10 16.5C13.5899 16.5 16.5 13.5899 16.5 10C16.5 6.41015 13.5899 3.5 10 3.5ZM2 10C2 5.58172 5.58172 2 10 2C14.4183 2 18 5.58172 18 10C18 14.4183 14.4183 18 10 18C5.58172 18 2 14.4183 2 10Z",
            fill: "#EAB308"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M10 6C10.5523 6 11 6.44772 11 7V9C11 9.55228 10.5523 10 10 10C9.44772 10 9 9.55228 9 9V7C9 6.44772 9.44772 6 10 6Z",
            fill: "#EAB308"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
            fillRule: "evenodd",
            clipRule: "evenodd",
            d: "M10 12C10.5523 12 11 12.4477 11 13V13.01C11 13.5623 10.5523 14.01 10 14.01C9.44772 14.01 9 13.5623 9 13.01V13C9 12.4477 9.44772 12 10 12Z",
            fill: "#EAB308"
          })]
        });
    }
  };
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
    css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
        perspective: 1000px;
        width: 1.25rem;
        height: 1.25rem;
      `,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
      css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.6s ease-in-out;
          transform: rotateY(${rotation}deg);

          @media (prefers-reduced-motion: reduce) {
            transition: none;
          }
        `,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        "aria-hidden": true,
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            -webkit-font-smoothing: antialiased;
            transform: rotateY(0deg);
          `,
        children: renderContent(frontFaceType)
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        "aria-hidden": true,
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_9__.css`
            position: absolute;
            width: 100%;
            height: 100%;
            backface-visibility: hidden;
            transform: rotateY(180deg);
            display: flex;
            align-items: center;
            justify-content: center;
            -webkit-font-smoothing: antialiased;
          `,
        children: renderContent(backFaceType)
      })]
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/shared.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/shared.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ClerkLogoIcon": () => (/* binding */ ClerkLogoIcon),
/* harmony export */   "PromptContainer": () => (/* binding */ PromptContainer),
/* harmony export */   "PromptSuccessIcon": () => (/* binding */ PromptSuccessIcon),
/* harmony export */   "basePromptElementStyles": () => (/* binding */ basePromptElementStyles),
/* harmony export */   "handleDashboardUrlParsing": () => (/* binding */ handleDashboardUrlParsing)
/* harmony export */ });
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-react.browser.esm.js");




//#region src/components/devPrompts/shared.tsx
/**
* A container for prompt components
* @internal
*/
function PromptContainer(_ref) {
  let {
    children,
    sx,
    ...props
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Flex, {
    sx: t => [{
      borderRadius: "1.25rem",
      fontFamily: t.fonts.$main,
      background: "linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0) 100%), #1f1f1f",
      boxShadow: "0px 0px 0px 0.5px #2F3037 inset, 0px 1px 0px 0px rgba(255, 255, 255, 0.08) inset, 0px 0px 0.8px 0.8px rgba(255, 255, 255, 0.20) inset, 0px 0px 0px 0px rgba(255, 255, 255, 0.72), 0px 16px 36px -6px rgba(0, 0, 0, 0.36), 0px 6px 16px -2px rgba(0, 0, 0, 0.20);"
    }, sx],
    ...props,
    children
  });
}
/**
* @internal
*/
const basePromptElementStyles = _emotion_react__WEBPACK_IMPORTED_MODULE_2__.css`
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  background: none;
  border: none;
  line-height: 1.5;
  font-family:
    -apple-system,
    BlinkMacSystemFont,
    avenir next,
    avenir,
    segoe ui,
    helvetica neue,
    helvetica,
    Cantarell,
    Ubuntu,
    roboto,
    noto,
    arial,
    sans-serif;
  text-decoration: none;
`;
function PromptSuccessIcon(props) {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("svg", {
    ...props,
    viewBox: "0 0 16 17",
    fill: "none",
    "aria-hidden": true,
    xmlns: "http://www.w3.org/2000/svg",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("g", {
      opacity: "0.88",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: "M13.8002 8.20039C13.8002 8.96206 13.6502 9.71627 13.3587 10.42C13.0672 11.1236 12.64 11.763 12.1014 12.3016C11.5628 12.8402 10.9234 13.2674 10.2198 13.5589C9.51607 13.8504 8.76186 14.0004 8.0002 14.0004C7.23853 14.0004 6.48432 13.8504 5.78063 13.5589C5.07694 13.2674 4.43756 12.8402 3.89898 12.3016C3.3604 11.763 2.93317 11.1236 2.64169 10.42C2.35022 9.71627 2.2002 8.96206 2.2002 8.20039C2.2002 6.66214 2.81126 5.18688 3.89898 4.09917C4.98669 3.01146 6.46194 2.40039 8.0002 2.40039C9.53845 2.40039 11.0137 3.01146 12.1014 4.09917C13.1891 5.18688 13.8002 6.66214 13.8002 8.20039Z",
        fill: "#22C543",
        fillOpacity: "0.16"
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: "M6.06686 8.68372L7.51686 10.1337L9.93353 6.75039M13.8002 8.20039C13.8002 8.96206 13.6502 9.71627 13.3587 10.42C13.0672 11.1236 12.64 11.763 12.1014 12.3016C11.5628 12.8402 10.9234 13.2674 10.2198 13.5589C9.51607 13.8504 8.76186 14.0004 8.0002 14.0004C7.23853 14.0004 6.48432 13.8504 5.78063 13.5589C5.07694 13.2674 4.43756 12.8402 3.89898 12.3016C3.3604 11.763 2.93317 11.1236 2.64169 10.42C2.35022 9.71627 2.2002 8.96206 2.2002 8.20039C2.2002 6.66214 2.81126 5.18688 3.89898 4.09917C4.98669 3.01146 6.46194 2.40039 8.0002 2.40039C9.53845 2.40039 11.0137 3.01146 12.1014 4.09917C13.1891 5.18688 13.8002 6.66214 13.8002 8.20039Z",
        stroke: "#22C543",
        strokeWidth: "1.2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })]
    })
  });
}
function handleDashboardUrlParsing(url) {
  const match = new URL(url).href.match(/^https?:\/\/(.*?)\/apps\/app_(.+?)\/instances\/ins_(.+?)(?:\/.*)?$/);
  if (!match) throw new Error("Invalid value Dashboard URL structure");
  return {
    baseDomain: `https://${match[1]}`,
    appId: `app_${match[2]}`,
    instanceId: `ins_${match[3]}`
  };
}
/**
* @internal
*/
function ClerkLogoIcon() {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
    width: "1rem",
    height: "1.25rem",
    viewBox: "0 0 16 20",
    fill: "none",
    "aria-hidden": true,
    xmlns: "http://www.w3.org/2000/svg",
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("g", {
      filter: "url(#filter0_i_438_501)",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: "M10.4766 9.99979C10.4766 11.3774 9.35978 12.4942 7.98215 12.4942C6.60452 12.4942 5.48773 11.3774 5.48773 9.99979C5.48773 8.62216 6.60452 7.50537 7.98215 7.50537C9.35978 7.50537 10.4766 8.62216 10.4766 9.99979Z",
        fill: "#BBBBBB"
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: "M12.4176 3.36236C12.6676 3.52972 12.6889 3.88187 12.4762 4.09457L10.6548 5.91595C10.4897 6.08107 10.2336 6.10714 10.0257 6.00071C9.41273 5.68684 8.71811 5.50976 7.98214 5.50976C5.5024 5.50976 3.49219 7.51998 3.49219 9.99972C3.49219 10.7357 3.66926 11.4303 3.98314 12.0433C4.08957 12.2511 4.06349 12.5073 3.89837 12.6724L2.07699 14.4938C1.86429 14.7065 1.51215 14.6851 1.34479 14.4352C0.495381 13.1666 0 11.641 0 9.99972C0 5.5913 3.57373 2.01758 7.98214 2.01758C9.62345 2.01758 11.1491 2.51296 12.4176 3.36236Z",
        fill: "#8F8F8F"
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("path", {
        d: "M12.4762 15.905C12.6889 16.1177 12.6675 16.4698 12.4176 16.6372C11.149 17.4866 9.62342 17.982 7.9821 17.982C6.34078 17.982 4.81516 17.4866 3.54661 16.6372C3.29666 16.4698 3.27531 16.1177 3.48801 15.905L5.30938 14.0836C5.4745 13.9185 5.73066 13.8924 5.93851 13.9988C6.55149 14.3127 7.24612 14.4898 7.9821 14.4898C8.71808 14.4898 9.4127 14.3127 10.0257 13.9988C10.2335 13.8924 10.4897 13.9185 10.6548 14.0836L12.4762 15.905Z",
        fill: "#BBBBBB"
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("defs", {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("filter", {
        id: "filter0_i_438_501",
        x: "0",
        y: "1.86758",
        width: "12.6217",
        height: "16.1144",
        filterUnits: "userSpaceOnUse",
        colorInterpolationFilters: "sRGB",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feFlood", {
          floodOpacity: "0",
          result: "BackgroundImageFix"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feBlend", {
          mode: "normal",
          in: "SourceGraphic",
          in2: "BackgroundImageFix",
          result: "shape"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feColorMatrix", {
          in: "SourceAlpha",
          type: "matrix",
          values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",
          result: "hardAlpha"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feOffset", {
          dy: "-0.15"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feGaussianBlur", {
          stdDeviation: "0.15"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feComposite", {
          in2: "hardAlpha",
          operator: "arithmetic",
          k2: "-1",
          k3: "1"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feColorMatrix", {
          type: "matrix",
          values: "0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)("feBlend", {
          mode: "normal",
          in2: "shape",
          result: "effect1_innerShadow_438_501"
        })]
      })
    })]
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js":
/*!**************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js ***!
  \**************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Modal": () => (/* binding */ Modal),
/* harmony export */   "ModalContext": () => (/* binding */ ModalContext),
/* harmony export */   "useUnsafeModalContext": () => (/* binding */ useUnsafeModalContext)
/* harmony export */ });
/* harmony import */ var _hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../hooks/usePopover.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePopover.js");
/* harmony import */ var _hooks_useScrollLock_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../hooks/useScrollLock.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useScrollLock.js");
/* harmony import */ var _styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../styledSystem/animations.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/animations.js");
/* harmony import */ var _styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../styledSystem/breakpoints.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/breakpoints.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Popover_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./Popover.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Popover.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/elements/Modal.tsx
const [ModalContext, _, useUnsafeModalContext] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("ModalContext");
const Modal = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.withFloatingTree)(props => {
  const {
    disableScrollLock,
    enableScrollLock
  } = (0,_hooks_useScrollLock_js__WEBPACK_IMPORTED_MODULE_3__.useScrollLock)();
  const {
    handleClose,
    handleOpen,
    contentSx,
    containerSx,
    canCloseModal,
    id,
    style,
    portalRoot,
    initialFocusRef
  } = props;
  const portalRootFromContext = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.usePortalRoot)();
  const overlayRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const {
    floating,
    isOpen,
    context,
    nodeId,
    toggle
  } = (0,_hooks_usePopover_js__WEBPACK_IMPORTED_MODULE_4__.usePopover)({
    defaultOpen: true,
    autoUpdate: false,
    outsidePress: e => e.target === overlayRef.current,
    canCloseModal
  });
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (!isOpen) handleClose?.();else handleOpen?.();
  }, [isOpen]);
  const modalCtx = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: canCloseModal === false ? {} : {
      toggle
    }
  }), [toggle, canCloseModal]);
  (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useSafeLayoutEffect)(() => {
    enableScrollLock();
    return () => {
      disableScrollLock();
    };
  }, []);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Popover_js__WEBPACK_IMPORTED_MODULE_6__.Popover, {
    nodeId,
    context,
    isOpen,
    outsideElementsInert: true,
    root: portalRoot ?? portalRootFromContext?.() ?? void 0,
    initialFocus: initialFocusRef,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ModalContext.Provider, {
      value: modalCtx,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Flex, {
        id,
        ref: overlayRef,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.modalBackdrop,
        style,
        sx: [t => ({
          animation: `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_9__.animations.fadeIn} 150ms ${t.transitionTiming.$common}`,
          zIndex: t.zIndices.$modal,
          backgroundColor: t.colors.$colorModalBackdrop,
          alignItems: "flex-start",
          justifyContent: "center",
          overflow: "auto",
          width: "100vw",
          height: ["100vh", "-webkit-fill-available"],
          position: "fixed",
          left: 0,
          top: 0
        }), containerSx],
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Flex, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.modalContent,
          ref: floating,
          "aria-modal": "true",
          role: "dialog",
          sx: [t => ({
            position: "relative",
            outline: 0,
            animation: `${_styledSystem_animations_js__WEBPACK_IMPORTED_MODULE_9__.animations.modalSlideAndFade} 180ms ${t.transitionTiming.$easeOut}`,
            margin: `${t.space.$16} 0`,
            [_styledSystem_breakpoints_js__WEBPACK_IMPORTED_MODULE_10__.mqu.sm]: {
              margin: `${t.space.$10} 0`
            }
          }), contentSx],
          children: props.children
        })
      })
    })
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Popover.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Popover.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Popover": () => (/* binding */ Popover)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");





//#region src/elements/Popover.tsx
const Popover = props => {
  const {
    context,
    initialFocus,
    outsideElementsInert = false,
    order = ["reference", "content"],
    modal = true,
    nodeId,
    isOpen,
    portal = true,
    root,
    children
  } = props;
  const portalRoot = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.usePortalRoot)();
  const effectiveRoot = root ?? portalRoot?.() ?? void 0;
  if (portal) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.FloatingNode, {
    id: nodeId,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.FloatingPortal, {
      root: effectiveRoot,
      children: isOpen && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.FloatingFocusManager, {
        context,
        initialFocus,
        outsideElementsInert,
        order,
        modal,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
          children
        })
      })
    })
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.FloatingNode, {
    id: nodeId,
    children: isOpen && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.FloatingFocusManager, {
      context,
      initialFocus,
      order,
      modal,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
        children
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Portal.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Portal": () => (/* binding */ Portal)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "./node_modules/react-dom/index.js");



//#region src/elements/Portal.tsx
const Portal = props => {
  const elRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(document.createElement("div"));
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    document.body.appendChild(elRef.current);
    return () => {
      document.body.removeChild(elRef.current);
    };
  }, []);
  return (0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)(props.children, elRef.current);
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CardStateProvider": () => (/* binding */ CardStateProvider),
/* harmony export */   "FlowMetadataProvider": () => (/* binding */ FlowMetadataProvider),
/* harmony export */   "useCardState": () => (/* binding */ useCardState),
/* harmony export */   "useFlowMetadata": () => (/* binding */ useFlowMetadata),
/* harmony export */   "withCardStateProvider": () => (/* binding */ withCardStateProvider),
/* harmony export */   "withFloatingTree": () => (/* binding */ withFloatingTree)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");







//#region src/elements/contexts/index.tsx
const [CardStateCtx, _useCardState] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("CardState");
const CardStateProvider = props => {
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
  const [state, setState] = react__WEBPACK_IMPORTED_MODULE_0__.useState(() => {
    const lastError = window?.Clerk?.__internal_last_error || void 0;
    return {
      status: "idle",
      metadata: void 0,
      error: translateError(lastError),
      rawError: lastError
    };
  });
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    const error = window?.Clerk?.__internal_last_error;
    if (error) setState(s => ({
      ...s,
      error: translateError(error),
      rawError: error
    }));
  }, [translateError, setState, router.currentPath]);
  const value = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: {
      state,
      setState
    }
  }), [state, setState]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CardStateCtx.Provider, {
    value,
    children: props.children
  });
};
const useCardState = () => {
  const {
    state,
    setState
  } = _useCardState();
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_2__.useLocalizations)();
  const setIdle = metadata => setState(s => ({
    ...s,
    status: "idle",
    metadata
  }));
  const setError = metadata => setState(s => ({
    ...s,
    error: translateError(metadata),
    rawError: metadata || void 0
  }));
  const setLoading = metadata => setState(s => ({
    ...s,
    status: "loading",
    metadata
  }));
  const runAsync = async (cb, metadata) => {
    setLoading(metadata);
    return (typeof cb === "function" ? cb() : cb).then(res => {
      return res;
    }).finally(() => setIdle(metadata));
  };
  return {
    setIdle,
    setError,
    setLoading,
    runAsync,
    loadingMetadata: state.status === "loading" ? state.metadata : void 0,
    error: state.error ? state.error : void 0,
    rawError: state.rawError,
    isLoading: state.status === "loading",
    isIdle: state.status === "idle",
    state
  };
};
const withCardStateProvider = Component => {
  return props => {
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(CardStateProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
        ...props
      })
    });
  };
};
const [FlowMetadataCtx, useFlowMetadata] = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.createContextAndHook)("FlowMetadata");
const FlowMetadataProvider = props => {
  const {
    flow,
    part
  } = props;
  const value = react__WEBPACK_IMPORTED_MODULE_0__.useMemo(() => ({
    value: props
  }), [flow, part]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(FlowMetadataCtx.Provider, {
    value,
    children: props.children
  });
};
const withFloatingTree = Component => {
  return props => {
    if ((0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_5__.useFloatingParentNodeId)() == null) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_floating_ui_react__WEBPACK_IMPORTED_MODULE_5__.FloatingTree, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
        ...props
      })
    });
    return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(Component, {
      ...props
    });
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePopover.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/usePopover.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "usePopover": () => (/* binding */ usePopover)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react/dist/floating-ui.react.mjs");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs");
/* harmony import */ var _floating_ui_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @floating-ui/react */ "./node_modules/@floating-ui/react-dom/dist/floating-ui.react-dom.mjs");



//#region src/hooks/usePopover.ts
const usePopover = function () {
  let props = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const {
    bubbles = false,
    shoudFlip = true,
    outsidePress,
    adjustToReferenceWidth = false,
    referenceElement,
    canCloseModal,
    role: roleOption = "dialog"
  } = props;
  const [isOpen, setIsOpen] = react__WEBPACK_IMPORTED_MODULE_0__.useState(props.defaultOpen || false);
  const nodeId = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useFloatingNodeId)();
  const {
    update,
    refs,
    strategy,
    x,
    y,
    context
  } = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useFloating)({
    open: isOpen,
    onOpenChange: setIsOpen,
    elements: {
      reference: referenceElement?.current
    },
    nodeId,
    whileElementsMounted: props.autoUpdate === false ? void 0 : _floating_ui_react__WEBPACK_IMPORTED_MODULE_2__.autoUpdate,
    placement: props.placement || "bottom-start",
    middleware: [(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.offset)(props.offset || 6), shoudFlip && (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.flip)(), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.shift)(), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_3__.size)({
      apply(_ref) {
        let {
          elements
        } = _ref;
        if (typeof adjustToReferenceWidth === "number" || adjustToReferenceWidth === true) {
          const reference = elements.reference;
          const extra = typeof adjustToReferenceWidth === "number" ? adjustToReferenceWidth : 0;
          elements.floating.style.width = reference ? `${reference.offsetWidth + extra}px` : "";
        }
      }
    })]
  });
  const {
    getReferenceProps,
    getFloatingProps
  } = (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useInteractions)([(0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useClick)(context), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useDismiss)(context, {
    enabled: canCloseModal !== false,
    bubbles,
    outsidePress
  }), (0,_floating_ui_react__WEBPACK_IMPORTED_MODULE_1__.useRole)(context, {
    role: roleOption
  })]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (props.defaultOpen) update();
  }, []);
  const toggle = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setIsOpen(o => !o), [setIsOpen]);
  const open = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setIsOpen(true), [setIsOpen]);
  const close = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setIsOpen(false), [setIsOpen]);
  return {
    reference: refs.setReference,
    floating: refs.setFloating,
    toggle,
    open,
    nodeId,
    close,
    isOpen,
    styles: {
      position: strategy,
      top: y ?? 0,
      left: x ?? 0
    },
    context,
    getReferenceProps,
    getFloatingProps
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useScrollLock.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useScrollLock.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useScrollLock": () => (/* binding */ useScrollLock)
/* harmony export */ });
//#region src/hooks/useScrollLock.ts
function getPlatform() {
  const uaData = navigator.userAgentData;
  if (uaData?.platform) return uaData.platform;
  return navigator.platform;
}
let lockCount = 0;
function enableScrollLock() {
  const isIOS = /iP(hone|ad|od)|iOS/.test(getPlatform());
  const bodyStyle = document.body.style;
  const paddingProp = Math.round(document.documentElement.getBoundingClientRect().left) + document.documentElement.scrollLeft ? "paddingLeft" : "paddingRight";
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  const scrollX = bodyStyle.left ? parseFloat(bodyStyle.left) : window.scrollX;
  const scrollY = bodyStyle.top ? parseFloat(bodyStyle.top) : window.scrollY;
  bodyStyle.overflow = "hidden";
  if (scrollbarWidth) bodyStyle[paddingProp] = `${scrollbarWidth}px`;
  if (isIOS) {
    const offsetLeft = window.visualViewport?.offsetLeft || 0;
    const offsetTop = window.visualViewport?.offsetTop || 0;
    Object.assign(bodyStyle, {
      position: "fixed",
      top: `${-(scrollY - Math.floor(offsetTop))}px`,
      left: `${-(scrollX - Math.floor(offsetLeft))}px`,
      right: "0"
    });
  }
  return () => {
    Object.assign(bodyStyle, {
      overflow: "",
      [paddingProp]: ""
    });
    if (isIOS) {
      Object.assign(bodyStyle, {
        position: "",
        top: "",
        left: "",
        right: ""
      });
      window.scrollTo(scrollX, scrollY);
    }
  };
}
let cleanup = () => {};
function useScrollLock() {
  return {
    enableScrollLock: () => {
      lockCount++;
      if (lockCount === 1) cleanup = enableScrollLock();
    },
    disableScrollLock: () => {
      lockCount--;
      if (lockCount === 0) cleanup();
    }
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js ***!
  \*******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RouteContext": () => (/* binding */ RouteContext),
/* harmony export */   "useRouter": () => (/* binding */ useRouter)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/router/RouteContext.tsx
const RouteContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(null);
RouteContext.displayName = "RouteContext";
const useRouter = () => {
  const ctx = react__WEBPACK_IMPORTED_MODULE_0__.useContext(RouteContext);
  if (!ctx) throw new Error("useRouter called while Router is null");
  return ctx;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InternalThemeProvider": () => (/* binding */ InternalThemeProvider)
/* harmony export */ });
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-element-c39617d8.browser.esm.js");





//#region src/styledSystem/InternalThemeProvider.tsx
const InternalThemeProvider = props => {
  const {
    parsedInternalTheme
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_1__.useAppearance)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.a, {
    theme: parsedInternalTheme,
    children: props.children
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=enableOrganizationsPrompt.chunk.js.map