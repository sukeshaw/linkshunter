"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["checkout"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js":
/*!*************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/common/Wizard.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Wizard": () => (/* binding */ Wizard),
/* harmony export */   "useWizard": () => (/* binding */ useWizard)
/* harmony export */ });
/* harmony import */ var _elements_Animated_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../elements/Animated.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Animated.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/common/Wizard.tsx
const useWizard = function () {
  let params = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
  const {
    defaultStep = 0,
    onNextStep
  } = params;
  const [step, setStep] = react__WEBPACK_IMPORTED_MODULE_0__.useState(defaultStep);
  return {
    nextStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
      onNextStep?.();
      setStep(s => s + 1);
    }, []),
    prevStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => setStep(s => s - 1), []),
    goToStep: react__WEBPACK_IMPORTED_MODULE_0__.useCallback(i => setStep(i), []),
    props: {
      step
    }
  };
};
const Wizard = props => {
  const {
    step,
    children,
    animate = true
  } = props;
  if (!animate) return react__WEBPACK_IMPORTED_MODULE_0__.Children.toArray(children)[step];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Animated_js__WEBPACK_IMPORTED_MODULE_2__.Animated, {
    children: react__WEBPACK_IMPORTED_MODULE_0__.Children.toArray(children)[step]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutComplete.js":
/*!************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutComplete.js ***!
  \************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckoutComplete": () => (/* binding */ CheckoutComplete)
/* harmony export */ });
/* harmony import */ var _contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/Checkout.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js");
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/usePrefersReducedMotion.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../foundations/transitions.js */ "./node_modules/@clerk/ui/dist/no-rhc/foundations/transitions.js");
/* harmony import */ var _customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../customizables/AppearanceContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/AppearanceContext.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/LineItems.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js");
/* harmony import */ var _utils_formatDate_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../utils/formatDate.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");
















