// Shared synthetic shell for DOM regressions and the loopback update lab.
export async function mount(simulation) {
  const {createPrivateApplication} = await import("/js/private-app.js");
  const {createAuthUI} = await import("/js/auth/auth-ui.js");
  const user = {id:"fixture", email:"local@example.test"};
  const captcha = { reset(){},prepare(){} };
  const auth = createAuthUI({onLogout(){if (simulation) return simulation.logout(); throw Error("Unexpected logout")}}, captcha);
  const profile = { user_id:user.id, display_name:"Local Reviewer", date_of_birth:"1990-03-10",
    height_cm:171, weight_kg:70, sex_for_energy_equation:"female", activity_category:"inactive", goal_type:"maintain", timezone_name:"UTC" };
  const target = { id:"fixture-target", target_kcal:1800, maintenance_kcal:1800, goal_type:"maintain", activity_category:"inactive",
    methodology:"nasem-dri-energy-2023-eer", methodology_version:"test", effective_from:"2020-01-01T00:00:00Z",effective_to:null };
  const now = new Date().toISOString();
  const logs = [{id:"fixture-log",food_id:"cooked-white-rice",food_name_snapshot:"Cooked white rice",
    entered_unit:"grams", entered_quantity:100,normalized_amount:100,normalized_unit:"g",
    local_date:now.slice(0,10),consumed_at:now,timezone_at_entry:"UTC", calories_kcal:129,
    protein_g:null,fat_g:0,carbohydrates_g:null,sodium_mg:null,sugar_g:null,fiber_g:null}];
  simulation?.restore(logs[0], profile);
  window.writes = [];
  window.runtime = createPrivateApplication({
    from(table) {
      let data = table==="profiles"?[profile]:table==="food_logs"?logs:[target];
      return {
        select(){return this},order(){return this},is(){return this},
        eq(key,value){if(key==="local_date") data=data.filter(row=>row[key]===value);return this},
        gte(key,value){data=data.filter(row=>row[key]>=value);return this},
        lte(key,value){data=data.filter(row=>row[key]<=value);return this},
        limit(){return {data}},range(){return {data}},maybeSingle(){return {data:data[0]}},
      };
    },
    async rpc(name,args) {
      if (simulation) return simulation.save(name, args, logs[0], profile, target);
      window.writes.push([name,args]);
      if (window.failOnce) { window.failOnce=false;return {error:{code:"TEST"}}; }
      if (name==="create_food_log") return {data:{log:logs[0]}};
      if (name!=="update_profile_settings") throw Error("Unexpected request");
      profile.display_name=args.p_display_name;
      profile.weight_kg=args.p_weight_kg;
      return {data:{profile,target,targetChanged:args.p_target_kcal!=null}};
    },
  },{captcha, releaseSource:simulation?.source});
  // A fresh authenticated shell activates directly. initialize() clears the
  // route on logout or an account change.
  if (!simulation) window.runtime.initialize();
  auth.showAuthenticated(user);
  await window.runtime.activate(user);
}
