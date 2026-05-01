Page({
  data: {
    name: '',
    breed: '',
    birthday: '',
    homeDate: '',
    submitting: false
  },

  onInput(e) {
    const { field } = e.currentTarget.dataset
    this.setData({ [field]: e.detail.value })
  },

  onDateChange(e) {
    const { field } = e.currentTarget.dataset
    this.setData({ [field]: e.detail.value })
  },

  async onSubmit() {
    const { name, breed, birthday, homeDate } = this.data
    if (!name.trim()) {
      wx.showToast({ title: '请输入宠物名字', icon: 'error' })
      return
    }

    this.setData({ submitting: true })
    try {
      await wx.cloud.callFunction({
        name: 'addPet',
        data: {
          name: name.trim(),
          breed: breed.trim(),
          birthday,
          homeDate
        }
      })
      wx.showToast({ title: '添加成功' })
      setTimeout(() => wx.navigateBack(), 1500)
    } catch (err) {
      console.error('添加失败:', err)
      wx.showToast({ title: '添加失败', icon: 'error' })
    } finally {
      this.setData({ submitting: false })
    }
  }
})
