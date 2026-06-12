const { Customer, Shipment } = require("../models");

async function createCustomer(req, res, next) {
  try {
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
  } catch (error) {
    next(error);
  }
}

async function getCustomers(req, res, next) {
  try {
    const customers = await Customer.findAll({ order: [["createdAt", "DESC"]] });
    res.json(customers);
  } catch (error) {
    next(error);
  }
}

async function getCustomerById(req, res, next) {
  try {
    const customer = await Customer.findByPk(req.params.id, {
      include: [{ model: Shipment, as: "shipments" }],
    });

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.json(customer);
  } catch (error) {
    return next(error);
  }
}

async function updateCustomer(req, res, next) {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    await customer.update(req.body);
    return res.json(customer);
  } catch (error) {
    return next(error);
  }
}

async function deleteCustomer(req, res, next) {
  try {
    const deleted = await Customer.destroy({ where: { id: req.params.id } });

    if (!deleted) {
      return res.status(404).json({ message: "Customer not found" });
    }

    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
