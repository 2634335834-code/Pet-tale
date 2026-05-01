Page({
  data: {
    petId: '',
    type: '',
    date: '',
    weight: '',
    diet: '',
    stool: '',
    exam: '',
    notes: '',
    note: '',
    submitting: false
  },

  onLoad(options) {
    const today = new Date().toISOString().split('T')[0]
    this.setData({
      petId: options.petId,
      type: options.type,
      date: today
    })
  },

  onInput(e) {
    const { field } = e.currentTarget.dataset
    this.setData({ [field]: e.detail.value })
  },

  onDateChange(e) {
    this.setData({ date: e.detail.value })
  },

  async onSubmit() {
    const { petId, type, date, weight, diet, stool, exam, notes, note } = this.data
    this.setData({ submitting: true })

    try {
      if (type === 'health') {
        await wx.cloud.callFunction({
          name: 'addHealthRecord',
          data: {
            petId,
            date,
            weight: weight ? parseFloat(weight) : null,
            diet,
            stool,
            exam,
            notes
          }
        })
      } else {
        await wx.cloud.callFunction({
          name: 'addCheckIn',
          data: {
            petId,
            type,
            date,
            note
          }
        })
      }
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
