App({
  globalData: {
    userPlans: [],
    currentPlan: null
  },

  onLaunch() {
    const plans = wx.getStorageSync('plans') || [];
    this.globalData.userPlans = plans;
  },

  savePlan(plan) {
    const plans = this.globalData.userPlans;
    const idx = plans.findIndex(p => p.id === plan.id);
    if (idx >= 0) {
      plans[idx] = plan;
    } else {
      plans.unshift(plan);
    }
    this.globalData.userPlans = plans;
    this.globalData.currentPlan = plan;
    wx.setStorageSync('plans', plans);
  },

  deletePlan(planId) {
    this.globalData.userPlans = this.globalData.userPlans.filter(p => p.id !== planId);
    wx.setStorageSync('plans', this.globalData.userPlans);
  }
});