const User = require("../model/user.model");

exports.CreateUser = async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    const CreateUser = await User.create({ firstName, lastName, email });

    res.status(201).json({
      message: "User Create Ok",
      user: CreateUser,
    });
  } catch (error) {
    console.log("ErrorCreateUser", error);
    res.status(500).json({ message: "Server Internet Error" });
  }
};

exports.GetAll = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
