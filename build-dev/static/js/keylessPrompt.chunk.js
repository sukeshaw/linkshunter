"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["keylessPrompt"],{

/***/ "./node_modules/@clerk/shared/dist/inert.mjs":
/*!***************************************************!*\
  !*** ./node_modules/@clerk/shared/dist/inert.mjs ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "inertProps": () => (/* binding */ inertProps)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/inert.ts
const major = parseInt(react__WEBPACK_IMPORTED_MODULE_0__.version, 10);
const isModernReact = major >= 19 || major === 0;
/**
* Returns props to spread onto an element to apply (or omit) the `inert` attribute
* correctly across React 18 and 19.
*
* Typed as `Record<string, unknown>` on purpose: React 18's types reject `inert` and
* React 19's type it as `boolean`, so an untyped spread sidesteps both type-level shapes
* regardless of which `@types/react` a consumer compiles against.
*
* @param active - Whether the element should be inert.
*/
function inertProps(active) {
  if (!active) return {};
  return {
    inert: isModernReact ? true : ""
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/index.js":
/*!*****************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/index.js ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "KeylessPrompt": () => (/* binding */ KeylessPrompt),
/* harmony export */   "getCurrentState": () => (/* binding */ getCurrentState),
/* harmony export */   "getResolvedContent": () => (/* binding */ getResolvedContent)
/* harmony export */ });
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _shared_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../shared.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/shared.js");
/* harmony import */ var _use_drag_to_corner_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./use-drag-to-corner.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-drag-to-corner.js");
/* harmony import */ var _use_revalidate_environment_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./use-revalidate-environment.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-revalidate-environment.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-react.browser.esm.js");
/* harmony import */ var _clerk_shared_inert__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/inert */ "./node_modules/@clerk/shared/dist/inert.mjs");










//#region src/components/devPrompts/KeylessPrompt/index.tsx
/**
* If we cannot reconstruct the url properly, then simply fallback to Clerk Dashboard
*/
function withLastActiveFallback(callback) {
  try {
    return callback();
  } catch {
    return "https://dashboard.clerk.com/~";
  }
}
const WIDTH_OPEN = "18rem";
const DURATION_OPEN = "220ms";
const DURATION_CLOSE = "180ms";
const EASE_BEZIER = "cubic-bezier(0.2, 0, 0, 1)";
const CSS_RESET = _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  background: none;
  border: none;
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
  font-size: 1rem;
  font-weight: 400;
  line-height: 1.5;
  text-decoration: none;
  color: inherit;
  appearance: none;
