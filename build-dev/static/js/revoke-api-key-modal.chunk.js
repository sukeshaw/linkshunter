"use strict";
(globalThis["webpackChunkclerk_chrome_extension_starter"] = globalThis["webpackChunkclerk_chrome_extension_starter"] || []).push([["revoke-api-key-modal"],{

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js":
/*!******************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js ***!
  \******************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "APIKeyModal": () => (/* binding */ APIKeyModal)
/* harmony export */ });
/* harmony import */ var _elements_Modal_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../elements/Modal.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Modal.js");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "./node_modules/react/index.js");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");




//#region src/components/APIKeys/APIKeyModal.tsx
/**
* Container styles for modals rendered within a custom portal root (e.g., UserProfile or OrganizationProfile).
* When a modalRoot is provided, the modal is scoped to that container rather than the document root,
* requiring different positioning (absolute instead of fixed) and backdrop styling.
*/
const getScopedPortalContainerStyles = modalRoot => {
  return [{
    alignItems: "center"
  }, modalRoot ? t => ({
    position: "absolute",
    insetInlineEnd: 0,
    bottom: 0,
    backgroundColor: "inherit",
    backdropFilter: `blur(${t.sizes.$2})`,
    display: "flex",
    justifyContent: "center",
    minHeight: "100%",
    height: "100%",
    width: "100%",
    borderRadius: t.radii.$lg
  }) : {}];
};
const APIKeyModal = _ref => {
  let {
    modalRoot,
    containerSx,
    ...modalProps
  } = _ref;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_1__.jsx)(_elements_Modal_js__WEBPACK_IMPORTED_MODULE_2__.Modal, {
    ...modalProps,
    portalRoot: modalRoot,
    containerSx: [getScopedPortalContainerStyles(modalRoot), containerSx]
  });
};

//#endregion


/***/ }),

/***/ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/RevokeAPIKeyConfirmationModal.js":
/*!************************************************************************************************!*\
  !*** ./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/RevokeAPIKeyConfirmationModal.js ***!
  \************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "RevokeAPIKeyConfirmationModal": () => (/* binding */ RevokeAPIKeyConfirmationModal)
/* harmony export */ });
/* harmony import */ var _localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../localization/localizationKeys.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/localizationKeys.js");
/* harmony import */ var _localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../localization/makeLocalizable.js */ "./node_modules/@clerk/ui/dist/no-rhc/localization/makeLocalizable.js");
/* harmony import */ var _utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/useFormControl.js */ "./node_modules/@clerk/ui/dist/no-rhc/utils/useFormControl.js");
/* harmony import */ var _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../customizables/elementDescriptors.js */ "./node_modules/@clerk/ui/dist/no-rhc/customizables/elementDescriptors.js");
/* harmony import */ var _elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../elements/Card/index.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Card/index.js");
/* harmony import */ var _elements_Form_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../elements/Form.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/Form.js");
/* harmony import */ var _elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../elements/FormButtons.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormButtons.js");
/* harmony import */ var _elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../elements/FormContainer.js */ "./node_modules/@clerk/ui/dist/no-rhc/elements/FormContainer.js");
/* harmony import */ var _APIKeyModal_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./APIKeyModal.js */ "./node_modules/@clerk/ui/dist/no-rhc/components/APIKeys/APIKeyModal.js");
/* harmony import */ var _clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @clerk/shared/react */ "./node_modules/@clerk/shared/dist/react/index.mjs");
/* harmony import */ var _emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @emotion/react/jsx-runtime */ "./node_modules/@emotion/react/jsx-runtime/dist/emotion-react-jsx-runtime.browser.esm.js");












//#region src/components/APIKeys/RevokeAPIKeyConfirmationModal.tsx
const RevokeAPIKeyConfirmationModal = _ref => {
  let {
    isOpen,
    onOpen,
    onClose,
    apiKeyID,
    apiKeyName,
    onRevokeSuccess,
    modalRoot
  } = _ref;
  const clerk = (0,_clerk_shared_react__WEBPACK_IMPORTED_MODULE_0__.useClerk)();
  const {
    t
  } = (0,_localization_makeLocalizable_js__WEBPACK_IMPORTED_MODULE_1__.useLocalizations)();
  const revokeField = (0,_utils_useFormControl_js__WEBPACK_IMPORTED_MODULE_2__.useFormControl)("apiKeyRevokeConfirmation", "", {
    type: "text",
    label: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.inputLabel"),
    placeholder: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.confirmationText"),
    isRequired: true
  });
  const canSubmit = revokeField.value === (t((0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.confirmationText")) || "Revoke");
  const handleClose = () => {
    onClose();
    revokeField.setValue("");
  };
  const handleSubmit = async e => {
    e.preventDefault();
    if (!apiKeyID || !canSubmit) return;
    await clerk.apiKeys.revoke({
      apiKeyID
    });
    onRevokeSuccess?.();
    handleClose();
  };
  if (!isOpen) return null;
  return /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_APIKeyModal_js__WEBPACK_IMPORTED_MODULE_5__.APIKeyModal, {
    handleOpen: onOpen,
    handleClose,
    canCloseModal: false,
    modalRoot,
    children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Root, {
      role: "alertdialog",
      elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysRevokeModal,
      children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Card_index_js__WEBPACK_IMPORTED_MODULE_6__.Card.Content, {
        sx: t => ({
          textAlign: "start",
          padding: `${t.sizes.$4} ${t.sizes.$5} ${t.sizes.$4} ${t.sizes.$6}`
        }),
        children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormContainer_js__WEBPACK_IMPORTED_MODULE_8__.FormContainer, {
          headerTitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.formTitle", {
            apiKeyName
          }),
          headerSubtitle: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.formHint"),
          children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsxs)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.Root, {
            onSubmit: handleSubmit,
            children: [/* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.ControlRow, {
              elementId: revokeField.id,
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysRevokeModalInput,
              children: /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_Form_js__WEBPACK_IMPORTED_MODULE_9__.Form.PlainInput, {
                ...revokeField.props
              })
            }), /* @__PURE__ */(0,_emotion_react_jsx_runtime__WEBPACK_IMPORTED_MODULE_4__.jsx)(_elements_FormButtons_js__WEBPACK_IMPORTED_MODULE_10__.FormButtons, {
              submitLabel: (0,_localization_localizationKeys_js__WEBPACK_IMPORTED_MODULE_3__.localizationKeys)("apiKeys.revokeConfirmation.formButtonPrimary__revoke"),
              colorScheme: "danger",
              isDisabled: !canSubmit,
              onReset: handleClose,
              elementDescriptor: _customizables_elementDescriptors_js__WEBPACK_IMPORTED_MODULE_7__.descriptors.apiKeysRevokeModalSubmitButton
            })]
          })
        })
      })
    })
  });
};

//#endregion


/***/ })

}]);
//# sourceMappingURL=revoke-api-key-modal.chunk.js.map