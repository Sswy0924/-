Page({
  data: { plans: [] },

  onShow() {
    const app = getApp();
    this.setData({ plans: app.globalData.userPlans });
  },

  onPlanTap(e) {
    const plan = e.currentTarget.dataset.plan;
    const app = getApp();
    app.globalData.currentPlan = plan;
    wx.switchTab({ url: '/pages/plan/plan' });
  },

  onDeletePlan(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '删除方案',
      content: '确定删除这个方案吗？',
      confirmColor: '#ff3b30',
      success: (res) => {
        if (res.confirm) {
          const app = getApp();
          app.deletePlan(id);
          this.setData({ plans: app.globalData.userPlans });
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  }
});