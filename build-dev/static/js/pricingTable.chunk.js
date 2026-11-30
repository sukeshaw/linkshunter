"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["pricingTable"],{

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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/PricingTable/index.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/PricingTable/index.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PricingTable": () => (/* reexport safe */ _PricingTable_js__WEBPACK_IMPORTED_MODULE_0__.PricingTable)
/* harmony export */ });
/* harmony import */ var _PricingTable_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./PricingTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PricingTable/PricingTable.js");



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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/elements/Avatar.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Avatar": () => (/* binding */ Avatar)
/* harmony export */ });
/* harmony import */ var _styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../styledSystem/common.js */ "./node_modules/@clerk/ui/dist/no-rhc/styledSystem/common.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _customizables_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../customizables/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/index.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");






//#region src/elements/Avatar.tsx
const SPINNER_DELAY_MS = 150;
const SPINNER_MIN_DURATION_MS = 400;
const Avatar = props => {
  const {
    size = () => 26,
    title,
    initials,
    imageUrl,
    rounded = true,
    imageFetchSize = 80,
    sx,
    boxElementDescriptor,
    imageElementDescriptor,
    showLoadingSpinner = false
  } = props;
  const [error, setError] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [loaded, setLoaded] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const [spinnerVisible, setSpinnerVisible] = react__WEBPACK_IMPORTED_MODULE_0__.useState(false);
  const spinnerShownAtRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  const loadTimerRef = react__WEBPACK_IMPORTED_MODULE_0__.useRef(null);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    setLoaded(false);
    setError(false);
    setSpinnerVisible(false);
    spinnerShownAtRef.current = null;
    return () => {
      if (loadTimerRef.current) {
        clearTimeout(loadTimerRef.current);
        loadTimerRef.current = null;
      }
    };
  }, [imageUrl]);
  react__WEBPACK_IMPORTED_MODULE_0__.useEffect(() => {
    if (!showLoadingSpinner || !imageUrl || loaded || error) return;
    const timer = setTimeout(() => {
      setSpinnerVisible(true);
      spinnerShownAtRef.current = Date.now();
    }, SPINNER_DELAY_MS);
    return () => clearTimeout(timer);
  }, [showLoadingSpinner, imageUrl, loaded, error]);
  /**
  * Prevents the loading spinner from appearing and disappearing too quickly
  */
  const handleImageLoad = react__WEBPACK_IMPORTED_MODULE_0__.useCallback(() => {
    if (spinnerShownAtRef.current) {
      const remaining = SPINNER_MIN_DURATION_MS - (Date.now() - spinnerShownAtRef.current);
      if (remaining > 0) {
        loadTimerRef.current = setTimeout(() => {
          loadTimerRef.current = null;
          setLoaded(true);
        }, remaining);
        return;
      }
    }
    setLoaded(true);
  }, []);
  const isLoading = showLoadingSpinner && spinnerVisible && imageUrl && !loaded && !error;
  const ImgOrFallback = initials && (!imageUrl || error) ? /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(InitialsAvatarFallback, {
    initials
  }) : /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Image, {
    elementDescriptor: [imageElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarImage],
    title,
    alt: `${title}'s logo`,
    src: imageUrl || "",
    decoding: "sync",
    sx: {
      objectFit: "cover",
      width: "100%",
      height: "100%",
      opacity: showLoadingSpinner ? loaded ? 1 : 0 : 1,
      transition: "opacity 0.2s ease-in-out"
    },
    onError: () => setError(true),
    onLoad: handleImageLoad,
    size: imageFetchSize
  });
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
    as: "span",
    elementDescriptor: [boxElementDescriptor, _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_3__.descriptors.avatarBox],
    sx: [t => ({
      flexShrink: 0,
      borderRadius: rounded ? t.radii.$circle : t.radii.$avatar,
      overflow: "hidden",
      width: size(t),
      height: size(t),
      backgroundColor: t.colors.$avatarBackground,
      backgroundClip: "padding-box",
      position: "relative"
    }), sx],
    children: [ImgOrFallback, isLoading && /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Flex, {
      as: "span",
      sx: t => ({
        position: "absolute",
        inset: 0,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: t.colors.$avatarBackground
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Spinner, {
        size: "sm",
        colorScheme: "neutral"
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Box, {
      as: "span",
      sx: t => ({
        overflow: "hidden",
        background: t.colors.$colorShimmer,
        position: "absolute",
        top: 0,
        left: 0,
        width: "25%",
        height: "100%",
        transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
        transform: "var(--cl-shimmer-hover-transform, skewX(-45deg) translateX(-300%))",
        ":after": {
          display: "block",
          boxSizing: "border-box",
          content: "''",
          position: "absolute",
          top: 0,
          left: 0,
          width: "400%",
          height: "100%",
          transform: "var(--cl-shimmer-hover-after-transform, skewX(45deg) translateX(75%))",
          transition: `all ${t.transitionDuration.$slow} ${t.transitionTiming.$easeOut}`,
          borderWidth: t.borderWidths.$heavy,
          borderStyle: t.borderStyles.$solid,
          borderColor: t.colors.$colorShimmer,
          borderRadius: rounded ? t.radii.$circle : t.radii.$avatar
        }
      })
    })]
  });
};
const InitialsAvatarFallback = props => {
  const initials = props.initials;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_customizables_index_js__WEBPACK_IMPORTED_MODULE_2__.Text, {
    as: "span",
    sx: t => ({
      ..._styledSystem_common_js__WEBPACK_IMPORTED_MODULE_4__.common.centeredFlex("inline-flex"),
      width: "100%",
      color: t.colors.$colorForeground
    }),
    children: initials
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

/***/ "./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/hooks/usePrefersReducedMotion.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "usePrefersReducedMotion": () => (/* binding */ usePrefersReducedMotion)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/hooks/usePrefersReducedMotion.ts
const mediaQueryNoPreference = "(prefers-reduced-motion: no-preference)";
function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => typeof window === "undefined" || !window.matchMedia(mediaQueryNoPreference).matches);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const mediaQueryList = window.matchMedia(mediaQueryNoPreference);
    const listener = () => {
      setPrefersReducedMotion(!mediaQueryList.matches);
    };
    listener();
    if ("addEventListener" in mediaQueryList) {
      mediaQueryList.addEventListener("change", listener);
      return () => mediaQueryList.removeEventListener("change", listener);
    }
    mediaQueryList.addListener(listener);
    return () => mediaQueryList.removeListener(listener);
  }, []);
  return prefersReducedMotion;
}

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js":
/*!***************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/checkmark.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgCheckmark)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/checkmark.svg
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
var SvgCheckmark = function SvgCheckmark(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "m4.25 8.75 3 3 4.5-7.5"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/plus.js":
/*!**********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/plus.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgPlus)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/plus.svg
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
var SvgPlus = function SvgPlus(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M8 3.75V8m0 0v4.25M8 8h4.25M8 8H3.75"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/user-circle.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/user-circle.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgUserCircle)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/user-circle.svg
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
var SvgUserCircle = function SvgUserCircle(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M11.179 12.179A4.24 4.24 0 0 0 8 10.75a4.24 4.24 0 0 0-3.179 1.429m6.358 0a5.25 5.25 0 1 0-6.357 0m6.357 0A5.23 5.23 0 0 1 8 13.25c-1.195 0-2.296-.4-3.179-1.071M9.25 7a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0"
  })));
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/icons/users.js":
/*!***********************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/icons/users.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ SvgUsers)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");


//#region src/icons/users.svg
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
var SvgUsers = function SvgUsers(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("svg", _extends({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 16 16"
  }, props), _path || (_path = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__.createElement("path", {
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: 1.5,
    d: "M10.402 6a1.75 1.75 0 0 0 0-3M9.5 13.25h2.949c.512 0 .893-.45.782-.926l-.208-.89a3.4 3.4 0 0 0-1.27-1.934m-3.503-5a1.75 1.75 0 1 1-3.5 0 1.75 1.75 0 0 1 3.5 0m-5.48 7.824.208-.89C3.344 9.867 4.808 8.75 6.5 8.75s3.156 1.116 3.523 2.685l.208.89c.11.474-.27.925-.782.925H3.551c-.512 0-.893-.45-.782-.926"
  })));
};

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
//# sourceMappingURL=pricingTable.chunk.js.map