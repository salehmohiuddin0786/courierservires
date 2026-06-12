const { Admin } = require("../models");

async function createAdmin(req, res, next) {
  try {
    const admin = await Admin.create(req.body);
    res.status(201).json(admin);
  } catch (error) {
    next(error);
  }
}

async function getAdmins(req, res, next) {
  try {
    const admins = await Admin.findAll({ order: [["createdAt", "DESC"]] });
    res.json(admins);
  } catch (error) {
    next(error);
  }
}

async function getAdminById(req, res, next) {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    return res.json(admin);
  } catch (error) {
    return next(error);
  }
}

async function updateAdmin(req, res, next) {
  try {
    const admin = await Admin.findByPk(req.params.id);

    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }

    await admin.update(req.body);
    return res.json(admin);
  } catch (error) {
    return next(error);
  }
}

async function deleteAdmin(req, res, next) {
  try {
    const deleted = await Admin.destroy({ where: { id: req.params.id } });

    if (!deleted) {
      return res.status(404).json({ message: "Admin not found" });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createAdmin,
  getAdmins,
  getAdminById,
  updateAdmin,
  deleteAdmin,
};