//#region src/components/Checkout/CheckoutComplete.tsx
const capitalize = name => name[0].toUpperCase() + name.slice(1);
const lerp = (start, end, amt) => start + (end - start) * amt;
const SuccessRing = _ref => {
  let {
    positionX,
    positionY
  } = _ref;
  const animationRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [currentPosition, setCurrentPosition] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    x: 256,
    y: 256
  });
  const canHover = typeof window === "undefined" ? true : window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!canHover) return;
    const animate = () => {
      setCurrentPosition(prev => {
        const amt = .15;
        return {
          x: lerp(prev.x, positionX, amt),
          y: lerp(prev.y, positionY, amt)
        };
      });
      animationRef.current = requestAnimationFrame(animate);
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [positionX, positionY, canHover]);
  const maskId1 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const maskId2 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  const maskId3 = (0,react__WEBPACK_IMPORTED_MODULE_0__.useId)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.checkoutSuccessRings,
    as: "svg",
    viewBox: "0 0 512 512",
    sx: {
      position: "absolute",
      inset: 0,
      pointerEvents: "none"
    },
    "aria-hidden": true,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("defs", {
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("radialGradient", {
        id: "clerk-checkout-success-gradient",
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
          offset: "0%",
          style: {
            stopColor: "var(--ring-highlight)"
          }
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
          offset: "100%",
          stopOpacity: "0",
          style: {
            stopColor: "var(--ring-highlight)"
          }
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("filter", {
        id: "clerk-checkout-success-blur-effect",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("feGaussianBlur", {
          stdDeviation: "10"
        })
      }), [{
        r: 225,
        maskStart: 10,
        maskEnd: 90,
        id: maskId1
      }, {
        r: 162.5,
        maskStart: 15,
        maskEnd: 85,
        id: maskId2
      }, {
        r: 100,
        maskStart: 20,
        maskEnd: 80,
        id: maskId3
      }].map(_ref2 => {
        let {
          maskStart,
          maskEnd,
          id
        } = _ref2;
        return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("linearGradient", {
          id: `gradient-${id}`,
          x1: "0%",
          y1: "0%",
          x2: "0%",
          y2: "100%",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
            offset: `${maskStart + 5}%`,
            stopColor: "white",
            stopOpacity: "0"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
            offset: `${maskStart + 35}%`,
            stopColor: "white",
            stopOpacity: "1"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
            offset: `${maskEnd - 35}%`,
            stopColor: "white",
            stopOpacity: "1"
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("stop", {
            offset: `${maskEnd - 5}%`,
            stopColor: "white",
            stopOpacity: "0"
          })]
        }, id);
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("mask", {
        id: "clerk-checkout-success-mask",
        children: [{
          r: 225,
          id: maskId1
        }, {
          r: 162.5,
          id: maskId2
        }, {
          r: 100,
          id: maskId3
        }].map(_ref3 => {
          let {
            r,
            id
          } = _ref3;
          return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("circle", {
            cx: "256",
            cy: "256",
            r,
            stroke: `url(#gradient-${id})`,
            fill: "none",
            strokeWidth: "1"
          }, id);
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)("g", {
      mask: "url(#clerk-checkout-success-mask)",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
        width: "512",
        height: "512",
        style: {
          fill: "var(--ring-fill)"
        }
      }), canHover && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("rect", {
        id: "movingGradientHighlight",
        width: "256",
        height: "256",
        x: currentPosition.x - 128,
        y: currentPosition.y - 128,
        fill: "url(#clerk-checkout-success-gradient)",
        filter: "url(#clerk-checkout-success-blur-effect)"
      })]
    })]
  });
};
const CheckoutComplete = () => {
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
  const {
    setIsOpen
  } = (0,_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_6__.useDrawerContext)();
  const {
    newSubscriptionRedirectUrl
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_7__.useCheckoutContext)();
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__experimental_useCheckout)();
  const {
    totals,
    paymentMethod,
    planPeriodStart,
    freeTrialEndsAt
  } = checkout;
  const [mousePosition, setMousePosition] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    x: 256,
    y: 256
  });
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_8__.useLocalizations)();
  const prefersReducedMotion = (0,_hooks_usePrefersReducedMotion_js__WEBPACK_IMPORTED_MODULE_9__.usePrefersReducedMotion)();
  const {
    animations: layoutAnimations
  } = (0,_customizables_AppearanceContext_js__WEBPACK_IMPORTED_MODULE_10__.useAppearance)().parsedOptions;
  const isMotionSafe = !prefersReducedMotion && layoutAnimations === true;
  const checkoutSuccessRootRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const canHover = typeof window === "undefined" ? true : window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const handleMouseMove = event => {
    if (!canHover) return;
    if (checkoutSuccessRootRef.current) {
      const rect = checkoutSuccessRootRef.current.getBoundingClientRect();
      const domX = event.clientX - rect.left;
      const domY = event.clientY - rect.top;
      const domWidth = rect.width;
      const svgViewBoxWidth = 512;
      if (domWidth > 0) setMousePosition({
        x: domX / domWidth * svgViewBoxWidth,
        y: domY / domWidth * svgViewBoxWidth
      });else setMousePosition({
        x: 256,
        y: 256
      });
    }
  };
  const handleClose = () => {
    if (newSubscriptionRedirectUrl) router.navigate(newSubscriptionRedirectUrl);
    if (setIsOpen) setIsOpen(false);
  };
  if (!totals) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.Fragment, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_6__.Drawer.Body, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Span, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.checkoutSuccessRoot,
        sx: t => ({
          "--ring-fill": t.colors.$neutralAlpha200,
          "--ring-highlight": t.colors.$success500,
          margin: "auto",
          position: "relative",
          aspectRatio: "1/1",
          display: "grid",
          width: "100%",
          flexShrink: 0,
          transformOrigin: "bottom center",
          animationName: "scaleIn",
          animationDuration: `${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.slowest}ms`,
          animationTimingFunction: _foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionTiming.bezier,
          animationFillMode: "forwards",
          opacity: 0,
          overflow: "hidden",
          backgroundColor: t.colors.$colorBackground,
          "@keyframes scaleIn": {
            "0%": {
              filter: "blur(10px)",
              transform: "scale(0.85)",
              opacity: 0
            },
            "100%": {
              filter: "blur(0px)",
              transform: "scale(1)",
              opacity: 1
            }
          },
          ...(!isMotionSafe && {
            animation: "none",
            opacity: 1
          })
        }),
        ref: checkoutSuccessRootRef,
        onMouseMove: handleMouseMove,
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(SuccessRing, {
          positionX: mousePosition.x,
          positionY: mousePosition.y
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Box, {
          elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.checkoutSuccessBadge,
          sx: t => ({
            margin: "auto",
            gridArea: "1/1",
            display: "flex",
            position: "relative",
            width: t.sizes.$16,
            height: t.sizes.$16,
            borderRadius: t.radii.$circle,
            backgroundImage: `linear-gradient(180deg, rgba(255, 255, 255, 0.30) 0%, rgba(0, 0, 0, 0.12) 50%, rgba(0, 0, 0, 0.30) 95.31%)`,
            boxShadow: "0px 4px 12px 0px rgba(0, 0, 0, 0.35), 0px 1px 0px 0px rgba(255, 255, 255, 0.05) inset",
            color: canHover ? t.colors.$success500 : t.colors.$colorForeground,
            ":before": {
              content: "\"\"",
              position: "absolute",
              inset: t.space.$1,
              borderRadius: t.radii.$circle,
              backgroundColor: t.colors.$colorBackground
            }
          }),
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("svg", {
            fill: "none",
            viewBox: "0 0 10 10",
            "aria-hidden": "true",
            style: {
              position: "relative",
              margin: "auto",
              width: "1rem",
              height: "1rem"
            },
            children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("path", {
              d: "m1 6 3 3 5-8",
              stroke: "currentColor",
              strokeWidth: "1.25",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              strokeDasharray: "1",
              pathLength: "1",
              style: {
                strokeDashoffset: "1",
                animation: isMotionSafe ? `check ${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.drawer}ms ${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionTiming.bezier} forwards ${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.slow}ms` : "none",
                ...(!isMotionSafe && {
                  strokeDashoffset: "0"
                })
              }
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)("style", {
            children: `
              @keyframes check {
                0% {
                  stroke-dashoffset: 1;
                }
                100% {
                  stroke-dashoffset: 0;
                }
            `
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Span, {
          sx: t => ({
            margin: "auto",
            gridArea: "1/1",
            position: "relative",
            textAlign: "center",
            transform: `translateY(${t.space.$20})`
          }),
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Heading, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.checkoutSuccessTitle,
            as: "h2",
            textVariant: "h2",
            localizationKey: freeTrialEndsAt ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.title__trialSuccess") : totals.totalDueNow && totals.totalDueNow.amount > 0 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.title__paymentSuccessful") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.title__subscriptionSuccessful"),
            sx: t => ({
              opacity: 0,
              animationName: "slideUp",
              animationDuration: `${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.slowest}ms`,
              animationTimingFunction: _foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionTiming.bezier,
              animationFillMode: "forwards",
              color: t.colors.$colorForeground,
              "@keyframes slideUp": {
                "0%": {
                  transform: "translateY(30px)",
                  opacity: 0
                },
                "100%": {
                  transform: "translateY(0)",
                  opacity: 1
                }
              },
              ...(!isMotionSafe && {
                opacity: 1,
                animation: "none"
              })
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Text, {
            elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_4__.descriptors.checkoutSuccessDescription,
            colorScheme: "secondary",
            sx: t => ({
              textAlign: "center",
              paddingInline: t.space.$8,
              marginBlockStart: t.space.$2,
              opacity: 0,
              animationName: "slideUp",
              animationDuration: `${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.slowest * 1.5}ms`,
              animationTimingFunction: _foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionTiming.bezier,
              animationFillMode: "forwards",
              "@keyframes slideUp": {
                "0%": {
                  transform: "translateY(30px)",
                  opacity: 0
                },
                "100%": {
                  transform: "translateY(0)",
                  opacity: 1
                }
              },
              ...(!isMotionSafe && {
                opacity: 1,
                animation: "none"
              })
            }),
            localizationKey: totals.totalDueNow && totals.totalDueNow.amount > 0 ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.description__paymentSuccessful") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.description__subscriptionSuccessful")
          })]
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_6__.Drawer.Footer, {
      sx: t => ({
        rowGap: t.space.$4,
        animationName: "footerSlideInUp",
        animationDuration: `${_foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionDurationValues.drawer}ms`,
        animationTimingFunction: _foundations_transitions_js__WEBPACK_IMPORTED_MODULE_11__.transitionTiming.bezier,
        "@keyframes footerSlideInUp": {
          "0%": {
            transform: "translateY(100%)",
            opacity: 0
          },
          "100%": {
            transform: "translateY(0)",
            opacity: 1
          }
        },
        ...(!isMotionSafe && {
          animation: "none"
        })
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Root, {
        children: [totals.totalDueNow ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Group, {
          variant: "secondary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.lineItems.title__totalPaid")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Description, {
            text: $(totals.totalDueNow)
          })]
        }) : null, freeTrialEndsAt ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Group, {
          variant: "secondary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.lineItems.title__freeTrialEndsAt")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Description, {
            text: (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_14__.formatDate)(freeTrialEndsAt)
          })]
        }) : null, /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Group, {
          variant: "secondary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Title, {
            title: totals.totalDueNow && totals.totalDueNow.amount > 0 || freeTrialEndsAt !== null ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.lineItems.title__paymentMethod") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("billing.checkout.lineItems.title__subscriptionBegins")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_13__.LineItems.Description, {
            text: totals.totalDueNow && totals.totalDueNow.amount > 0 || freeTrialEndsAt !== null ? paymentMethod ? paymentMethod.paymentType !== "card" ? paymentMethod.paymentType ? `${capitalize(paymentMethod.paymentType)}` : "–" : paymentMethod.cardType ? `${capitalize(paymentMethod.cardType)} ⋯ ${paymentMethod.last4}` : "–" : "–" : planPeriodStart ? (0,_utils_formatDate_js__WEBPACK_IMPORTED_MODULE_14__.formatDate)(new Date(planPeriodStart)) : "–"
          })]
        })]
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_3__.Button, {
        onClick: handleClose,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_12__.localizationKeys)("formButtonPrimary")
      })]
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutForm.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutForm.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckoutForm": () => (/* binding */ CheckoutForm)
/* harmony export */ });
/* harmony import */ var _contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../contexts/components/Checkout.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _icons_chevron_up_down_js__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! ../../icons/chevron-up-down.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/chevron-up-down.js");
/* harmony import */ var _icons_close_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../icons/close.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/close.js");
/* harmony import */ var _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../icons/information-circle.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/information-circle.js");
/* harmony import */ var _utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/billingPlanSeats.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billingPlanSeats.js");
/* harmony import */ var _contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../contexts/components/Plans.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Plans.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_DevModeNotice_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../elements/DevModeNotice.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/DevModeNotice.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../utils/errorHandler.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/errorHandler.js");
/* harmony import */ var _elements_Select_js__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! ../../elements/Select.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Select.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/LineItems.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js");
/* harmony import */ var _elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../elements/Tooltip.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Tooltip.js");
/* harmony import */ var _utils_billing_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/billing.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/billing.js");
/* harmony import */ var _common_DevOnly_js__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! ../../common/DevOnly.js */ "./node_modules/@clerk/ui/dist/no-rhc/common/DevOnly.js");
/* harmony import */ var _PaymentMethods_AddPaymentMethod_js__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../PaymentMethods/AddPaymentMethod.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentMethods/AddPaymentMethod.js");
/* harmony import */ var _PaymentMethods_PaymentMethodRow_js__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../PaymentMethods/PaymentMethodRow.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PaymentMethods/PaymentMethodRow.js");
/* harmony import */ var _Subscriptions_badge_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../Subscriptions/badge.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/badge.js");
/* harmony import */ var _clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/error */ "./node_modules/@clerk/shared/dist/error.mjs");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




























