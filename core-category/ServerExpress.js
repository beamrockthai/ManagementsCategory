const express = require("express");
const app = express();

app.use(express.json());

//router_config
const sequelize = require("./src/database/databaseConnection");

//import_routes
const User = require("./src/user/routes/user.routes");

//router_model
app.use("/api", User);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

const ServerStart = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected Database");
    await sequelize.sync({ force: false, alter: true });

    app.listen(3001, () => {
      console.log("ServerRun 3001");
    });
  } catch (error) {
    console.log("Err", error);
  }
};

ServerStart();
