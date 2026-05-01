const cloud = require('wx-server-sdk')
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event, context) => {
  const { name, breed, birthday, homeDate } = event

  try {
    const res = await db.collection('pets').add({
      data: {
        name,
        breed,
        birthday,
        homeDate,
        species: 'dog',
        createdAt: db.serverDate()
      }
    })
    return { success: true, id: res._id }
  } catch (err) {
    console.error(err)
    return { success: false, error: err.message }
  }
}