//#region src/components/Checkout/CheckoutForm.tsx
const capitalize = name => name[0].toUpperCase() + name.slice(1);
const HIDDEN_INPUT_NAME = "payment_method_id";
const promoCodeErrorMessage = error => {
  if ((0,_clerk_shared_error__WEBPACK_IMPORTED_MODULE_0__.isClerkAPIResponseError)(error)) return error.errors[0]?.longMessage || error.errors[0]?.message;
  return error instanceof Error ? error.message : void 0;
};
const useUpdatePromoCode = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const [error, setError] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)();
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(false);
  const updatePromoCode = async value => {
    setError(void 0);
    setIsLoading(true);
    const result = await checkout.update({
      promoCode: value
    });
    setIsLoading(false);
    if (result.error) {
      setError(promoCodeErrorMessage(result.error) || t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("unstable__errors.form_param_value_invalid")));
      return false;
    }
    return true;
  };
  return {
    error,
    isLoading,
    setError,
    updatePromoCode
  };
};
const AppliedPromoCodeRow = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    $,
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    isLoading,
    updatePromoCode
  } = useUpdatePromoCode();
  const discount = checkout.status === "needs_confirmation" ? checkout.totals.discounts?.discount : void 0;
  const appliedPromoCode = discount?.promoCode;
  if (!discount || !appliedPromoCode) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
    variant: "primary",
    borderTop: true,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
      title: appliedPromoCode,
      description: checkout.planPeriod ? (0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_7__.getDiscountDescription)(discount, discount.cyclesRemaining, checkout.planPeriod, {
        $,
        t
      }) : void 0,
      badge: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormPromoCodeRemoveButton,
        type: "button",
        variant: "ghost",
        colorScheme: "neutral",
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.removePromoCode")),
        isDisabled: isLoading,
        onClick: () => void updatePromoCode(""),
        sx: {
          padding: 0,
          position: "relative",
          "&::after": {
            content: "\"\"",
            position: "absolute",
            inset: "-18px"
          }
        },
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Icon, {
          icon: _icons_close_js__WEBPACK_IMPORTED_MODULE_10__["default"],
          size: "xs"
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
      text: $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_7__.toNegativeAmount)(discount.amount)),
      descriptionInnerAlignment: "start"
    })]
  });
};
const PromoCodeInput = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const [promoCode, setPromoCode] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)("");
  const {
    error,
    isLoading,
    setError,
    updatePromoCode
  } = useUpdatePromoCode();
  if (checkout.status !== "needs_confirmation" || checkout.totals.discounts?.discount) return null;
  const errorId = "checkout-promo-code-error";
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormPromoCodeRoot,
    sx: theme => ({
      padding: theme.space.$4,
      borderBottomWidth: theme.borderWidths.$normal,
      borderBottomStyle: theme.borderStyles.$solid,
      borderBottomColor: theme.colors.$borderAlpha100
    }),
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
      as: "form",
      onSubmit: event => {
        event.preventDefault();
        updatePromoCode(promoCode.trim()).then(success => {
          if (success) setPromoCode("");
        });
      },
      sx: theme => ({
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr) auto",
        gap: theme.space.$2
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Input, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormPromoCodeInput,
        "aria-label": t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.promoCodePlaceholder")),
        "aria-describedby": error ? errorId : void 0,
        hasError: Boolean(error),
        isDisabled: isLoading,
        placeholder: t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.promoCodePlaceholder")),
        value: promoCode,
        onChange: event => {
          setPromoCode(event.target.value);
          setError(void 0);
        }
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormPromoCodeApplyButton,
        type: "submit",
        variant: "bordered",
        colorScheme: "secondary",
        isDisabled: !promoCode.trim(),
        isLoading,
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.applyPromoCode")
      }), error ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormPromoCodeErrorText,
        id: errorId,
        role: "alert",
        variant: "caption",
        colorScheme: "danger",
        sx: {
          gridColumn: "1 / -1"
        },
        children: error
      }) : null]
    })
  });
};
const CheckoutForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.withCardStateProvider)(() => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    plan,
    totals,
    isImmediatePlanChange,
    planPeriod,
    freeTrialEndsAt
  } = checkout;
  if (!plan) return null;
  const showProratedCredit = !!totals.credits?.proration?.amount && totals.credits.proration.amount.amount > 0;
  const showAccountCredits = !!totals.credits?.payer?.appliedAmount && totals.credits.payer.appliedAmount.amount > 0;
  const showPastDue = !!totals.pastDue?.amount && totals.pastDue.amount > 0;
  const showProratedDiscount = !!totals.discounts?.proration?.amount && totals.discounts.proration.amount.amount > 0;
  const showRenewalTotals = !!totals.totalsDuePerPeriod && totals.totalDueNow && totals.totalsDuePerPeriod.grandTotal.amount !== totals.totalDueNow.amount;
  const showDowngradeInfo = !isImmediatePlanChange;
  const seatPerUnitTotal = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_12__.getCheckoutSeatUnitTotal)(totals);
  const includedSeatsTier = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_12__.getIncludedSeatsUnitTotalTier)(seatPerUnitTotal);
  const paidSeatsTier = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_12__.getPaidSeatsUnitTotalTier)(seatPerUnitTotal);
  const descriptionElements = [];
  if (planPeriod === "annual") descriptionElements.push((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.billedAnnually"));
  if (includedSeatsTier && includedSeatsTier.quantity !== null) descriptionElements.push((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pricingTable.seatCost.includedSeats", {
    includedSeats: includedSeatsTier.quantity
  }));
  const seatUnitPrice = (0,_utils_billingPlanSeats_js__WEBPACK_IMPORTED_MODULE_12__.getSeatUnitPrice)(plan);
  if (seatUnitPrice && seatUnitPrice.tiers.length === 1 && seatUnitPrice.tiers[0].feePerBlock.amount === 0) descriptionElements.push(seatUnitPrice.tiers[0].endsAfterBlock ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pricingTable.seatCost.upToSeats", {
    endsAfterBlock: seatUnitPrice.tiers[0].endsAfterBlock
  }) : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pricingTable.seatCost.unlimitedSeats"));
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_13__.Drawer.Body, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormLineItemsRoot,
      sx: t => ({
        padding: t.space.$4,
        borderBottomWidth: t.borderWidths.$normal,
        borderBottomStyle: t.borderStyles.$solid,
        borderBottomColor: t.colors.$borderAlpha100
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Root, {
        children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: plan.name,
            description: descriptionElements,
            badge: plan.freeTrialEnabled && freeTrialEndsAt ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_Subscriptions_badge_js__WEBPACK_IMPORTED_MODULE_14__.SubscriptionBadge, {
              subscription: {
                status: "free_trial"
              }
            }) : null
          }), totals.baseFee ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: $(totals.baseFee),
            suffix: planPeriod === "month" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.perMonth") : void 0
          }) : null]
        }), paidSeatsTier && paidSeatsTier.quantity !== null && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          borderTop: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.seats")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            prefix: `${paidSeatsTier.quantity} x`,
            text: $(paidSeatsTier.feePerBlock),
            suffix: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.perMonth")
          })]
        }), showProratedDiscount && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.proratedDiscount")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: totals.discounts?.proration?.amount ? $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_7__.toNegativeAmount)(totals.discounts.proration.amount)) : ""
          })]
        }), showProratedCredit && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.creditRemainder")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: totals.credits?.proration?.amount ? $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_7__.toNegativeAmount)(totals.credits.proration.amount)) : ""
          })]
        }), showAccountCredits && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.payerCreditRemainder")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: totals.credits?.payer?.appliedAmount ? $((0,_utils_billing_js__WEBPACK_IMPORTED_MODULE_7__.toNegativeAmount)(totals.credits.payer.appliedAmount)) : ""
          })]
        }), showPastDue && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_15__.Tooltip.Root, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_15__.Tooltip.Trigger, {
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
                title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pastDue"),
                icon: _icons_information_circle_js__WEBPACK_IMPORTED_MODULE_16__["default"]
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Tooltip_js__WEBPACK_IMPORTED_MODULE_15__.Tooltip.Content, {
              text: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.pastDueNotice")
            })]
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: totals.pastDue ? $(totals.pastDue) : ""
          })]
        }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(AppliedPromoCodeRow, {}), !!freeTrialEndsAt && !!plan.freeTrialDays && totals.totalDueAfterFreeTrial ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.totalDueAfterTrial", {
              days: plan.freeTrialDays
            })
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: $(totals.totalDueAfterFreeTrial)
          })]
        }) : showRenewalTotals ? null : totals.totalDuePerPeriod ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          borderTop: true,
          variant: "tertiary",
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.totalDuePerPeriod")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: $(totals.totalDuePerPeriod)
          })]
        }) : null, totals.totalDueNow ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          borderTop: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.totalDueToday")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: $(totals.totalDueNow)
          })]
        }) : null, showRenewalTotals && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Group, {
          borderTop: true,
          children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Title, {
            title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.totalDuePerPeriod")
          }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_6__.LineItems.Description, {
            text: totals.totalsDuePerPeriod ? $(totals.totalsDuePerPeriod.grandTotal) : ""
          })]
        })]
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(PromoCodeInput, {}), showDowngradeInfo && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormLineItemsRoot,
      sx: t => ({
        paddingBlockStart: t.space.$4,
        paddingInline: t.space.$4
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.checkout.downgradeNotice"),
        variant: "caption",
        colorScheme: "secondary"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(CheckoutFormElements, {})]
  });
});
const useCheckoutMutations = () => {
  const {
    onSubscriptionComplete
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_17__.useCheckoutContext)();
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  if (checkout.status !== "needs_confirmation") throw new Error("Checkout not found");
  const confirmCheckout = async params => {
    card.setLoading();
    card.setError(void 0);
    const {
      error
    } = await checkout.confirm(params);
    if (error) (0,_utils_errorHandler_js__WEBPACK_IMPORTED_MODULE_18__.handleError)(error, [], card.setError);else onSubscriptionComplete?.();
    card.setIdle();
  };
  const payWithExistingPaymentMethod = e => {
    e.preventDefault();
    return confirmCheckout({
      paymentMethodId: new FormData(e.currentTarget).get(HIDDEN_INPUT_NAME)
    });
  };
  const payWithoutPaymentMethod = e => {
    e.preventDefault();
    return confirmCheckout({});
  };
  const addPaymentMethodAndPay = ctx => confirmCheckout(ctx);
  const payWithTestCard = () => confirmCheckout({
    gateway: "stripe",
    useTestCard: true
  });
  return {
    payWithExistingPaymentMethod,
    addPaymentMethodAndPay,
    payWithTestCard,
    payWithoutPaymentMethod
  };
};
const CheckoutFormElements = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    plan
  } = checkout;
  const {
    isLoading
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_19__.usePaymentMethods)();
  if (!plan) return null;
  if (isLoading) return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Spinner, {
    sx: {
      margin: "auto"
    }
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(CheckoutFormElementsInternal, {});
};
const CheckoutFormElementsInternal = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    plan,
    isImmediatePlanChange,
    needsPaymentMethod
  } = checkout;
  const {
    data: paymentMethods
  } = (0,_contexts_components_Plans_js__WEBPACK_IMPORTED_MODULE_19__.usePaymentMethods)();
  const [paymentMethodSource, setPaymentMethodSource] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(() => (paymentMethods.length, "existing"));
  if (!plan) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_9__.descriptors.checkoutFormElementsRoot,
    gap: 4,
    sx: t => ({
      padding: t.space.$4
    }),
    children: [null, !needsPaymentMethod ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(FreeTrialButton, {}) : paymentMethodSource === "existing" ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(ExistingPaymentMethodForm, {
      paymentMethods
    }) : false]
  });
};
const PayWithTestPaymentMethod = () => {
  const {
    isLoading
  } = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  const {
    payWithTestCard
  } = useCheckoutMutations();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Box, {
    sx: t => ({
      background: t.colors.$neutralAlpha50,
      padding: t.space.$2x5,
      borderRadius: t.radii.$md,
      borderWidth: t.borderWidths.$normal,
      borderStyle: t.borderStyles.$solid,
      borderColor: t.colors.$borderAlpha100,
      display: "flex",
      flexDirection: "column",
      rowGap: t.space.$2,
      position: "relative",
      overflow: "hidden"
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_DevModeNotice_js__WEBPACK_IMPORTED_MODULE_20__.DevModeOverlay, {}), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Flex, {
      sx: t => ({
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        rowGap: t.space.$2
      }),
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Text, {
        sx: t => ({
          color: t.colors.$warning500,
          fontWeight: t.fontWeights.$semibold
        }),
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.paymentMethod.dev.developmentMode")
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
        type: "button",
        block: true,
        variant: "bordered",
        localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.billingPage.paymentMethodsSection.payWithTestCardButton"),
        colorScheme: "secondary",
        isLoading,
        onClick: payWithTestCard
      })]
    })]
  });
};
const useSubmitLabel = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    seatsQuantity
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_17__.useCheckoutContext)();
  const {
    $
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_3__.useLocalizations)();
  const {
    status,
    freeTrialEndsAt,
    totals
  } = checkout;
  if (status === "needs_initialization") throw new Error("Clerk: Invalid state");
  if (freeTrialEndsAt) {
    if (seatsQuantity && totals.totalDueNow) return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pay", {
      amount: $(totals.totalDueNow)
    });
    return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.startFreeTrial");
  }
  if (totals.totalDueNow && totals.totalDueNow.amount > 0) return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.pay", {
    amount: $(totals.totalDueNow)
  });
  return (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("billing.subscribe");
};
const FreeTrialButton = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.withCardStateProvider)(() => {
  const {
    for: _for
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_17__.useCheckoutContext)();
  const {
    payWithoutPaymentMethod
  } = useCheckoutMutations();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Form, {
    onSubmit: payWithoutPaymentMethod,
    sx: formProps,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_21__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(CheckoutSubmitButton, {})]
  });
});
(0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.withCardStateProvider)(() => {
  const {
    addPaymentMethodAndPay
  } = useCheckoutMutations();
  const submitLabel = useSubmitLabel();
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_PaymentMethods_AddPaymentMethod_js__WEBPACK_IMPORTED_MODULE_22__.Root, {
    onSuccess: addPaymentMethodAndPay,
    checkout,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_common_DevOnly_js__WEBPACK_IMPORTED_MODULE_23__.DevOnly, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(PayWithTestPaymentMethod, {})
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_PaymentMethods_AddPaymentMethod_js__WEBPACK_IMPORTED_MODULE_22__.FormButton, {
      text: submitLabel
    })]
  });
});
const CheckoutSubmitButton = props => {
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  const submitLabel = useSubmitLabel();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Button, {
    type: "submit",
    colorScheme: "primary",
    size: "sm",
    textVariant: "buttonLarge",
    sx: {
      width: "100%"
    },
    isLoading: card.isLoading,
    localizationKey: submitLabel,
    ...props
  });
};
const formProps = t => ({
  display: "flex",
  flexDirection: "column",
  rowGap: t.space.$4
});
const ExistingPaymentMethodForm = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.withCardStateProvider)(_ref => {
  let {
    paymentMethods
  } = _ref;
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_2__.__experimental_useCheckout)();
  const {
    paymentMethod,
    isImmediatePlanChange,
    needsPaymentMethod
  } = checkout;
  const {
    payWithExistingPaymentMethod
  } = useCheckoutMutations();
  const card = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_11__.useCardState)();
  const [selectedPaymentMethod, setSelectedPaymentMethod] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(paymentMethod || paymentMethods.find(p => p.isDefault));
  const options = (0,react__WEBPACK_IMPORTED_MODULE_1__.useMemo)(() => {
    return paymentMethods.map(method => {
      const label = method.paymentType !== "card" ? method.paymentType ? `${capitalize(method.paymentType)}` : "–" : method.cardType ? `${capitalize(method.cardType)} ⋯ ${method.last4}` : "–";
      return {
        value: method.id,
        label
      };
    });
  }, [paymentMethods]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_8__.Form, {
    onSubmit: payWithExistingPaymentMethod,
    sx: formProps,
    children: [isImmediatePlanChange && needsPaymentMethod ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsxs)(_elements_Select_js__WEBPACK_IMPORTED_MODULE_24__.Select, {
      elementId: "paymentMethod",
      options,
      value: selectedPaymentMethod?.id || null,
      onChange: option => {
        setSelectedPaymentMethod(paymentMethods.find(source => source.id === option.value));
      },
      portal: true,
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
        name: HIDDEN_INPUT_NAME,
        type: "hidden",
        value: selectedPaymentMethod?.id
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Select_js__WEBPACK_IMPORTED_MODULE_24__.SelectButton, {
        icon: _icons_chevron_up_down_js__WEBPACK_IMPORTED_MODULE_25__["default"],
        sx: t => ({
          justifyContent: "space-between",
          backgroundColor: t.colors.$colorBackground
        }),
        children: selectedPaymentMethod && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_PaymentMethods_PaymentMethodRow_js__WEBPACK_IMPORTED_MODULE_26__.PaymentMethodRow, {
          paymentMethod: selectedPaymentMethod
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Select_js__WEBPACK_IMPORTED_MODULE_24__.SelectOptionList, {
        sx: t => ({
          paddingBlock: t.space.$1,
          color: t.colors.$colorForeground
        })
      })]
    }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)("input", {
      name: HIDDEN_INPUT_NAME,
      type: "hidden",
      value: selectedPaymentMethod?.id
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_21__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_5__.jsx)(CheckoutSubmitButton, {})]
  });
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutPage.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutPage.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FetchStatus": () => (/* binding */ FetchStatus),
/* harmony export */   "Root": () => (/* binding */ Root),
/* harmony export */   "Stage": () => (/* binding */ Stage)
/* harmony export */ });
/* harmony import */ var _contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/Checkout.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");





