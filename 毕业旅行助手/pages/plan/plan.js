const engine = require('../../utils/engine.js');
const { cities } = require('../../utils/data.js');

Page({
  data: {
    plan: null,
    activeTab: 'itinerary',
    dragging: false,
    dragDay: 0,
    dragIdx: -1,
    dragOffset: 0
  },

  onShow() {
    const app = getApp();
    let plan = app.globalData.currentPlan;
    if (!plan && app.globalData.userPlans.length > 0) {
      plan = app.globalData.userPlans[0];
    }
    if (plan) {
      // 修复旧缓存中已失效的 Unsplash 封面 URL
      plan = this.fixCover(plan);
      // 初始化行李勾选状态
      plan.baggage = (plan.baggage || []).map(b => ({ name: b, checked: false }));
      this.setData({ plan });
    }
  },

  fixCover(plan) {
    // 每次加载都用 data.js 中的权威封面覆盖，防止旧缓存 URL 已失效
    if (plan.city) {
      const cityData = Object.values(cities).find(c => c.name === plan.city);
      if (cityData && plan.cover !== cityData.cover) {
        plan.cover = cityData.cover;
        const app = getApp();
        app.savePlan(plan);
      }
    }
    return plan;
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

  /* ========== 行程拖拽 ========== */

  onItemLongPress(e) {
    const { day, spotIdx } = e.currentTarget.dataset;
    const plan = this.data.plan;
    const dayData = plan.itinerary.find(d => d.day === day);
    if (!dayData || dayData.items.length <= 1) return;

    wx.vibrateShort({ type: 'medium' });

    // 查询同 Day 下所有打卡点的位置
    const query = wx.createSelectorQuery().in(this);
    query.selectAll('.day-item').boundingClientRect(rects => {
      if (!rects || rects.length === 0) return;

      // 筛选出当前 Day 的打卡点
      const totalBefore = dayData.items.length;
      let offset = 0;
      for (const d of plan.itinerary) {
        if (d.day === day) break;
        offset += d.items.length;
      }
      const dayRects = rects.slice(offset, offset + totalBefore);
      if (dayRects.length <= 1) return;

      const itemRects = dayRects.map(r => ({
        top: r.top,
        bottom: r.bottom,
        height: r.height,
        center: r.top + r.height / 2
      }));

      this._dragState = {
        day,
        dragIdx: spotIdx,
        itemRects,
        dragStartY: e.touches[0].clientY
      };

      this.setData({
        dragging: true,
        dragDay: day,
        dragIdx: spotIdx,
        dragOffset: 0
      });
    }).exec();
  },

  onDragMove(e) {
    const state = this._dragState;
    if (!state) return;

    const fingerY = e.touches[0].clientY;
    let dragOffset = fingerY - state.dragStartY;
    const itemCenter = state.itemRects[state.dragIdx].center + dragOffset;

    // 检测是否越过相邻项
    const { itemRects, dragIdx } = state;

    if (dragOffset > 0 && dragIdx < itemRects.length - 1) {
      // 向下拖：检查是否越过下一项的中点
      if (itemCenter > itemRects[dragIdx + 1].center) {
        this._swapItems(state.day, dragIdx, dragIdx + 1);
        state.dragStartY += itemRects[dragIdx + 1].top - itemRects[dragIdx].top;
        state.dragIdx = dragIdx + 1;
        dragOffset = fingerY - state.dragStartY;
      }
    } else if (dragOffset < 0 && dragIdx > 0) {
      // 向上拖
      if (itemCenter < itemRects[dragIdx - 1].center) {
        this._swapItems(state.day, dragIdx, dragIdx - 1);
        state.dragStartY -= itemRects[dragIdx].top - itemRects[dragIdx - 1].top;
        state.dragIdx = dragIdx - 1;
        dragOffset = fingerY - state.dragStartY;
      }
    }

    this.setData({ dragOffset, dragIdx: state.dragIdx });
  },

  onDragEnd() {
    if (!this._dragState) return;
    this._dragState = null;
    this.setData({ dragging: false, dragOffset: 0, dragDay: 0, dragIdx: -1 });
    this.savePlan();
  },

  _swapItems(day, idxA, idxB) {
    const plan = this.data.plan;
    const dayData = plan.itinerary.find(d => d.day === day);
    if (!dayData) return;
    const tmp = dayData.items[idxA];
    dayData.items[idxA] = dayData.items[idxB];
    dayData.items[idxB] = tmp;
    this.setData({ plan });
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