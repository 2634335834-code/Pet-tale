Page({
  data: {
    pet: null,
    healthRecords: [],
    checkIns: [],
    loading: true,
    activeTab: 'info'
  },

  onLoad(options) {
    this.petId = options.id
    this.loadPetDetail()
  },

  async loadPetDetail() {
    this.setData({ loading: true })
    try {
      const res = await wx.cloud.callFunction({
        name: 'getPetDetail',
        data: { petId: this.petId }
      })
      this.setData({
        pet: res.result.pet,
        healthRecords: res.result.healthRecords || [],
        checkIns: res.result.checkIns || [],
        loading: false
      })
    } catch (err) {
      console.error('加载详情失败:', err)
      this.setData({ loading: false })
    }
  },

  switchTab(e) {
    this.setData({ activeTab: e.currentTarget.dataset.tab })
  },

  goToAddRecord(e) {
    const type = e.currentTarget.dataset.type
    wx.navigateTo({
      url: `/pages/add-record/add-record?petId=${this.petId}&type=${type}`
    })
  },

  async deleteRecord(e) {
    const { id, type } = e.currentTarget.dataset
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这条记录吗？',
      success: async (res) => {
        if (res.confirm) {
          try {
            await wx.cloud.callFunction({
              name: 'deleteRecord',
              data: { id, type }
            })
            wx.showToast({ title: '删除成功' })
            this.loadPetDetail()
          } catch (err) {
            wx.showToast({ title: '删除失败', icon: 'error' })
          }
        }
      }
    })
  }
})
