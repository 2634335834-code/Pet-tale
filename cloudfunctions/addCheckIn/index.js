const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event, context) => {
  const { petId, type, date, note } = event

  try {
    const res = await db.collection('checkins').add({
      data: {
        petId,
        type,
        date,
        note,
        createdAt: db.serverDate()
      }
    })
    return { success: true, id: res._id }
  } catch (err) {
    console.error(err)
    return { success: false, error: err.message }
  }
}
