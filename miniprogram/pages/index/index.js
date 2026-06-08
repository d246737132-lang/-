// pages/index/index.js
Page({
  data: {
    records: [],
    totalIncome: 0,
    totalExpense: 0,
    balance: 0
  },

  onShow() {
    this.loadRecords();
  },

  loadRecords() {
    const records = wx.getStorageSync('records') || [];
    // 按日期倒序排列
    records.sort((a, b) => new Date(b.date) - new Date(a.date));
    
    let totalIncome = 0;
    let totalExpense = 0;
    
    records.forEach(record => {
      if (record.type === 'income') {
        totalIncome += record.amount;
      } else {
        totalExpense += record.amount;
      }
    });

    this.setData({
      records,
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });
  },

  goToAdd() {
    wx.navigateTo({
      url: '/pages/add/add'
    });
  },

  goToStats() {
    wx.navigateTo({
      url: '/pages/stats/stats'
    });
  },

  deleteRecord(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          const records = wx.getStorageSync('records') || [];
          const newRecords = records.filter(r => r.id !== id);
          wx.setStorageSync('records', newRecords);
          this.loadRecords();
        }
      }
    });
  }
});
