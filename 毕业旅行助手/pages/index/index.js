Page({
  data: { planCount: 0 },

  onShow() {
    const app = getApp();
    this.setData({ planCount: app.globalData.userPlans.length });
  },

  onEnter() {
    wx.switchTab({ url: '/pages/chat/chat' });
  }
});