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

  onMonthChange(e) {
    this.setData({ month: e.detail.value });
    this.calculateStats();
  },

  calculateStats() {
    const records = wx.getStorageSync('records') || [];
    const [year, month] = this.data.month.split('-');
    
    const monthlyRecords = records.filter(r => {
      const [ry, rm] = r.date.split('-');
      return parseInt(ry) === parseInt(year) && parseInt(rm) === parseInt(month);
    });

    let monthlyIncome = 0;
    let monthlyExpense = 0;
    const categoryMap = {};

    monthlyRecords.forEach(r => {
      if (r.type === 'income') {
        monthlyIncome += r.amount;
      } else {
        monthlyExpense += r.amount;
        if (!categoryMap[r.category]) {
          categoryMap[r.category] = 0;
        }
        categoryMap[r.category] += r.amount;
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
  }
});