//#region src/components/Checkout/CheckoutPage.tsx
const Initiator = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__experimental_useCheckout)();
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    checkout.start();
  }, [checkout]);
  return null;
};
const Root = _ref => {
  let {
    children
  } = _ref;
  const {
    planId,
    planPeriod,
    for: _for,
    seatsQuantity,
    priceId
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_2__.useCheckoutContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsxs)(_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__experimental_CheckoutProvider, {
    for: _for,
    planId,
    planPeriod,
    seatsQuantity,
    priceId,
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_3__.jsx)(Initiator, {}), children]
  });
};
const Stage = _ref2 => {
  let {
    children,
    name
  } = _ref2;
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__experimental_useCheckout)();
  if (checkout.status !== name) return null;
  return children;
};
const FetchStatus = _ref3 => {
  let {
    children,
    status
  } = _ref3;
  const {
    errors,
    fetchStatus
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.__experimental_useCheckout)();
  if ((0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (errors.global) {
      const errorCodes = errors.global.flatMap(e => {
        if (e.isClerkAPIResponseError()) return e.errors.map(e => e.code);
      });
      if (errorCodes.includes("missing_payer_email")) return "missing_payer_email";
      if (errorCodes.includes("invalid_plan_change")) return "invalid_plan_change";
      return "generic_error";
    }
    return fetchStatus;
  }, [fetchStatus]) !== status) return null;
  return children;
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/index.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/index.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Checkout": () => (/* binding */ Checkout)
/* harmony export */ });
/* harmony import */ var _contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../contexts/components/Checkout.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/Flow.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _CheckoutComplete_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./CheckoutComplete.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutComplete.js");
/* harmony import */ var _CheckoutForm_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./CheckoutForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutForm.js");
/* harmony import */ var _CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./CheckoutPage.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/CheckoutPage.js");
/* harmony import */ var _parts_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./parts.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/parts.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/Checkout/index.tsx
const Checkout = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Root, {
    flow: "checkout",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_Flow_js__WEBPACK_IMPORTED_MODULE_1__.Flow.Part, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_2__.SubscriberTypeContext.Provider, {
        value: props.for || "user",
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_3__.CheckoutContext.Provider, {
          value: {
            componentName: "Checkout",
            ...props
          },
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Content, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_4__.Drawer.Header, {
              title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_5__.localizationKeys)("billing.checkout.title")
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.Root, {
              children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.Stage, {
                name: "needs_initialization",
                children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.FetchStatus, {
                  status: "fetching",
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_7__.Spinner, {
                    sx: {
                      margin: "auto"
                    }
                  })
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.FetchStatus, {
                  status: "invalid_plan_change",
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_parts_js__WEBPACK_IMPORTED_MODULE_8__.InvalidPlanScreen, {})
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.FetchStatus, {
                  status: "missing_payer_email",
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_parts_js__WEBPACK_IMPORTED_MODULE_8__.AddEmailForm, {})
                }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.FetchStatus, {
                  status: "generic_error",
                  children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_parts_js__WEBPACK_IMPORTED_MODULE_8__.GenericError, {})
                })]
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.Stage, {
                name: "completed",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutComplete_js__WEBPACK_IMPORTED_MODULE_9__.CheckoutComplete, {})
              }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutPage_js__WEBPACK_IMPORTED_MODULE_6__.Stage, {
                name: "needs_confirmation",
                children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_CheckoutForm_js__WEBPACK_IMPORTED_MODULE_10__.CheckoutForm, {})
              })]
            })]
          })
        })
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/parts.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Checkout/parts.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddEmailForm": () => (/* binding */ AddEmailForm),
/* harmony export */   "GenericError": () => (/* binding */ GenericError),
/* harmony export */   "InvalidPlanScreen": () => (/* binding */ InvalidPlanScreen)
/* harmony export */ });
/* harmony import */ var _contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/Checkout.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _elements_Alert_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../elements/Alert.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Alert.js");
/* harmony import */ var _elements_Drawer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Drawer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Drawer.js");
/* harmony import */ var _elements_LineItems_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/LineItems.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js");
/* harmony import */ var _UserProfile_EmailForm_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../UserProfile/EmailForm.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/EmailForm.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/Checkout/parts.tsx
const GenericError = () => {
  const {
    errors
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.__experimental_useCheckout)();
  const {
    translateError
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_3__.Drawer.Body, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      align: "center",
      justify: "center",
      sx: t => ({
        height: "100%",
        padding: t.space.$4,
        fontSize: t.fontSizes.$md
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_5__.Alert, {
        variant: "danger",
        colorScheme: "danger",
        children: errors.global ? translateError(errors.global[0]) : t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("unstable__errors.form_param_value_invalid"))
      })
    })
  });
};
const InvalidPlanScreen = () => {
  const {
    planPeriod
  } = (0,_contexts_components_Checkout_js__WEBPACK_IMPORTED_MODULE_7__.useCheckoutContext)();
  const {
    errors
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.__experimental_useCheckout)();
  const InvalidPlanError = errors?.global?.filter(e => e.isClerkAPIResponseError()).flatMap(e => e.errors).find(e => e.code === "invalid_plan_change");
  if (!InvalidPlanError) return null;
  const {
    plan: planFromError,
    isPlanUpgradePossible
  } = InvalidPlanError?.meta || {};
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_3__.Drawer.Body, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
      gap: 4,
      direction: "col",
      children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Box, {
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_8__.descriptors.checkoutFormLineItemsRoot,
        sx: t => ({
          padding: t.space.$4,
          borderBottomWidth: t.borderWidths.$normal,
          borderBottomStyle: t.borderStyles.$solid,
          borderBottomColor: t.colors.$borderAlpha100
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_9__.LineItems.Root, {
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsxs)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_9__.LineItems.Group, {
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_9__.LineItems.Title, {
              title: planFromError.name,
              description: planPeriod === "annual" ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.billedAnnually") : void 0
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_LineItems_js__WEBPACK_IMPORTED_MODULE_9__.LineItems.Description, {
              prefix: planPeriod === "annual" ? "x12" : void 0,
              text: `${planFromError.currency_symbol}${planPeriod === "month" ? planFromError.amount_formatted : planFromError.annual_monthly_amount_formatted}`,
              suffix: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.checkout.perMonth")
            })]
          })
        })
      }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Box, {
        sx: t => ({
          padding: t.space.$4
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Alert_js__WEBPACK_IMPORTED_MODULE_5__.Alert, {
          variant: "info",
          colorScheme: "info",
          title: isPlanUpgradePossible ? (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.cannotSubscribeMonthly") : (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.cannotSubscribeUnrecoverable")
        })
      })]
    })
  });
};
const AddEmailForm = () => {
  const {
    checkout
  } = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.__experimental_useCheckout)();
  const {
    setIsOpen
  } = (0,_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_3__.useDrawerContext)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_elements_Drawer_js__WEBPACK_IMPORTED_MODULE_3__.Drawer.Body, {
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Box, {
      sx: t => ({
        padding: t.space.$4
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_2__.jsx)(_UserProfile_EmailForm_js__WEBPACK_IMPORTED_MODULE_10__.EmailForm, {
        title: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.checkout.emailForm.title"),
        subtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_6__.localizationKeys)("billing.checkout.emailForm.subtitle"),
        onSuccess: () => void checkout.start(),
        onReset: () => setIsOpen(false),
        disableAutoFocus: true
      })
    })
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/badge.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/Subscriptions/badge.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SubscriptionBadge": () => (/* binding */ SubscriptionBadge)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/Subscriptions/badge.tsx
const keys = {
  active: "badge__activePlan",
  upcoming: "badge__upcomingPlan",
  past_due: "badge__pastDuePlan",
  free_trial: "badge__freeTrial"
};
const colors = {
  active: "secondary",
  upcoming: "primary",
  past_due: "warning",
  free_trial: "secondary"
};
const SubscriptionBadge = _ref => {
  let {
    subscription,
    elementDescriptor
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_1__.Badge, {
    elementDescriptor,
    colorScheme: colors[subscription.status],
    localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_2__.localizationKeys)(keys[subscription.status])
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/contexts/components/Checkout.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CheckoutContext": () => (/* binding */ CheckoutContext),
/* harmony export */   "useCheckoutContext": () => (/* binding */ useCheckoutContext)
/* harmony export */ });
/* harmony import */ var _OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../OptionsContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/OptionsContext.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @clerk/shared/internal/clerk-js/url */ "./node_modules/@clerk/shared/dist/internal/clerk-js/url.mjs");





