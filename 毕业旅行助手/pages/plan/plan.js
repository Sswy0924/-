const engine = require('../../utils/engine.js');

Page({
  data: {
    plan: null,
    activeTab: 'itinerary'
  },

  onShow() {
    const app = getApp();
    const plan = app.globalData.currentPlan;
    if (plan) {
      // 初始化行李勾选状态
      plan.baggage = (plan.baggage || []).map(b => ({ name: b, checked: false }));
      this.setData({ plan });
    } else if (app.globalData.userPlans.length > 0) {
      const p = app.globalData.userPlans[0];
      p.baggage = (p.baggage || []).map(b => ({ name: b, checked: false }));
      this.setData({ plan: p });
    }
  },

  /* ========== Tab 切换 ========== */

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab });
  },

  /* ========== 行程删除 ========== */

  onDeleteItem(e) {
    const { day, spot } = e.currentTarget.dataset;
    const plan = this.data.plan;
    const dayData = plan.itinerary.find(d => d.day === day);
    if (!dayData) return;

    dayData.items = dayData.items.filter(s => s.name !== spot.name);
    this.setData({ plan });
    this.savePlan();
  },

  /* ========== 行程拖拽（预留） ========== */

  onItemLongPress(e) {
    wx.vibrateShort({ type: 'medium' });
    wx.showToast({ title: '拖拽功能开发中', icon: 'none' });
  },

  /* ========== 添加打卡点 ========== */

  onAddItem() {
    wx.showModal({
      title: '添加打卡点',
      editable: true,
      placeholderText: '输入地点名称',
      success: (res) => {
        if (res.confirm && res.content) {
          const plan = this.data.plan;
          if (plan.itinerary.length > 0) {
            plan.itinerary[0].items.push({
              name: res.content,
              type: '自定义',
              price: 0,
              duration: 1,
              tags: []
            });
            this.setData({ plan });
            this.savePlan();
          }
        }
      }
    });
  },

  /* ========== 花费重生成 ========== */

  onRegenerateCost(e) {
    const mode = e.currentTarget.dataset.mode;
    const plan = this.data.plan;

    wx.showLoading({ title: '重新计算中...' });

    setTimeout(() => {
      const updated = engine.regenerateModule(plan, 'cost', mode);
      updated.baggage = plan.baggage;
      this.setData({ plan: updated });
      this.savePlan();
      wx.hideLoading();
      wx.showToast({ title: '已切换更便宜住宿', icon: 'success' });
    }, 600);
  },

  /* ========== 行李勾选 ========== */

  onToggleBaggage(e) {
    const { idx } = e.currentTarget.dataset;
    const plan = this.data.plan;
    plan.baggage[idx].checked = !plan.baggage[idx].checked;
    this.setData({ plan });
  },

  /* ========== 分享 ========== */

  onShareAppMessage() {
    const plan = this.data.plan;
    return {
      title: `${plan.city} ${plan.params.days}天毕业旅行方案 | 人均¥${plan.cost.total}`,
      path: `/pages/preview/preview?planId=${plan.id}`,
      imageUrl: plan.cover
    };
  },

  /* ========== 克隆方案 ========== */

  onClonePlan() {
    const plan = JSON.parse(JSON.stringify(this.data.plan));
    plan.id = engine.genId();
    plan.createdAt = new Date().toISOString();

    const app = getApp();
    app.savePlan(plan);
    this.setData({ plan });
    wx.showToast({ title: '方案已复制', icon: 'success' });
  },

  /* ========== 跳转对话 ========== */

  goChat() {
    wx.switchTab({ url: '/pages/chat/chat' });
  },

  /* ========== 工具 ========== */

  savePlan() {
    const app = getApp();
    app.savePlan(this.data.plan);
  }
});