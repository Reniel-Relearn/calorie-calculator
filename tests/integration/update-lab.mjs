import { mount } from "./mobile-fixture.mjs";
import { liveBuild } from "../../js/updates/release-source.js";

const mode = () => localStorage.getItem("lab-mode");
const source = {
  environment:"lab", running:__CALORIECHECK_BUILD__,
  async read() {
    if (mode() === "offline") throw Error();
    return JSON.parse(localStorage.getItem("lab-release"));
  },
  live(signal) {
    if (mode() === "fail") throw Error();
    return liveBuild("/version.json", signal);
  },
  subscribe(callback) {
    function receive(event) {
      if (event.key === "lab-event") callback(event.newValue);
    }
    addEventListener("storage", receive);
    callback();
    return () => removeEventListener("storage", receive);
  },
};

function setAmount(row, quantity) {
  Object.assign(row,{entered_quantity:quantity, normalized_amount:quantity, calories_kcal:quantity*1.29,
    calculation_snapshot:{schemaVersion:"1.0.0",food:{id:row.food_id},calculation:{},
      reference:{amount:100,unit:"g",nutrition:{caloriesKcal:129}},
      serving:{enteredUnit:"grams",normalizedUnit:"g",conversionType:"direct-grams"}}});
}
mount({
  source,
  logout() { window.runtime.initialize(); document.getElementById("protected-app").hidden = true; },
  restore(row, profile) {
    setAmount(row,Number(localStorage.getItem("lab-quantity")) || 150);
    profile.weight_kg = Number(localStorage.getItem("lab-weight")) || 70;
  },
  async save(name, args, row, profile, target) {
    if (mode() === "pending") await new Promise(resolve => setTimeout(resolve,8000));
    if (mode() === "reject") return {error:{code:"TEST"}};
    if (name === "update_profile_settings") {
      profile.weight_kg = args.p_weight_kg;
      profile.display_name = args.p_display_name;
      localStorage.setItem("lab-weight", profile.weight_kg);
      return {data:{profile,target}};
    }
    if (name === "update_food_log") {
      setAmount(row,args.p_entered_quantity);
      localStorage.setItem("lab-quantity",row.entered_quantity);
    }
    return {data:{log:row}};
  },
});