//#region src/contexts/components/Checkout.ts
const CheckoutContext = (0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);
const useCheckoutContext = () => {
  const context = (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(CheckoutContext);
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_1__.useClerk)();
  const options = (0,_OptionsContext_js__WEBPACK_IMPORTED_MODULE_3__.useOptions)();
  if (!context || context.componentName !== "Checkout") throw new Error("Clerk: useCheckoutContext called outside Checkout.");
  const newSubscriptionRedirectUrl = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (context.portalRoot) return;
    const url = context.newSubscriptionRedirectUrl || clerk.buildNewSubscriptionRedirectUrl?.();
    return (0,_clerk_shared_internal_clerk_js_url__WEBPACK_IMPORTED_MODULE_2__.isAllowedRedirect)(options?.allowedRedirectOrigins, window.location.origin)(url) ? url : void 0;
  }, [context.portalRoot, context.newSubscriptionRedirectUrl, clerk, options?.allowedRedirectOrigins]);
  const {
    componentName,
    ...ctx
  } = context;
  return {
    ...ctx,
    componentName,
    newSubscriptionRedirectUrl
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/customizables/Flow.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Flow": () => (/* binding */ Flow)
/* harmony export */ });
/* harmony import */ var _styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../styledSystem/InternalThemeProvider.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/InternalThemeProvider.js");
/* harmony import */ var _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _classGeneration_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./classGeneration.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/classGeneration.js");
/* harmony import */ var _elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../elements/contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../elements/InvisibleRootBox.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");








