// Development-only presentation checks after the real account has been deleted.
// These views have no persistence handlers and never represent authenticated access tests.
export async function auditConditionalDesignStates(page) {
  await page.callFunction(async function () {
    const [{createAuthUI},{createProfileView},{createNavigationView},{createUI},
      {createDailyView},{createWeeklyView},{buildDailySummary},{calculateEnergyTarget},
      {foods},{convertServing},{calculateNutrition}] = await Promise.all([
      import('/js/auth/auth-ui.js'),import('/js/profile/profile-view.js'),import('/js/navigation/navigation-view.js'),
      import('/js/ui.js'),import('/js/dashboard/daily-view.js'),import('/js/dashboard/weekly-view.js'),
      import('/js/dashboard/daily-summary.js'),import('/js/targets/energy-target.js'),
      import('/data/foods.js'),import('/js/serving-converter.js'),import('/js/nutrition-calculator.js'),
    ]);
    const noop=()=>{};
    const handlers=new Proxy({}, {get:()=>noop});
    const captcha={prepare:noop,reset:noop,getToken:()=>({ok:false,code:'CAPTCHA_REQUIRED'})};
    const servingInput={quantity:150,unit:'grams',servingDescriptor:null};
    const food=foods.find(food=>food.id==='grilled-chicken-breast');
    const conversion=convertServing(food,servingInput);
    const nutrition=calculateNutrition(food,conversion);
    window.__d6Views={
      auth:createAuthUI(handlers,captcha),profile:createProfileView(handlers),nav:createNavigationView(handlers),
      ui:createUI(handlers),daily:createDailyView(handlers),week:createWeeklyView(handlers),
      buildDailySummary,calculateEnergyTarget,
      result:{food:{...food,name:'Rendering fixture: unavailable nutrient',sourceName:'Presentation fixture',sourceReference:'Not a food record'},
        servingInput,conversion,nutritionCalculation:{...nutrition,nutrition:{...nutrition.nutrition,sugarG:null}}},
    };
    document.body.dataset.designFixture='true';
  }.toString());
  for (const kind of ['session-checking','profile-loading','profile-error','target-ineligible','analyzing',
    'missing-result','log-pending','log-session-error','daily-loading','daily-at-target-partial',
    'daily-above-target','daily-session-error','weekly-loading','weekly-session-error']) {
    await page.callFunction(function (kind) {
      const v=window.__d6Views;
      const date='2026-12-05';
      const now=new Date('2026-12-05T12:00:00Z');
      const context={selectedDate:date,today:date};
      const week={selectedWeekStart:'2026-11-30',selectedWeekEnd:'2026-12-06',currentWeekStart:'2026-11-30'};
      if(kind==='session-checking') {v.auth.showState('SESSION_CHECKING',{focus:false}); return;}
      if(kind.startsWith('profile-') || kind==='target-ineligible') {
        v.nav.setReady(false);
        v.auth.showAuthenticated({email:'rendering-fixture@example.test'},{focus:false});
        if(kind==='profile-loading') v.profile.showLoading({focus:false});
        if(kind==='profile-error') v.profile.showLoadError();
        if(kind==='target-ineligible') {
          v.profile.showOnboarding({timezoneName:'Asia/Manila',focus:false});
          v.profile.showTargetOutcome(v.calculateEnergyTarget({ageYears:17,sexForEnergyEquation:'female',
            heightCm:165,weightKg:63,activityCategory:'low_active',goalType:'maintain',lifeStageEligibilityConfirmed:true}));
        }
        return;
      }
      v.profile.reset();
      v.nav.setReady(true);
      if(['analyzing','missing-result','log-pending','log-session-error'].includes(kind)) {
        v.nav.show('analyze',{focus:false}); document.getElementById('app').hidden=false;
        if(kind==='analyzing') { v.ui.showState('ANALYZING',{focus:false}); v.ui.setAnalysisBusy(true); }
        else {
          v.ui.setAnalysisBusy(false); v.ui.renderSuccess(v.result,{focus:false}); v.ui.setFoodLogBusy(false);
          if(kind==='log-pending') v.ui.setFoodLogBusy(true);
          if(kind==='log-session-error') v.ui.showFoodLogError('Your session has ended. Log in again before saving food.');
        }
      } else if(kind.startsWith('daily-')) {
        v.nav.show('today',{focus:false}); document.getElementById('profile-home').hidden=false;
        document.getElementById('profile-home-greeting').textContent='Rendering fixture only';
        if(kind==='daily-loading') v.daily.showLoading(context);
        else if(kind==='daily-session-error') v.daily.showError({...context,sessionExpired:true});
        else {
          const logs=[0,1].map(i=>({id:`fixture-${i}`,localDate:date,consumedAt:'2026-12-05T04:00:00Z',timezoneAtEntry:'Asia/Manila',
            foodNameSnapshot:'Rendering fixture: long food name with explicit missing and zero nutrients',enteredQuantity:100,enteredUnit:'grams',
            normalizedAmount:100,normalizedUnit:'g',caloriesKcal:400,proteinG:i?null:10,carbohydratesG:0,fatG:null,fiberG:0,sugarG:null,sodiumMg:0}));
          v.daily.showSummary(v.buildDailySummary({logs,targets:[{targetKcal:kind==='daily-above-target'?700:800,effectiveFrom:'2026-12-04T00:00:00Z'}],
            selectedDate:date,timezoneName:'Asia/Manila',now}));
        }
      } else {
        v.nav.show('week',{focus:false});
        if(kind==='weekly-loading') v.week.showLoading(week);
        else v.week.showError({...week,sessionExpired:true});
      }
    }.toString(),[kind]);
    await page.capture(`d6-fixture-${kind}`);
  }
}
