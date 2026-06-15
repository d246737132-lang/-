// pages/add/add.js
const app = getApp();

Page({
  data: {
    type: 'expense',
    amount: '',
    category: '',
    note: '',
    date: '',
    categories: []
  },

  onLoad() {
    this.setData({
      date: new Date().toISOString().split('T')[0],
      categories: app.globalData.categories.expense
    });
  },

  onTypeChange(e) {
    const type = e.currentTarget.dataset.type;
    const categories = app.globalData.categories[type];
    this.setData({
      type,
      category: '',
      categories
    });
  },

  onCategorySelect(e) {
    const category = e.currentTarget.dataset.category;
    this.setData({ category });
  },

  onAmountInput(e) {
    this.setData({ amount: e.detail.value });
  },

  onNoteInput(e) {
    this.setData({ note: e.detail.value });
  },

  onDateChange(e) {
    this.setData({ date: e.detail.value });
  },

  // 提交到云数据库
  onSubmit() {
    const { type, amount, category, note, date } = this.data;
    
    if (!amount) {
      wx.showToast({ title: '请输入金额', icon: 'none' });
      return;
    }
    if (!category) {
      wx.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }

    const db = wx.cloud.database();
    db.collection('records').add({
      data: {
        type,
        amount: parseFloat(amount),
        category,
        note: note || '',
        date: date || new Date().toISOString().split('T')[0],
        createTime: db.serverDate()
      },
      success: () => {
        wx.showToast({ title: '保存成功', icon: 'success' });
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      },
      fail: err => {
        console.error('保存失败', err);
        wx.showToast({ title: '保存失败', icon: 'none' });
      }
    });
  }
});
