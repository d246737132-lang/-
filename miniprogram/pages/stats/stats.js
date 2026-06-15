// pages/stats/stats.js
Page({
  data: {
    month: '',
    monthlyIncome: 0,
    monthlyExpense: 0,
    monthlyBalance: 0,
    categoryStats: []
  },

  onLoad() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    this.setData({ month: `${year}-${month.toString().padStart(2, '0')}` });
    this.calculateStats();
  },

  onShow() {
    this.calculateStats();
  },

  onMonthChange(e) {
    this.setData({ month: e.detail.value });
    this.calculateStats();
  },

  // 从云数据库计算统计
  calculateStats() {
    const [year, month] = this.data.month.split('-');
    const db = wx.cloud.database();
    
    db.collection('records').get({
      success: res => {
        const records = res.data;
        console.log('所有记录:', records);
        
        const monthlyRecords = records.filter(r => {
          if (!r.date) return false;
          const [ry, rm] = r.date.split('-');
          return parseInt(ry) === parseInt(year) && parseInt(rm) === parseInt(month);
        });
        console.log('本月记录:', monthlyRecords);

        let monthlyIncome = 0;
        let monthlyExpense = 0;
        const categoryMap = {};

        monthlyRecords.forEach(r => {
          const amount = parseFloat(r.amount) || 0;
          if (r.type === 'income') {
            monthlyIncome += amount;
          } else {
            monthlyExpense += amount;
            if (!categoryMap[r.category]) {
              categoryMap[r.category] = 0;
            }
            categoryMap[r.category] += amount;
          }
        });

        const categoryStats = Object.entries(categoryMap).map(([category, amount]) => ({
          category,
          amount,
          percentage: monthlyExpense > 0 ? Math.round((amount / monthlyExpense) * 100) : 0
        }));

        categoryStats.sort((a, b) => b.amount - a.amount);

        this.setData({
          monthlyIncome,
          monthlyExpense,
          monthlyBalance: monthlyIncome - monthlyExpense,
          categoryStats
        });
      },
      fail: err => {
        console.error('加载统计数据失败', err);
        wx.showToast({
          title: '加载失败',
          icon: 'none'
        });
      }
    });
  }
});