//#region src/customizables/Flow.tsx
const Root = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow: props.flow,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_InvisibleRootBox_js__WEBPACK_IMPORTED_MODULE_4__.InvisibleRootBox, {
        elementDescriptor: _elementDescriptors_js__WEBPACK_IMPORTED_MODULE_5__.descriptors.rootBox,
        className: (0,_classGeneration_js__WEBPACK_IMPORTED_MODULE_6__.generateFlowClassname)(props),
        ...props
      })
    })
  });
};
const Part = props => {
  const {
    flow
  } = (0,_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.useFlowMetadata)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_contexts_index_js__WEBPACK_IMPORTED_MODULE_2__.FlowMetadataProvider, {
    flow,
    part: props.part,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_styledSystem_InternalThemeProvider_js__WEBPACK_IMPORTED_MODULE_3__.InternalThemeProvider, {
      children: props.children
    })
  });
};
const Flow = {
  Root,
  Part
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js":
/*!********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormButtonContainer": () => (/* binding */ FormButtonContainer),
/* harmony export */   "FormButtons": () => (/* binding */ FormButtons)
/* harmony export */ });
/* harmony import */ var _hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../hooks/useNavigateToFlowStart.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Form_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/FormButtons.tsx
const FormButtons = props => {
  const {
    isDisabled,
    onReset,
    submitLabel,
    resetLabel,
    hideReset,
    ...rest
  } = props;
  const {
    navigateToFlowStart
  } = (0,_hooks_useNavigateToFlowStart_js__WEBPACK_IMPORTED_MODULE_0__.useNavigateToFlowStart)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(FormButtonContainer, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Form_js__WEBPACK_IMPORTED_MODULE_2__.Form.SubmitButton, {
      block: false,
      isDisabled,
      localizationKey: submitLabel || (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.formButtonPrimary__save"),
      ...rest
    }), !hideReset && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Form_js__WEBPACK_IMPORTED_MODULE_2__.Form.ResetButton, {
      localizationKey: resetLabel || (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("userProfile.formButtonReset"),
      block: false,
      onClick: onReset || navigateToFlowStart
    })]
  });
};
const FormButtonContainer = props => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_4__.Flex, {
    direction: "rowReverse",
    gap: 2,
    ...props,
    children: props.children
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FormContainer": () => (/* binding */ FormContainer)
/* harmony export */ });
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _contexts_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./contexts/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/contexts/index.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _Card_index_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _Header_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");







