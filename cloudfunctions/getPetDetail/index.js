const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event, context) => {
  const { petId } = event

  try {
    const [petRes, healthRes, checkInRes] = await Promise.all([
      db.collection('pets').doc(petId).get(),
      db.collection('health_records')
        .where({ petId })
        .orderBy('date', 'desc')
        .get(),
      db.collection('checkins')
        .where({ petId })
        .orderBy('date', 'desc')
        .get()
    ])

    return {
      pet: petRes.data,
      healthRecords: healthRes.data,
      checkIns: checkInRes.data
    }
  } catch (err) {
    console.error(err)
    return { error: err.message }
  }
}
