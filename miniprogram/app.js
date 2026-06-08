// app.js
App({
  onLaunch: function () {
    // 初始化本地存储中的记账数据
    const records = wx.getStorageSync('records') || [];
    if (records.length === 0) {
      // 添加一些示例数据
      const today = new Date();
      const sampleRecords = [
        { id: 1, type: 'expense', amount: 15, category: '餐饮', note: '午餐', date: today.toISOString().split('T')[0] },
        { id: 2, type: 'expense', amount: 30, category: '交通', note: '地铁', date: today.toISOString().split('T')[0] },
        { id: 3, type: 'income', amount: 5000, category: '工资', note: '月薪', date: today.toISOString().split('T')[0] },
      ];
      wx.setStorageSync('records', sampleRecords);
    }
  },
  globalData: {
    categories: {
      expense: ['餐饮', '交通', '购物', '娱乐', '居住', '医疗', '其他'],
      income: ['工资', '奖金', '理财', '兑换', '其他']
    }
  }
});