//#region src/elements/FormContainer.tsx
const FormContainer = props => {
  const {
    headerTitle,
    headerTitleTextVariant = "h3",
    headerSubtitle,
    headerSubtitleTextVariant = "body",
    badgeText,
    children,
    sx,
    ...rest
  } = props;
  const card = (0,_contexts_index_js__WEBPACK_IMPORTED_MODULE_0__.useCardState)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.formContainer,
    gap: 8,
    ...rest,
    sx: [sx],
    children: [(headerTitle || headerSubtitle) && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Root, {
      badgeText,
      children: [headerTitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Title, {
        textVariant: headerTitleTextVariant,
        ...(typeof headerTitle === "string" ? {
          children: headerTitle
        } : {
          localizationKey: headerTitle
        })
      }), headerSubtitle && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Header_js__WEBPACK_IMPORTED_MODULE_4__.Header.Subtitle, {
        variant: headerSubtitleTextVariant,
        ...(typeof headerSubtitle === "string" ? {
          children: headerSubtitle
        } : {
          localizationKey: headerSubtitle
        })
      })]
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_Card_index_js__WEBPACK_IMPORTED_MODULE_5__.Card.Alert, {
      children: card.error
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Col, {
      gap: 8,
      children
    })]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/InvisibleRootBox.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InvisibleRootBox": () => (/* binding */ InvisibleRootBox)
/* harmony export */ });
/* harmony import */ var _customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/makeCustomizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/makeCustomizable.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/elements/InvisibleRootBox.tsx
const _InvisibleRootBox = react__WEBPACK_IMPORTED_MODULE_0__.memo(props => {
  const [showSpan, setShowSpan] = react__WEBPACK_IMPORTED_MODULE_0__.useState(true);
  const parentRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    const parent = parentRef.current;
    if (!parent) return;
    if (showSpan) setShowSpan(false);
    parent.setAttribute("class", props.className);
    if ("isFlowReady" in props) parent.setAttribute("data-component-status", props.isFlowReady ? "ready" : "awaiting-data");
  }, [props.className, props.isFlowReady]);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
    children: [props.children, showSpan && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)("span", {
      ref: el => parentRef.current = el ? el.parentElement : parentRef.current,
      "aria-hidden": true,
      style: {
        display: "none"
      }
    })]
  });
});
const InvisibleRootBox = (0,_customizables_makeCustomizable_js__WEBPACK_IMPORTED_MODULE_2__.makeCustomizable)(_InvisibleRootBox, {
  defaultStyles: t => ({
    boxSizing: "border-box",
    width: "fit-content",
    fontFamily: t.fonts.$main,
    fontStyle: t.fontStyles.$normal
  })
});

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/LineItems.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LineItems": () => (/* binding */ LineItems)
/* harmony export */ });
/* harmony import */ var _hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../hooks/useClipboard.js */ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useClipboard.js");
/* harmony import */ var _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../icons/checkmark.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js");
/* harmony import */ var _icons_copy_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../icons/copy.js */ "./node_modules/@clerk/ui/dist/no-rhc/icons/copy.js");
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var _utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/truncateTextWithEndVisible.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");










