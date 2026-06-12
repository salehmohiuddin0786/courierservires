const { Admin, Customer, Driver } = require("../models");

const roleModels = {
  admin: Admin,
  customer: Customer,
  driver: Driver,
};

function sanitizeUser(user) {
  const json = user.toJSON();
  delete json.password;
  return json;
}

async function login(req, res, next) {
  try {
    const { email, password, role } = req.body;
    const Model = roleModels[role];

    if (!Model) {
      return res.status(400).json({ message: "Invalid role" });
    }

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await Model.findOne({ where: { email } });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    return res.json({
      role,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
}

async function register(req, res, next) {
  try {
    const { role, ...data } = req.body;

    if (!["customer", "driver"].includes(role)) {
      return res.status(400).json({ message: "Only customers and drivers can register" });
    }

    const Model = roleModels[role];
    const user = await Model.create(data);

    return res.status(201).json({
      role,
      user: sanitizeUser(user),
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  login,
  register,
};
