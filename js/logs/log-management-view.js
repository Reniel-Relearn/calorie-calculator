import { fieldQuantityError, renderQuantityError } from "../quantity-field.js";
import { formatLoggedServing } from "../dashboard/daily-view.js";

function requiredElement(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing required log-management element: #${id}`);
  return element;
}

function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
}

export function createLogManagementView(handlers) {
  let returnFocus = null;
  function rememberFocus(trigger) { returnFocus = trigger ?? document.activeElement; }
  function restoreFocus() {
    const trigger = returnFocus;
    requestAnimationFrame(() => {
      if (trigger?.isConnected && !trigger.closest("[hidden]")) trigger.focus();
      else {
        const logHeading = document.getElementById("daily-log-heading");
        const fallback = logHeading && !logHeading.closest("[hidden]")
          ? logHeading : document.getElementById("daily-heading");
        if (fallback && !fallback.closest("[hidden]")) fallback.focus();
      }
    });
  }
  const elements = {
    announcement: requiredElement("log-management-announcement"),
    deleteCancel: requiredElement("log-delete-cancel"),
    deleteConfirm: requiredElement("log-delete-confirm"),
    deleteDialog: requiredElement("log-delete-dialog"),
    deleteError: requiredElement("log-delete-error"),
    deleteName: requiredElement("log-delete-name"),
    editCancel: requiredElement("log-edit-cancel"),
    editDate: requiredElement("log-edit-date"),
    editDialog: requiredElement("log-edit-dialog"),
    editError: requiredElement("log-edit-error"),
    editForm: requiredElement("log-edit-form"),
    editName: requiredElement("log-edit-name"),
    editQuantity: requiredElement("log-edit-quantity"),
    editServing: requiredElement("log-edit-serving"),
    editSubmit: requiredElement("log-edit-submit"),
    editTime: requiredElement("log-edit-time"),
  };

  let editUnit;
  const quantityRegion = requiredElement("log-quantity-error");
  function validateEditQuantity() {
    const message = fieldQuantityError(elements.editQuantity, editUnit);
    renderQuantityError(elements.editQuantity, quantityRegion, message);
    elements.editSubmit.disabled = Boolean(message) || elements.editQuantity.disabled;
    return !elements.editSubmit.disabled;
  }
  elements.editQuantity.addEventListener("input", validateEditQuantity);
  elements.editForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateEditQuantity()) return;
    handlers.onSubmitEdit({
      localDate: elements.editDate.value,
      localTime: elements.editTime.value,
      quantity: elements.editQuantity.value,
    });
  });
  elements.editCancel.addEventListener("click", handlers.onCancelEdit);
  elements.deleteCancel.addEventListener("click", handlers.onCancelDelete);
  elements.deleteConfirm.addEventListener("click", handlers.onConfirmDelete);
  elements.editDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    handlers.onCancelEdit();
  });
  elements.deleteDialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    handlers.onCancelDelete();
  });
  for (const dialog of [elements.editDialog, elements.deleteDialog]) {
    dialog.addEventListener("keydown", (event) => {
      if (dialog.getAttribute("aria-busy") === "true" && event.key === "Escape") event.preventDefault();
    });
  }

  return Object.freeze({
    clearEditError() {
      elements.editError.hidden = true;
      elements.editError.textContent = "";
    },
    closeDelete() { closeDialog(elements.deleteDialog); restoreFocus(); },
    closeEdit() { closeDialog(elements.editDialog); restoreFocus(); },
    openDelete(log, trigger) {
      rememberFocus(trigger);
      elements.deleteError.hidden = true;
      elements.deleteError.textContent = "";
      elements.deleteName.textContent = log.foodNameSnapshot;
      openDialog(elements.deleteDialog);
      requestAnimationFrame(() => elements.deleteCancel.focus());
    },
    openEdit(log, localFields, trigger) {
      rememberFocus(trigger);
      this.clearEditError();
      elements.editName.textContent = log.foodNameSnapshot;
      elements.editServing.textContent = `Saved serving basis: ${formatLoggedServing(log)}. The unit and source snapshot stay fixed.`;
      editUnit = log.enteredUnit;
      elements.editQuantity.value = String(log.enteredQuantity);
      validateEditQuantity();
      elements.editDate.value = localFields.localDate;
      elements.editTime.value = localFields.localTime;
      openDialog(elements.editDialog);
      requestAnimationFrame(() => elements.editQuantity.focus());
    },
    reset() {
      returnFocus = null;
      closeDialog(elements.editDialog);
      closeDialog(elements.deleteDialog);
      elements.editForm.reset();
      editUnit = null;
      renderQuantityError(elements.editQuantity, quantityRegion, null);
      elements.editName.textContent = "";
      elements.editServing.textContent = "";
      elements.deleteName.textContent = "";
      elements.editError.textContent = "";
      elements.deleteError.textContent = "";
      elements.announcement.textContent = "";
    },
    setDeleteBusy(isBusy) {
      elements.deleteDialog.setAttribute("closedby", isBusy ? "none" : "closerequest");
      elements.deleteDialog.setAttribute("aria-busy", String(isBusy));
      elements.deleteCancel.disabled = isBusy;
      elements.deleteConfirm.disabled = isBusy;
      elements.deleteConfirm.setAttribute("aria-busy", String(isBusy));
      elements.deleteConfirm.textContent = isBusy ? "Deleting…" : "Delete Entry";
    },
    setEditBusy(isBusy) {
      elements.editDialog.setAttribute("closedby", isBusy ? "none" : "closerequest");
      elements.editDialog.setAttribute("aria-busy", String(isBusy));
      for (const field of elements.editForm.elements) field.disabled = isBusy;
      if (!isBusy && elements.editDialog.open) validateEditQuantity();
      elements.editSubmit.setAttribute("aria-busy", String(isBusy));
      elements.editSubmit.textContent = isBusy ? "Saving…" : "Save Changes";
    },
    showDeleteError(message) {
      elements.deleteError.textContent = message;
      elements.deleteError.hidden = false;
      elements.deleteError.focus();
    },
    showEditError(message) {
      elements.editError.textContent = message;
      elements.editError.hidden = false;
      elements.editError.focus();
    },
    showPageMessage(message) {
      elements.announcement.textContent = "";
      requestAnimationFrame(() => {
        elements.announcement.textContent = message;
      });
    },
  });
}
