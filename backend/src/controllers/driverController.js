const { Driver, Shipment } = require("../models");

async function createDriver(req, res, next) {
  try {
    const driver = await Driver.create(req.body);
    res.status(201).json(driver);
  } catch (error) {
    next(error);
  }
}

async function getDrivers(req, res, next) {
  try {
    const drivers = await Driver.findAll({ order: [["createdAt", "DESC"]] });
    res.json(drivers);
  } catch (error) {
    next(error);
  }
}

async function getDriverById(req, res, next) {
  try {
    const driver = await Driver.findByPk(req.params.id, {
      include: [{ model: Shipment, as: "shipments" }],
    });

    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    return res.json(driver);
  } catch (error) {
    return next(error);
  }
}

async function updateDriver(req, res, next) {
  try {
    const driver = await Driver.findByPk(req.params.id);

    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    await driver.update(req.body);
    return res.json(driver);
  } catch (error) {
    return next(error);
  }
}

async function deleteDriver(req, res, next) {
  try {
    const deleted = await Driver.destroy({ where: { id: req.params.id } });

    if (!deleted) {
      return res.status(404).json({ message: "Driver not found" });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createDriver,
  getDrivers,
  getDriverById,
  updateDriver,
  deleteDriver,
};
