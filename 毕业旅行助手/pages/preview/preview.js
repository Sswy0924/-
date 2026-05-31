const engine = require('../../utils/engine.js');

Page({
  data: { plan: null },

  onLoad(options) {
    const { planId } = options;
    if (!planId) return;

    // 从本地存储查找方案
    const app = getApp();
    const plan = app.globalData.userPlans.find(p => p.id === planId);
    if (plan) {
      this.setData({ plan });
    }
  },

  onClone() {
    const plan = JSON.parse(JSON.stringify(this.data.plan));
    plan.id = engine.genId();
    plan.createdAt = new Date().toISOString();

    const app = getApp();
    app.savePlan(plan);

    wx.showToast({ title: '方案已复制到你的账户', icon: 'success', duration: 2000 });
    setTimeout(() => {
      wx.switchTab({ url: '/pages/plan/plan' });
    }, 1500);
  }
});