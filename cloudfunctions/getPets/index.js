const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event, context) => {
  try {
    const res = await db.collection('pets')
      .orderBy('createdAt', 'desc')
      .get()
    return { data: res.data }
  } catch (err) {
    console.error(err)
    return { data: [], error: err.message }
  }
}
