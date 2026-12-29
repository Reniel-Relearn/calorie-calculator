import { createRecents } from "./logs/recents.js";
import { initializeApp } from "./app.js";
import { createProfileController } from "./profile/profile-controller.js";
import { createProfileService } from "./profile/profile-service.js";
import { createProfileView } from "./profile/profile-view.js";
import { createFoodLogService } from "./logs/food-log-service.js";
import { createDailyController } from "./dashboard/daily-controller.js";
import { createDailyService } from "./dashboard/daily-service.js";
import { createDailyView } from "./dashboard/daily-view.js";
import { createWeeklyController } from "./dashboard/weekly-controller.js";
import { createWeeklyService } from "./dashboard/weekly-service.js";
import { createWeeklyView } from "./dashboard/weekly-view.js";
import { createLogManagementController } from "./logs/log-management-controller.js";
import { createLogManagementView } from "./logs/log-management-view.js";
import { createSettingsController } from "./settings/settings-controller.js";
import { createSettingsService } from "./settings/settings-service.js";
import { createSettingsView } from "./settings/settings-view.js";
import { createTargetHistoryController } from "./settings/target-history-controller.js";
import { createTargetHistoryView } from "./settings/target-history-view.js";
import { createNavigationController } from "./navigation/navigation-controller.js";
import { createNavigationView } from "./navigation/navigation-view.js";
import { releaseEnabled, releaseSource } from "./updates/release-source.js";
import { createUpdateController } from "./updates/update-controller.js";
import { createUpdateView } from "./updates/update-view.js";
import { createWriteGuard } from "./updates/write-guard.js";

