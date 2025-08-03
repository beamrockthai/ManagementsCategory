const sequelize = require("./src/database/databaseConnection");
const User = require("./src/user/model/user.model");

(async () => {
  try {
    await sequelize.sync({ alter: true }); // ใช้ force: true เพื่อรีเซ็ตตาราง (ลบแล้วสร้างใหม่)
    console.log("Database Create Table");
  } catch (error) {
    console.error("Error", error.message);
  } finally {
    await sequelize.close();
  }
})();

//Promp node/migration.js
