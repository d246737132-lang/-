// pages/index/index.js
Page({
  data: {
    records: [],
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    loading: false
  },

  onShow() {
    this.loadRecords();
  },

  // 从云数据库加载记录
  loadRecords() {
    this.setData({ loading: true });
    
    const db = wx.cloud.database();
    db.collection('records').get({
      success: res => {
        const records = res.data.sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let totalIncome = 0;
        let totalExpense = 0;
        
        records.forEach(record => {
          const amount = parseFloat(record.amount) || 0;
          if (record.type === 'income') {
            totalIncome += amount;
          } else {
            totalExpense += amount;
          }
        });

        this.setData({
          records,
          totalIncome,
          totalExpense,
          balance: totalIncome - totalExpense,
          loading: false
        });
      },
      fail: err => {
        console.error('加载记录失败', err);
        this.setData({ loading: false });
        
        // 显示更友好的错误提示
        wx.showModal({
          title: '加载失败',
          content: '网络连接超时，请检查网络后重试',
          showCancel: false,
          confirmText: '重试',
          success: () => {
            this.loadRecords();
          }
        });
      },
      complete: () => {
        this.setData({ loading: false });
      }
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

  // 删除云数据库中的记录
  deleteRecord(e) {
    const { id } = e.currentTarget.dataset;
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: (res) => {
        if (res.confirm) {
          const db = wx.cloud.database();
          db.collection('records').doc(id).remove({
            success: () => {
              wx.showToast({
                title: '删除成功',
                icon: 'success'
              });
              this.loadRecords();
            },
            fail: err => {
              console.error('删除失败', err);
              wx.showToast({
                title: '删除失败',
                icon: 'none'
              });
            }
          });
        }
      }
    });
  }
});