//#region src/elements/LineItems.tsx
function Root(_ref) {
  let {
    children
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dl, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsRoot,
    sx: t => ({
      display: "grid",
      gridRowGap: t.space.$2
    }),
    children
  });
}
const GroupContext = react__WEBPACK_IMPORTED_MODULE_0__.createContext(void 0);
function Group(_ref2) {
  let {
    children,
    borderTop = false,
    variant = "primary"
  } = _ref2;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(GroupContext.Provider, {
    value: {
      variant
    },
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsGroup,
      elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsGroup.setId(variant),
      sx: t => ({
        display: "grid",
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        ...(borderTop ? {
          borderTopWidth: t.borderWidths.$normal,
          borderTopStyle: t.borderStyles.$solid,
          borderTopColor: t.colors.$borderAlpha100,
          paddingTop: t.space.$2
        } : {})
      }),
      children
    })
  });
}
const Title = react__WEBPACK_IMPORTED_MODULE_0__.forwardRef((_ref3, ref) => {
  let {
    title,
    description,
    icon,
    badge = null
  } = _ref3;
  const context = react__WEBPACK_IMPORTED_MODULE_0__.useContext(GroupContext);
  if (!context) throw new Error("LineItems.Title must be used within LineItems.Group");
  const {
    variant
  } = context;
  const textVariant = variant === "primary" ? "subtitle" : "caption";
  const descriptionElements = description ? Array.isArray(description) ? description : [description] : [];
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dt, {
    ref,
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitle,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitle.setId(variant),
    sx: t => ({
      display: "grid",
      color: variant === "primary" ? t.colors.$colorForeground : t.colors.$colorMutedForeground,
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t)[textVariant]
    }),
    children: [title || badge ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      sx: t => ({
        display: "inline-flex",
        alignItems: "center",
        gap: t.space.$2
      }),
      children: [icon ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
        size: "md",
        icon,
        "aria-hidden": true
      }) : null, title ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: title
      }) : null, badge ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
        children: badge
      }) : null]
    }) : null, descriptionElements.length > 0 ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.Fragment, {
      children: descriptionElements.map((el, i) => /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: el,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsTitleDescription,
        sx: t => ({
          fontSize: t.fontSizes.$sm,
          color: t.colors.$colorMutedForeground
        })
      }, i))
    }) : null]
  });
});
function Description(_ref4) {
  let {
    text,
    prefix,
    suffix,
    truncateText = false,
    copyText = false,
    copyLabel,
    descriptionInnerAlignment = "end"
  } = _ref4;
  const context = react__WEBPACK_IMPORTED_MODULE_0__.useContext(GroupContext);
  if (!context) throw new Error("LineItems.Description must be used within LineItems.Group");
  const {
    variant
  } = context;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Dd, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescription,
    elementId: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescription.setId(variant),
    sx: t => ({
      display: "grid",
      justifyContent: "end",
      color: variant === "tertiary" ? t.colors.$colorMutedForeground : t.colors.$colorForeground
    }),
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionInner,
      sx: t => ({
        display: "inline-flex",
        justifyContent: "flex-end",
        alignItems: descriptionInnerAlignment,
        gap: t.space.$1,
        minWidth: "0"
      }),
      children: [prefix ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: prefix,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionPrefix,
        sx: t => ({
          color: t.colors.$colorMutedForeground,
          ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).caption
        })
      }) : null, typeof text === "string" && truncateText ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(TruncatedText, {
        text
      }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
        localizationKey: text,
        elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionText,
        sx: t => ({
          ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).body,
          minWidth: "0",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap"
        })
      }), typeof text === "string" && copyText ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(CopyButton, {
        text,
        copyLabel
      }) : null]
    }), suffix ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
      localizationKey: suffix,
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionSuffix,
      sx: t => ({
        color: t.colors.$colorMutedForeground,
        ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).caption,
        justifySelf: "flex-end"
      })
    }) : null]
  });
}
function TruncatedText(_ref5) {
  let {
    text
  } = _ref5;
  const {
    onCopy
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Span, {
    elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.lineItemsDescriptionText,
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.textVariants(t).body,
      display: "flex",
      minWidth: "0"
    }),
    onCopy: async e => {
      e.preventDefault();
      await onCopy();
    },
    children: (0,_utils_truncateTextWithEndVisible_js__WEBPACK_IMPORTED_MODULE_6__.truncateWithEndVisible)(text, 15)
  });
}
function CopyButton(_ref6) {
  let {
    text,
    copyLabel = "Copy"
  } = _ref6;
  const {
    onCopy,
    hasCopied
  } = (0,_hooks_useClipboard_js__WEBPACK_IMPORTED_MODULE_5__.useClipboard)(text);
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Button, {
    variant: "unstyled",
    onClick: () => onCopy(),
    sx: t => ({
      color: "inherit",
      width: t.sizes.$4,
      height: t.sizes.$4,
      padding: 0,
      borderRadius: t.radii.$sm,
      "&:focus-visible": {
        outline: "2px solid",
        outlineColor: t.colors.$colorRing
      }
    }),
    focusRing: false,
    "aria-label": hasCopied ? "Copied" : copyLabel,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Icon, {
      size: "sm",
      icon: hasCopied ? _icons_checkmark_js__WEBPACK_IMPORTED_MODULE_7__["default"] : _icons_copy_js__WEBPACK_IMPORTED_MODULE_8__["default"],
      "aria-hidden": true
    })
  });
}
const LineItems = {
  Root,
  Group,
  Title,
  Description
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js":
/*!****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/useNavigateToFlowStart.js ***!
  \****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "useNavigateToFlowStart": () => (/* binding */ useNavigateToFlowStart)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");


//#region src/hooks/useNavigateToFlowStart.ts
const useNavigateToFlowStart = () => {
  const router = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  const navigateToFlowStart = async () => {
    const to = router.indexPath;
    if (to !== router.currentPath) return router.navigate(to);
    if (router.urlStateParam?.path) return router.navigate("/" + router.basePath + router.urlStateParam?.startPath);
  };
  return {
    navigateToFlowStart
  };
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js":
/*!******************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/shield-check.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgShieldCheck)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/shield-check.svg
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
var SvgShieldCheck = function SvgShieldCheck(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M13.25 5.9 8 2.75 2.75 5.9S3 12 7.25 13.25m2.5-2.4 1.4 1.4 2.1-3.5"
  })));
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


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js":
/*!****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/formatDate.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "formatDate": () => (/* binding */ formatDate)
/* harmony export */ });
//#region src/utils/formatDate.ts
function formatDate(date) {
  let format = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : "long";
  let locale = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : "en-US";
  const options = {
    month: format === "short" ? "short" : "long",
    ...(format !== "monthyear" && {
      day: "numeric"
    }),
    ...(format !== "short" && {
      year: "numeric"
    })
  };
  return new Intl.DateTimeFormat(locale, options).format(date);
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/utils/truncateTextWithEndVisible.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "truncateWithEndVisible": () => (/* binding */ truncateWithEndVisible)
/* harmony export */ });
//#region src/utils/truncateTextWithEndVisible.ts
/**
* Truncates a string to show the beginning and the last N characters,
* with an ellipsis in the middle.
*
* @param {string} str - The string to truncate
* @param {number} maxLength - Maximum total length of the truncated string (including ellipsis). Default is 20.
* @param {number} endChars - Number of characters to preserve at the end. Default is 5.
* @return {string} - Truncated string with ellipsis in the middle
*
* @example
* truncateWithEndVisible('this is a very long string') // returns 'this is a ve...ring'
* truncateWithEndVisible('test@email.com', 10) // returns 'te...e.com'
*/
function truncateWithEndVisible(str) {
  let maxLength = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 20;
  let endChars = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 5;
  const ELLIPSIS = "...";
  const ELLIPSIS_LENGTH = 3;
  if (!str) return str;
  const chars = Array.from(str);
  if (chars.length <= maxLength) return str;
  if (maxLength <= endChars + ELLIPSIS_LENGTH) return ELLIPSIS + chars.slice(-endChars).join("");
  const beginLength = maxLength - endChars - ELLIPSIS_LENGTH;
  const beginPortion = chars.slice(0, beginLength).join("");
  const endPortion = chars.slice(-endChars).join("");
  return beginPortion + ELLIPSIS + endPortion;
}

//#endregion


/***/ })

}]);
//# sourceMappingURL=checkout.chunk.js.map