`;
function getDuration(isOpen) {
  return isOpen ? DURATION_OPEN : DURATION_CLOSE;
}
const ctaButtonStyles = _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
  ${CSS_RESET};
  margin: 0.75rem 0 0;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 1.75rem;
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.12px;
  color: #fde047;
  text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.32);
  white-space: nowrap;
  user-select: none;
  cursor: pointer;
  background: linear-gradient(180deg, rgba(0, 0, 0, 0) 30.5%, rgba(0, 0, 0, 0.05) 100%), #454545;
  box-shadow:
    0px 0px 0px 1px rgba(255, 255, 255, 0.04) inset,
    0px 1px 0px 0px rgba(255, 255, 255, 0.04) inset,
    0px 0px 0px 1px rgba(0, 0, 0, 0.12),
    0px 1.5px 2px 0px rgba(0, 0, 0, 0.48),
    0px 0px 4px 0px rgba(243, 107, 22, 0) inset;
  outline: none;
  &:hover {
    background: #4b4b4b;
    transition: background-color 120ms ease-in-out;

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }
  &:focus-visible {
    outline: 2px solid #6c47ff;
    outline-offset: 2px;
  }
`;
const CONTENT = {
  idle: {
    triggerWidth: "14.25rem",
    title: "Configure your application",
    description: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.Fragment, {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        children: "Temporary API keys are enabled so you can get started immediately."
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("ul", {
        children: ["Add SSO connections (eg. GitHub)", "Set up B2B authentication", "Enable MFA"].map(item => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("li", {
          children: item
        }, item))
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
        children: "Access the dashboard to customize auth settings and explore Clerk features."
      })]
    }),
    cta: {
      kind: "link",
      text: "Configure your application",
      href: _ref => {
        let {
          claimUrl
        } = _ref;
        return claimUrl;
      }
    }
  },
  userCreated: {
    triggerWidth: "15.75rem",
    title: "You've created your first user!",
    description: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      children: "Head to the dashboard to customize authentication settings, view user info, and explore more features."
    }),
    cta: {
      kind: "link",
      text: "Configure your application",
      href: _ref2 => {
        let {
          claimUrl
        } = _ref2;
        return claimUrl;
      }
    }
  },
  claimed: {
    triggerWidth: "14.25rem",
    title: "Missing environment keys",
    description: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("p", {
      children: "You claimed this application but haven't set keys in your environment. Get them from the Clerk Dashboard."
    }),
    cta: {
      kind: "link",
      text: "Get API keys",
      href: _ref3 => {
        let {
          claimUrl
        } = _ref3;
        return claimUrl;
      }
    }
  },
  completed: {
    triggerWidth: "10.5rem",
    title: "Your app is ready",
    description: _ref4 => {
      let {
        appName,
        instanceUrl
      } = _ref4;
      return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("p", {
        children: ["Your application", " ", /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
          href: instanceUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: appName
        }), " ", "has been configured. You may now customize your settings in the Clerk dashboard."]
      });
    },
    cta: {
      kind: "action",
      text: "Dismiss",
      onClick: onDismiss => {
        onDismiss?.().then(() => {
          window.location.reload();
        });
      }
    }
  }
};
/**
* Determines the current state based on application lifecycle flags.
* State precedence: completed -> claimed -> userCreated -> idle
*
* Note: This is a structural refactor - the actual runtime behavior for
* `claimed` and `success` is determined by environment state and props.
* Currently, `claimed` comes from `environment.authConfig.claimedAt` and
* `success` is derived from `onDismiss` prop presence + claimed state.
*/
function getCurrentState(claimed, success, isSignedIn) {
  if (success) return "completed";
  if (claimed) return "claimed";
  if (isSignedIn) return "userCreated";
  return "idle";
}
/**
* Gets resolved content from state and context.
* This is a pure function that can be easily unit tested.
*/
function getResolvedContent(state, context) {
  const content = CONTENT[state];
  const description = typeof content.description === "function" ? content.description({
    appName: context.appName,
    instanceUrl: context.instanceUrl
  }) : content.description;
  const ctaItem = content.cta;
  const cta = ctaItem.kind === "link" ? {
    kind: "link",
    text: ctaItem.text,
    href: typeof ctaItem.href === "function" ? ctaItem.href({
      claimUrl: context.claimUrl,
      instanceUrl: context.instanceUrl
    }) : ctaItem.href
  } : {
    kind: "action",
    text: ctaItem.text,
    onClick: () => ctaItem.onClick(context.onDismiss)
  };
  return {
    state,
    triggerWidth: content.triggerWidth,
    title: content.title,
    description,
    cta
  };
}
function KeylessPromptInternal(props) {
  const id = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const environment = (0,_use_revalidate_environment_js__WEBPACK_IMPORTED_MODULE_5__.useRevalidateEnvironment)();
  const {
    isDragging,
    cornerStyle,
    containerRef,
    onPointerDown,
    preventClick,
    isInitialized
  } = (0,_use_drag_to_corner_js__WEBPACK_IMPORTED_MODULE_6__.useDragToCorner)();
  const claimed = Boolean(environment.authConfig.claimedAt);
  const success = typeof props.onDismiss === "function" && claimed;
  const {
    isSignedIn
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useUser)();
  const appName = environment.displayConfig.applicationName;
  const claimUrlToDashboard = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (claimed) return props.copyKeysUrl;
    const url = new URL(props.claimUrl);
    url.searchParams.append("return_url", window.location.href);
    return url.href;
  }, [claimed, props.copyKeysUrl, props.claimUrl]);
  const instanceUrlToDashboard = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    return withLastActiveFallback(() => {
      const redirectUrlParts = (0,_shared_js__WEBPACK_IMPORTED_MODULE_7__.handleDashboardUrlParsing)(props.copyKeysUrl);
      return new URL(`${redirectUrlParts.baseDomain}/apps/${redirectUrlParts.appId}/instances/${redirectUrlParts.instanceId}/user-authentication/email-phone-username`).href;
    });
  }, [props.copyKeysUrl]);
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(true);
  const currentState = getCurrentState(claimed, success, Boolean(isSignedIn));
  const resolvedContent = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => getResolvedContent(currentState, {
    appName,
    instanceUrl: instanceUrlToDashboard,
    claimUrl: claimUrlToDashboard,
    onDismiss: props.onDismiss
  }), [currentState, appName, instanceUrlToDashboard, claimUrlToDashboard, props.onDismiss]);
  const ctaElement = resolvedContent.cta.kind === "link" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("a", {
    href: resolvedContent.cta.href,
    target: "_blank",
    rel: "noopener noreferrer",
    css: ctaButtonStyles,
    children: resolvedContent.cta.text
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("button", {
    type: "button",
    onClick: resolvedContent.cta.onClick,
    css: ctaButtonStyles,
    children: resolvedContent.cta.text
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
    ref: containerRef,
    onPointerDown: isOpen ? void 0 : onPointerDown,
    style: {
      ...cornerStyle,
      opacity: isInitialized ? void 0 : 0
    },
    "data-expanded": isOpen,
    css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
        ${CSS_RESET};
        position: fixed;
        z-index: 2147483647;
        border-radius: ${isOpen ? "0.75rem" : "2.5rem"};
        background-color: #1f1f1f;
        box-shadow:
          0px 0px 0px 0.5px #2f3037 inset,
          0px 1px 0px 0px rgba(255, 255, 255, 0.08) inset,
          0px 0px 0.8px 0.8px rgba(255, 255, 255, 0.2) inset,
          0px 0px 0px 0px rgba(255, 255, 255, 0.72),
          0px 16px 36px -6px rgba(0, 0, 0, 0.36),
          0px 6px 16px -2px rgba(0, 0, 0, 0.2);
        height: auto;
        isolation: isolate;
        transform: translateZ(0);
        backface-visibility: hidden;
        width: ${isOpen ? WIDTH_OPEN : resolvedContent.triggerWidth};
        cursor: ${isDragging ? "grabbing" : isOpen ? "default" : "grab"};
        touch-action: none;
        transition: ${isDragging ? "none" : isInitialized ? `width ${getDuration(isOpen)} ${EASE_BEZIER}, border-radius ${getDuration(isOpen)} cubic-bezier(0.2, 0, 0, 1)` : "none"};

        @media (prefers-reduced-motion: reduce) {
          transition: none;
        }
        &:has(button:focus-visible) {
          outline: 2px solid #6c47ff;
          outline-offset: 2px;
        }
        &::before {
          content: '';
          pointer-events: none;
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background-image: linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(255, 255, 255, 0) 100%);
          opacity: 0.16;
          transition: opacity ${getDuration(isOpen)} ${EASE_BEZIER};

          @media (prefers-reduced-motion: reduce) {
            transition: none;
          }
        }
        &[data-expanded='true']::before,
        &:hover::before {
          opacity: 0.2;
        }
      `,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("button", {
      type: "button",
      "aria-label": "Keyless prompt",
      "aria-controls": id,
      "aria-expanded": isOpen,
      onClick: () => {
        if (preventClick) return;
        setIsOpen(p => !p);
      },
      css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
          ${CSS_RESET};
          display: flex;
          align-items: center;
          width: 100%;
          border-radius: inherit;
          padding-inline: 0.75rem;
          gap: 0.25rem;
          height: 2.5rem;
          outline: none;
          cursor: pointer;
          user-select: none;
        `,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("svg", {
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
            width: 1rem;
            height: 1rem;
            flex-shrink: 0;
          `,
        fill: "none",
        viewBox: "0 0 128 128",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("circle", {
          cx: "64",
          cy: "64",
          r: "20",
          fill: "#fff"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          fill: "#fff",
          fillOpacity: ".4",
          d: "M99.572 10.788c1.999 1.34 2.17 4.156.468 5.858L85.424 31.262c-1.32 1.32-3.37 1.53-5.033.678A35.846 35.846 0 0 0 64 28c-19.882 0-36 16.118-36 36a35.846 35.846 0 0 0 3.94 16.391c.851 1.663.643 3.712-.678 5.033L16.646 100.04c-1.702 1.702-4.519 1.531-5.858-.468C3.974 89.399 0 77.163 0 64 0 28.654 28.654 0 64 0c13.163 0 25.399 3.974 35.572 10.788Z"
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          fill: "#fff",
          d: "M100.04 111.354c1.702 1.702 1.531 4.519-.468 5.858C89.399 124.026 77.164 128 64 128c-13.164 0-25.399-3.974-35.572-10.788-2-1.339-2.17-4.156-.468-5.858l14.615-14.616c1.322-1.32 3.37-1.53 5.033-.678A35.847 35.847 0 0 0 64 100a35.846 35.846 0 0 0 16.392-3.94c1.662-.852 3.712-.643 5.032.678l14.616 14.616Z"
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("span", {
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
            ${CSS_RESET};
            font-size: 0.875rem;
            font-weight: 500;
            color: #d9d9d9;
            white-space: nowrap;
          `,
        children: resolvedContent.title
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("svg", {
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
            width: 1rem;
            height: 1rem;
            flex-shrink: 0;
            color: #d9d9d9;
            margin-inline-start: auto;
            opacity: ${isOpen ? .5 : 0};
            transition: opacity ${getDuration(isOpen)} ease-out;

            @media (prefers-reduced-motion: reduce) {
              transition: none;
            }
            ${isOpen && _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
              button:hover & {
                opacity: 1;
              }
            `}
          `,
        viewBox: "0 0 16 16",
        fill: "none",
        "aria-hidden": "true",
        xmlns: "http://www.w3.org/2000/svg",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("path", {
          d: "M3.75 8H12.25",
          stroke: "currentColor",
          strokeWidth: "1.5",
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
      id,
      ...(0,_clerk_shared_inert__WEBPACK_IMPORTED_MODULE_2__.inertProps)(!isOpen),
      css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
          ${CSS_RESET};
          display: grid;
          grid-template-rows: ${isOpen ? "1fr" : "0fr"};
          transition: grid-template-rows ${getDuration(isOpen)} ${EASE_BEZIER};

          @media (prefers-reduced-motion: reduce) {
            transition: none;
          }
        `,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
        css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
            ${CSS_RESET};
            min-height: 0;
            overflow: hidden;
          `,
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)("div", {
          css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
              ${CSS_RESET};
              width: ${WIDTH_OPEN};
              padding-inline: 0.75rem;
              padding-block-end: 0.75rem;
              opacity: ${isOpen ? 1 : 0};
              transition: opacity ${getDuration(isOpen)} ${EASE_BEZIER};

              @media (prefers-reduced-motion: reduce) {
                transition: none;
              }
            `,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)("div", {
            css: _emotion_react__WEBPACK_IMPORTED_MODULE_3__.css`
                ${CSS_RESET};
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                & ul {
                  ${CSS_RESET};
                  list-style: disc;
                  padding-left: 1rem;
                }
                & p,
                & li {
                  ${CSS_RESET};
                  color: #b4b4b4;
                  font-size: 0.8125rem;
                  font-weight: 400;
                  line-height: 1rem;
                  text-wrap: pretty;
                }
                & a {
                  color: #fde047;
                  font-weight: 500;
                  outline: none;
                  text-decoration: underline;
                  &:focus-visible {
                    outline: 2px solid #6c47ff;
                    outline-offset: 2px;
                  }
                }
              `,
            children: resolvedContent.description
          }), ctaElement]
        })
      })
    })]
  });
}
function KeylessPrompt(props) {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_8__.InternalThemeProvider, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(KeylessPromptInternal, {
      ...props
    })
  });
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-drag-to-corner.js":
/*!******************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-drag-to-corner.js ***!
  \******************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useDragToCorner": () => (/* binding */ useDragToCorner)
/* harmony export */ });
/* harmony import */ var _hooks_useDragGesture_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../hooks/useDragGesture.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");



//#region src/components/devPrompts/KeylessPrompt/use-drag-to-corner.ts
const STORAGE_KEY = "clerk-keyless-prompt-corner";
const CORNER_OFFSET = "1.25rem";
const CORNER_OFFSET_PX = 20;
const VELOCITY_SAMPLE_INTERVAL_MS = 10;
const INERTIA_DECELERATION_RATE = .999;
const SPRING_TRANSITION = `transform 350ms cubic-bezier(0.34, 1.2, 0.64, 1)`;
const ZERO_TRANSFORM = "translate3d(0px, 0px, 0)";
const ZERO_POINT = {
  x: 0,
  y: 0
};
function getNearestCorner(projectedTranslation, corners) {
  let nearestCorner = "bottom-right";
  let minDistance = Infinity;
  for (const [corner, translation] of Object.entries(corners)) {
    const dx = projectedTranslation.x - translation.x;
    const dy = projectedTranslation.y - translation.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < minDistance) {
      minDistance = distance;
      nearestCorner = corner;
    }
  }
  return nearestCorner;
}
function getCornerStyles(corner) {
  switch (corner) {
    case "top-left":
      return {
        top: CORNER_OFFSET,
        left: CORNER_OFFSET
      };
    case "top-right":
      return {
        top: CORNER_OFFSET,
        right: CORNER_OFFSET
      };
    case "bottom-left":
      return {
        bottom: CORNER_OFFSET,
        left: CORNER_OFFSET
      };
    case "bottom-right":
      return {
        bottom: CORNER_OFFSET,
        right: CORNER_OFFSET
      };
  }
}
const VALID_CORNERS = ["top-left", "top-right", "bottom-left", "bottom-right"];
function saveCornerPreference(corner) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, corner);
  } catch {}
}
function project(initialVelocity) {
  return initialVelocity / 1e3 * INERTIA_DECELERATION_RATE / (1 - INERTIA_DECELERATION_RATE);
}
function calculateVelocity(history) {
  if (history.length < 2) return ZERO_POINT;
  const oldest = history[0];
  const latest = history[history.length - 1];
  const timeDelta = latest.timestamp - oldest.timestamp;
  if (timeDelta === 0) return ZERO_POINT;
  return {
    x: (latest.position.x - oldest.position.x) / timeDelta * 1e3,
    y: (latest.position.y - oldest.position.y) / timeDelta * 1e3
  };
}
function useDragToCorner() {
  const [corner, setCorner] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("bottom-right");
  const [isDragging, setIsDragging] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [preventClick, setPreventClick] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isInitialized, setIsInitialized] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const pendingCornerUpdate = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (typeof window === "undefined") {
      setIsInitialized(true);
      return;
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored && VALID_CORNERS.includes(stored)) setCorner(stored);
    } catch {} finally {
      setIsInitialized(true);
    }
  }, []);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const translation = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({
    x: 0,
    y: 0
  });
  const dragStartTranslation = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(ZERO_POINT);
  const lastTimestamp = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);
  const velocities = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]);
  const dragStartDimensions = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const setTranslation = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(position => {
    if (!containerRef.current) return;
    translation.current = position;
    containerRef.current.style.transform = `translate3d(${position.x}px, ${position.y}px, 0)`;
  }, []);
  const getCorners = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    const container = containerRef.current;
    if (!container) return {
      "top-left": ZERO_POINT,
      "top-right": ZERO_POINT,
      "bottom-left": ZERO_POINT,
      "bottom-right": ZERO_POINT
    };
    const triggerWidth = dragStartDimensions.current?.width ?? container.offsetWidth ?? 0;
    const triggerHeight = dragStartDimensions.current?.height ?? container.offsetHeight ?? 0;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    function getAbsolutePosition(c) {
      const isRight = c.includes("right");
      const isBottom = c.includes("bottom");
      return {
        x: isRight ? window.innerWidth - scrollbarWidth - CORNER_OFFSET_PX - triggerWidth : CORNER_OFFSET_PX,
        y: isBottom ? window.innerHeight - CORNER_OFFSET_PX - triggerHeight : CORNER_OFFSET_PX
      };
    }
    const base = getAbsolutePosition(corner);
    function toRelative(c) {
      const pos = getAbsolutePosition(c);
      return {
        x: pos.x - base.x,
        y: pos.y - base.y
      };
    }
    return {
      "top-left": toRelative("top-left"),
      "top-right": toRelative("top-right"),
      "bottom-left": toRelative("bottom-left"),
      "bottom-right": toRelative("bottom-right")
    };
  }, [corner]);
  const animate = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(cornerTranslation => {
    const el = containerRef.current;
    if (!el) return;
    const dx = cornerTranslation.translation.x - translation.current.x;
    const dy = cornerTranslation.translation.y - translation.current.y;
    if (Math.sqrt(dx * dx + dy * dy) < .5) {
      saveCornerPreference(cornerTranslation.corner);
      translation.current = ZERO_POINT;
      el.style.transition = "";
      el.style.transform = ZERO_TRANSFORM;
      setPreventClick(false);
      return;
    }
    const handleAnimationEnd = e => {
      if (e.propertyName !== "transform") return;
      el.removeEventListener("transitionend", handleAnimationEnd);
      saveCornerPreference(cornerTranslation.corner);
      if (cornerTranslation.corner === corner) {
        translation.current = ZERO_POINT;
        el.style.transition = "";
        el.style.transform = ZERO_TRANSFORM;
        setPreventClick(false);
      } else {
        pendingCornerUpdate.current = cornerTranslation.corner;
        setCorner(cornerTranslation.corner);
      }
    };
    el.style.transition = SPRING_TRANSITION;
    el.addEventListener("transitionend", handleAnimationEnd);
    setTranslation(cornerTranslation.translation);
  }, [setTranslation, corner]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect)(() => {
    if (pendingCornerUpdate.current === corner) {
      const el = containerRef.current;
      if (el) {
        translation.current = ZERO_POINT;
        el.style.transition = "";
        el.style.transform = ZERO_TRANSFORM;
        setPreventClick(false);
        pendingCornerUpdate.current = null;
      }
    }
  }, [corner]);
  const onPointerDown = (0,_hooks_useDragGesture_js__WEBPACK_IMPORTED_MODULE_1__.useDragGesture)({
    onDragStart: () => {
      const container = containerRef.current;
      if (!container) return;
      dragStartDimensions.current = {
        width: container.offsetWidth,
        height: container.offsetHeight
      };
      dragStartTranslation.current = translation.current;
      velocities.current = [];
      lastTimestamp.current = Date.now();
      container.style.transition = "none";
      setIsDragging(true);
    },
    onDrag: offset => {
      const position = {
        x: dragStartTranslation.current.x + offset.x,
        y: dragStartTranslation.current.y + offset.y
      };
      setTranslation(position);
      const now = Date.now();
      if (now - lastTimestamp.current >= VELOCITY_SAMPLE_INTERVAL_MS) {
        velocities.current = [...velocities.current.slice(-4), {
          position,
          timestamp: now
        }];
        lastTimestamp.current = now;
      }
    },
    onDragCancel: () => {
      velocities.current = [];
      dragStartDimensions.current = null;
      setIsDragging(false);
      if (containerRef.current) containerRef.current.style.transition = "";
    },
    onDragEnd: () => {
      const velocity = calculateVelocity(velocities.current);
      const allCorners = getCorners();
      velocities.current = [];
      dragStartDimensions.current = null;
      setIsDragging(false);
      const newCorner = getNearestCorner({
        x: translation.current.x + project(velocity.x),
        y: translation.current.y + project(velocity.y)
      }, allCorners);
      setPreventClick(true);
      animate({
        corner: newCorner,
        translation: allCorners[newCorner]
      });
    }
  });
  return {
    corner,
    isDragging,
    cornerStyle: getCornerStyles(corner),
    containerRef,
    onPointerDown,
    preventClick,
    isInitialized
  };
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-revalidate-environment.js":
/*!**************************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/devPrompts/KeylessPrompt/use-revalidate-environment.js ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useRevalidateEnvironment": () => (/* binding */ useRevalidateEnvironment)
/* harmony export */ });
/* harmony import */ var _contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../contexts/EnvironmentContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/EnvironmentContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");




//#region src/components/devPrompts/KeylessPrompt/use-revalidate-environment.ts
const THROTTLE_DURATION_MS = 10 * 1e3;
/**
* Revalidates environment on focus, highly optimized for Keyless mode.
* Attention: this is not a generic solution, and should not be used for revalidating environment inside UI components that are end-user facing (e.g. SignIn)
*/
function useRevalidateEnvironment() {
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const lastTouchTimestamp = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);
  const [, forceUpdate] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useReducer)(v => v + 1, 0);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    lastTouchTimestamp.current = Date.now();
    const controller = new AbortController();
    window.addEventListener("focus", async () => {
      const environment = clerk.__internal_environment;
      if (!environment) return;
      if (environment.authConfig.claimedAt !== null) return controller.abort();
      if (Date.now() < lastTouchTimestamp.current + THROTTLE_DURATION_MS) return;
      if (document.visibilityState !== "visible") return;
      const maxRetries = 2;
      for (let i = 0; i < maxRetries; i++) {
        const {
          authConfig: {
            claimedAt
          }
        } = await environment.fetch();
        lastTouchTimestamp.current = Date.now();
        if (claimedAt !== null) {
          forceUpdate();
          break;
        }
      }
    }, {
      signal: controller.signal
    });
    return () => {
      controller.abort();
    };
  }, []);
  return (0,_contexts_EnvironmentContext_js__WEBPACK_IMPORTED_MODULE_2__.useEnvironment)();
}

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useDragGesture.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useDragGesture": () => (/* binding */ useDragGesture)
/* harmony export */ });
/* harmony import */ var _clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/utils */ "./node_modules/@clerk/shared/dist/utils/index.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");



//#region src/hooks/useDragGesture.ts
const DRAG_THRESHOLD = 5;
let activeDrags = 0;
let originalSelection;
const useDragGesture = _ref => {
  let {
    onDragStart,
    onDrag,
    onDragEnd,
    onDragCancel
  } = _ref;
  const endGesture = (0,react__WEBPACK_IMPORTED_MODULE_1__.useRef)(_clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__.noop);
  (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(() => () => endGesture.current(), []);
  const onPointerDown = e => {
    if (e.button !== 0 || e.target instanceof Element && e.target.closest("a")) return;
    endGesture.current();
    const element = e.currentTarget;
    const bodyStyle = document.body.style;
    const {
      pointerId
    } = e;
    const originX = e.clientX;
    const originY = e.clientY;
    let dragging = false;
    const onPointerMove = moveEvent => {
      if (moveEvent.pointerId !== pointerId) return;
      const x = moveEvent.clientX - originX;
      const y = moveEvent.clientY - originY;
      if (!dragging) {
        if (x * x + y * y < DRAG_THRESHOLD * DRAG_THRESHOLD) return;
        element.setPointerCapture(pointerId);
        dragging = true;
        if (++activeDrags === 1) {
          originalSelection = {
            userSelect: bodyStyle.userSelect,
            webkitUserSelect: bodyStyle.webkitUserSelect
          };
          bodyStyle.userSelect = bodyStyle.webkitUserSelect = "none";
        }
        onDragStart?.();
      }
      onDrag({
        x,
        y
      });
    };
    const end = endEvent => {
      if (endEvent && endEvent.pointerId !== pointerId) return;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      endGesture.current = _clerk_shared_utils__WEBPACK_IMPORTED_MODULE_0__.noop;
      if (!dragging) return;
      dragging = false;
      if (element.hasPointerCapture(pointerId)) element.releasePointerCapture(pointerId);
      if (--activeDrags === 0) Object.assign(bodyStyle, originalSelection);
      (endEvent && endEvent.type === "pointerup" ? onDragEnd : onDragCancel || onDragEnd)?.();
    };
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
    endGesture.current = end;
  };
  return onPointerDown;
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
//# sourceMappingURL=keylessPrompt.chunk.js.map