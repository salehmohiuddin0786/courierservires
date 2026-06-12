const { Customer, Driver, Shipment } = require("../models");

function createTrackingNumber() {
  return `DCT${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

async function createShipment(req, res, next) {
  try {
    const shipment = await Shipment.create({
      ...req.body,
      trackingNumber: req.body.trackingNumber || createTrackingNumber(),
    });

    res.status(201).json(shipment);
  } catch (error) {
    next(error);
  }
}

async function getShipments(req, res, next) {
  try {
    const where = {};

    if (req.query.customerId) {
      where.customerId = req.query.customerId;
    }

    if (req.query.driverId) {
      where.driverId = req.query.driverId;
    }

    if (req.query.status) {
      where.status = req.query.status;
    }

    const shipments = await Shipment.findAll({
      where,
      include: [
        { model: Customer, as: "customer" },
        { model: Driver, as: "driver" },
      ],
      order: [["createdAt", "DESC"]],
    });

    res.json(shipments);
  } catch (error) {
    next(error);
  }
}

async function getShipmentById(req, res, next) {
  try {
    const shipment = await Shipment.findByPk(req.params.id, {
      include: [
        { model: Customer, as: "customer" },
        { model: Driver, as: "driver" },
      ],
    });

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    return res.json(shipment);
  } catch (error) {
    return next(error);
  }
}

async function getShipmentByTrackingNumber(req, res, next) {
  try {
    const shipment = await Shipment.findOne({
      where: { trackingNumber: req.params.trackingNumber },
      include: [
        { model: Customer, as: "customer" },
        { model: Driver, as: "driver" },
      ],
    });

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    return res.json(shipment);
  } catch (error) {
    return next(error);
  }
}

async function updateShipment(req, res, next) {
  try {
    const shipment = await Shipment.findByPk(req.params.id);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    await shipment.update(req.body);
    return res.json(shipment);
  } catch (error) {
    return next(error);
  }
}

async function assignDriver(req, res, next) {
  try {
    const shipment = await Shipment.findByPk(req.params.id);

    if (!shipment) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    const driver = await Driver.findByPk(req.body.driverId);

    if (!driver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    await shipment.update({
      driverId: driver.id,
      status: req.body.status || "assigned",
    });

    await driver.update({ status: "busy" });

    return res.json(shipment);
  } catch (error) {
    return next(error);
  }
}

async function deleteShipment(req, res, next) {
  try {
    const deleted = await Shipment.destroy({ where: { id: req.params.id } });

    if (!deleted) {
      return res.status(404).json({ message: "Shipment not found" });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createShipment,
  getShipments,
  getShipmentById,
  getShipmentByTrackingNumber,
  updateShipment,
  assignDriver,
  deleteShipment,
};
