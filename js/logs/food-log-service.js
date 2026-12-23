import { mapLogRow } from "./log-row.js";

function failure(code, error = null) {
  return { ok: false, code, error };
}

function isAuthenticationError(error) {
  return error?.code === "42501" || error?.status === 401 || error?.status === 403;
}

function writeFailure(error, fallback) {
  if (isAuthenticationError(error)) return failure("SESSION_REQUIRED", error);
  if (error?.code === "22003") return failure("LOG_OUT_OF_RANGE", error);
  if (error?.code === "23514" || error?.code === "22023") {
    return failure("LOG_INVALID_ENTRY", error);
  }
  if (/failed to fetch|networkerror|network request failed|connection interrupted|load failed/i.test(error?.message)) {
    return failure("LOG_NETWORK_ERROR", error);
  }
  return failure(fallback, error);
}

function savedNutrient(value) {
  return value === null ? null : Number(value);
}

function normalizeLog(row) {
  if (!row) return null;
  return mapLogRow(row, savedNutrient);
}

export function createFoodLogService(client) {
  return Object.freeze({
    async create(command) {
      let result;
      try {
        result = await client.rpc("create_food_log", {
          p_calculation_snapshot: command.calculationSnapshot,
          p_calories_kcal: command.caloriesKcal,
          p_carbohydrates_g: command.carbohydratesG,
          p_consumed_at: command.consumedAt,
          p_entered_descriptor: command.enteredDescriptor,
          p_entered_quantity: command.enteredQuantity,
          p_entered_unit: command.enteredUnit,
          p_fat_g: command.fatG,
          p_fiber_g: command.fiberG,
          p_food_id: command.foodId,
          p_food_name_snapshot: command.foodNameSnapshot,
          p_local_date: command.localDate,
          p_normalized_amount: command.normalizedAmount,
          p_normalized_unit: command.normalizedUnit,
          p_nutrition_dataset_version: command.nutritionDatasetVersion,
          p_protein_g: command.proteinG,
          p_request_id: command.requestId,
          p_sodium_mg: command.sodiumMg,
          p_source_reference: command.sourceReference,
          p_sugar_g: command.sugarG,
          p_timezone_at_entry: command.timezoneAtEntry,
        });
      } catch (error) {
        return writeFailure(error, "LOG_SAVE_FAILED");
      }

      if (result.error) {
        return writeFailure(result.error, "LOG_SAVE_FAILED");
      }
      if (!result.data?.log) return failure("LOG_SAVE_FAILED");

      return {
        ok: true,
        idempotent: result.data.idempotent === true,
        log: normalizeLog(result.data.log),
      };
    },

    async update(command) {
      let result;
      try {
        result = await client.rpc("update_food_log", {
          p_calculation_snapshot: command.calculationSnapshot,
          p_calories_kcal: command.caloriesKcal,
          p_carbohydrates_g: command.carbohydratesG,
          p_consumed_at: command.consumedAt,
          p_entered_descriptor: command.enteredDescriptor,
          p_entered_quantity: command.enteredQuantity,
          p_entered_unit: command.enteredUnit,
          p_fat_g: command.fatG,
          p_fiber_g: command.fiberG,
          p_local_date: command.localDate,
          p_log_id: command.id,
          p_normalized_amount: command.normalizedAmount,
          p_normalized_unit: command.normalizedUnit,
          p_protein_g: command.proteinG,
          p_sodium_mg: command.sodiumMg,
          p_sugar_g: command.sugarG,
          p_timezone_at_entry: command.timezoneAtEntry,
        });
      } catch (error) {
        return writeFailure(error, "LOG_UPDATE_FAILED");
      }

      if (result.error) {
        return writeFailure(result.error, "LOG_UPDATE_FAILED");
      }
      if (!result.data?.log) return failure("LOG_UPDATE_FAILED");

      return {
        ok: true,
        log: normalizeLog(result.data.log),
        previousLocalDate: result.data.previousLocalDate,
      };
    },

    async delete(logId) {
      let result;
      try {
        result = await client
          .from("food_logs")
          .delete()
          .eq("id", logId)
          .select("id,local_date")
          .maybeSingle();
      } catch (error) {
        return failure("LOG_DELETE_FAILED", error);
      }

      if (result.error) {
        return failure(
          isAuthenticationError(result.error)
            ? "SESSION_REQUIRED"
            : "LOG_DELETE_FAILED",
          result.error,
        );
      }
      if (!result.data) return failure("LOG_NOT_FOUND");

      return {
        ok: true,
        id: result.data.id,
        localDate: result.data.local_date,
      };
    },
  });
}