export function createPrivateApplication(client, options = {}) {
  let dailyController = null;
  let logManagementController = null;
  let profileController = null;
  let settingsController = null;
  let weeklyController = null;
  let navigation = null;
  let weekReturn = null;
  let lastSavedLog = null;
  let targetHistory = null;
  const writes = createWriteGuard();
  const settingsService = writes.track(createSettingsService(client), ["updateProfile","deleteAccount"]);
  const logs = writes.track(createFoodLogService(client), ["create","update","delete"]);
  targetHistory = createTargetHistoryController({
    service: settingsService,
    view: createTargetHistoryView({
      onLoad: () => targetHistory?.load(),
      onClose: () => targetHistory?.close(),
    }),
  });
  const navigationView = createNavigationView({
    onNavigate: (destination) => navigation?.navigate(destination, { resetToday: destination === "today" }),
  });
  const dailyView = createDailyView({
    onDeleteLog: (log, trigger) => logManagementController?.requestDelete(log, trigger),
    onEditLog: (log, trigger) => logManagementController?.edit(log, trigger),
    onNext: () => dailyController?.next(),
    onPrevious: () => dailyController?.previous(),
    onRetry: () => dailyController?.retry(),
    onSelectDate: (date) => dailyController?.selectDate(date),
    onToday: () => dailyController?.today(),
  });
  dailyController = createDailyController({
    service: createDailyService(client),
    view: dailyView,
  });
  const weeklyView = createWeeklyView({
    onDay(date, link) {
      weekReturn = { link, top: window.scrollY };
      if (navigation.navigate("today")) dailyController.selectDate(date);
    },
    onCurrent: () => weeklyController?.current(),
    onNext: () => weeklyController?.next(),
    onPrevious: () => weeklyController?.previous(),
    onRetry: () => weeklyController?.retry(),
  });
  weeklyController = createWeeklyController({
    service: createWeeklyService(client),
    view: weeklyView,
  });
  const logManagementView = createLogManagementView({
    onCancelDelete: () => logManagementController?.cancelDelete(),
    onCancelEdit: () => logManagementController?.cancelEdit(),
    onConfirmDelete: () => logManagementController?.confirmDelete(),
    onSubmitEdit: (values) => logManagementController?.submitEdit(values),
  });
  logManagementController = createLogManagementController({
    service: logs,
    view: logManagementView,
    onChanged: (detail) => {
      recents.refresh();
      dailyController.handleFoodLogChanged(detail);
      weeklyController.handleFoodLogChanged(detail);
    },
  });
  const settingsView = createSettingsView({
    onClose: () => settingsController?.close(),
    onDeleteAccount: (values) => settingsController?.deleteAccount(values),
    onOpen: () => navigation?.navigate("settings"),
    onClosed: () => navigation?.returnFromSettings(),
    onSubmit: (values) => settingsController?.submit(values),
  }, options.captcha);
  const environment = import.meta.env?.VITE_APP_ENV;
  const enabled = releaseEnabled(environment, window.location.origin, import.meta.env?.VITE_RELEASE_NOTICES);
  const source = options.releaseSource ?? (enabled ? releaseSource(client, environment, __CALORIECHECK_BUILD__) : null);
  const updates = source && createUpdateController(source, createUpdateView(settingsView, writes));
  settingsController = createSettingsController({
    service: settingsService,
    view: settingsView,
    onAccountDeleted: options.onAccountDeleted,
    onProfileSaved: (profile, target, result) => {
      if (result.targetChanged) {
        profileController.refresh({announcement: "Settings saved. A new calorie target is now effective.", focus:false});
      } else {
        profileView.showHome(profile, target, {announcement: "Display name updated.", focus:false});
      }
    },
  });
  navigation = createNavigationController({
    view: navigationView,
    onChange: (destination, { focus, resetToday }) => {
      if (destination === "week" && weekReturn) {
        const { link, top } = weekReturn;
        weekReturn = null;
        if (link.isConnected) {
          link.focus({preventScroll:true});
          window.scrollTo({top, behavior:"instant"});
        }
      }
      if (resetToday) dailyController.today();
      if (destination === "settings") {
        if (document.getElementById("settings-panel").hidden) settingsView.resume({ focus });
      } else {
        settingsView.hide();
        targetHistory.close();
      }
    },
  });

  if (typeof document !== "undefined") {
    document.addEventListener("caloriecheck:food-log-saved", (event) => {
      dailyController.handleFoodLogSaved(event.detail);
      weeklyController.handleFoodLogSaved(event.detail);
    });
  }

  const calculator = initializeApp({
    foodLogService: logs,
    onViewTodayLog: async () => {
      if (!navigation.navigate("today", { focus: false })) return;
      await dailyController.today();
      dailyView.focusSavedLog(lastSavedLog?.localDate);
    },
    onFoodLogSaved: (log) => {
      lastSavedLog = log;
      recents.refresh();
      if (typeof document === "undefined" || typeof CustomEvent === "undefined") {
        return;
      }
      document.dispatchEvent(
        new CustomEvent("caloriecheck:food-log-saved", {
          detail: { id: log.id, localDate: log.localDate },
        }),
      );
    },
  });
  const recents = createRecents(client, calculator.reviewRecent);
  const profileView = createProfileView({
    onHomeShown(options) {
      navigation.activate(options);
      updates?.start();
    },
    onRetry: () => profileController?.retry(),
    onSubmit: (values) => profileController?.submit(values),
  });
  profileController = createProfileController({
    service: createProfileService(client),
    view: profileView,
    onProfileReady: (profile, target) => {
      recents.refresh(profile.userId);
      calculator.activateFoodLogging(profile);
      dailyController.activate(profile);
      weeklyController.activate(profile);
      settingsController.activate(profile, target);
      targetHistory.activate(profile);
    },
    onProfileUnavailable: () => {
      updates?.stop();
      weekReturn = null;
      recents.refresh(null);
      lastSavedLog = null;
      navigation.suspend();
      calculator.deactivateFoodLogging();
      dailyController.reset();
      weeklyController.reset();
      logManagementController.reset();
      settingsController.reset();
      targetHistory.reset();
    },
  });

  return Object.freeze({
    activate(user, options) {
      // A repeated same-owner sign-in notification must not destroy a pending edit.
      if (!settingsView.hasDraft(user.id)) return profileController.activate(user, options);
    },
    initialize() {
      updates?.stop();
      navigation.reset();
      profileController.reset();
      logManagementController.reset();
      settingsController.reset();
      calculator.initialize();
    },
  });
}
