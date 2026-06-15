// app.js
App({
  onLaunch: function () {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力');
    } else {
      wx.cloud.init({
        env: 'cloud1-d8gis3b3qbe9fde15',
        traceUser: true,
      });
    }
  },
  
  onShow: function () {
    // 小程序启动或从后台进入前台时触发
  },
  
  globalData: {
    categories: {
      expense: ['餐饮', '交通', '购物', '娱乐', '居住', '医疗', '其他'],
      income: ['工资', '奖金', '理财', '兑换', '其他']
    }
  }
});
