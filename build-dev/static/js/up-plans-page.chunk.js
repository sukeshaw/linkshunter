"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["up-plans-page"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PlansPage.js":
/*!********************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/UserProfile/PlansPage.js ***!
  \********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PlansPage": () => (/* binding */ PlansPage)
/* harmony export */ });
/* harmony import */ var _router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../router/RouteContext.js */ "./node_modules/@clerk/ui/dist/no-rhc/router/RouteContext.js");
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../contexts/components/SubscriberType.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/SubscriberType.js");
/* harmony import */ var _contexts_components_PricingTable_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../contexts/components/PricingTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/contexts/components/PricingTable.js");
/* harmony import */ var _elements_Header_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../elements/Header.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Header.js");
/* harmony import */ var _elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/ProfileCard/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/ProfileCard/index.js");
/* harmony import */ var _PricingTable_PricingTable_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../PricingTable/PricingTable.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/PricingTable/PricingTable.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");









//#region src/components/UserProfile/PlansPage.tsx
const PlansPageInternal = () => {
  const {
    navigate
  } = (0,_router_RouteContext_js__WEBPACK_IMPORTED_MODULE_0__.useRouter)();
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsxs)(_elements_ProfileCard_index_js__WEBPACK_IMPORTED_MODULE_2__.ProfileCard.Page, {
    children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.Root, {
      sx: t => ({
        borderBottomWidth: t.borderWidths.$normal,
        borderBottomStyle: t.borderStyles.$solid,
        borderBottomColor: t.colors.$borderAlpha100,
        marginBlockEnd: t.space.$4,
        paddingBlockEnd: t.space.$4
      }),
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.BackLink, {
        onClick: () => void navigate("../", {
          searchParams: new URLSearchParams("tab=subscriptions")
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Header_js__WEBPACK_IMPORTED_MODULE_3__.Header.Title, {
          localizationKey: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_4__.localizationKeys)("userProfile.plansPage.title"),
          textVariant: "h2"
        })
      })
    }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_contexts_components_PricingTable_js__WEBPACK_IMPORTED_MODULE_5__.PricingTableContext.Provider, {
      value: {
        componentName: "PricingTable",
        mode: "modal"
      },
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_PricingTable_PricingTable_js__WEBPACK_IMPORTED_MODULE_6__.PricingTable, {})
    })]
  });
};
const PlansPage = () => {
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_contexts_components_SubscriberType_js__WEBPACK_IMPORTED_MODULE_7__.SubscriberTypeContext.Provider, {
    value: "user",
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(PlansPageInternal, {})
  });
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
//# sourceMappingURL=up-plans-page.chunk.js.map