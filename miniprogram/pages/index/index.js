Page({
  data: {
    pets: [],
    loading: true
  },

  onLoad() {
    this.loadPets()
  },

  onShow() {
    this.loadPets()
  },

  async loadPets() {
    this.setData({ loading: true })
    try {
      const res = await wx.cloud.callFunction({
        name: 'getPets'
      })
      this.setData({
        pets: res.result.data || [],
        loading: false
      })
    } catch (err) {
      console.error('加载宠物失败:', err)
      this.setData({ loading: false })
    }
  },

  goToAddPet() {
    wx.navigateTo({ url: '/pages/add-pet/add-pet' })
  },

  goToPets() {
    wx.navigateTo({ url: '/pages/pets/pets' })
  },

  goToPetDetail(e) {
    const id = e.currentTarget.dataset.id
    wx.navigateTo({ url: `/pages/pet-detail/pet-detail?id=${id}` })
  }
})
