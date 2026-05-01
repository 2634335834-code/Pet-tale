const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event, context) => {
  const { id, type } = event
  const collection = type === 'health' ? 'health_records' : 'checkins'

  try {
    await db.collection(collection).doc(id).remove()
    return { success: true }
  } catch (err) {
    console.error(err)
    return { success: false, error: err.message }
  }
}
