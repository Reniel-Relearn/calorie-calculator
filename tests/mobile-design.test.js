import test from "node:test";
import assert from "node:assert/strict";
import { distinctRecent } from "../js/logs/recents.js";
import { weekMetrics } from "../js/dashboard/week-chart.js";
import { maskEmail } from "../js/settings/overview.js";
import { createApplicationController } from "../js/app.js";
import { foods } from "../data/foods.js";

test("newest entry wins per food, maximum three distinct suggestions", () => {
  const rows = ["a","a",null,"b","c","d"].map((foodId,i)=>({foodId,i}));
  assert.deepEqual(distinctRecent(rows),[rows[0],rows[3],rows[4]]);
});
test("weekly totals use elapsed dates and count logged zero independently", () => {
  const rows = [[0,0],[1,0],[3,123.25],[2,900]].map(([entryCount,caloriesKcal],i)=>({
    isFuture:i===3, totals:{entryCount,caloriesKcal},
  }));
  assert.deepEqual(weekMetrics(rows),{total:123.25,days:2,elapsed:3});
});
test("profile summary masks local part and handles missing email", () => {
  assert.equal(maskEmail("tester@example.test"),"t•••@example.test");
  assert.equal(maskEmail(""),"Signed in");
});
test("recent review recalculates current catalog facts and rejects incompatible snapshots", () => {
  const food = foods.find(entry=>entry.id==="cooked-white-rice");
  const calls = [];
  const ui = {
    setAnalysisBusy(){}, reset(){}, showState(){},
    renderSuccess(result){calls.push(result.food.id)}, showInvalid(){calls.push("invalid")},
  };
  const controller = createApplicationController(ui,foods);
  const log = Object.freeze({foodId:food.id,enteredUnit:"grams",enteredQuantity:50,caloriesKcal:0,calculationSnapshot:{food}});
  controller.reviewRecent(log);
  controller.reviewRecent({...log,foodId:"missing"});
  controller.reviewRecent({...log,enteredUnit:"milliliters"});
  controller.reviewRecent({...log,calculationSnapshot:{food:{...food,preparation:"other"}}});
  assert.deepEqual(calls,[food.id,"invalid","invalid","invalid"]);
});
