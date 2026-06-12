const sequelize = require("../config/database");
const Admin = require("./Admin");
const Customer = require("./Customer");
const Driver = require("./Driver");
const Shipment = require("./Shipment");

Customer.hasMany(Shipment, {
  foreignKey: "customerId",
  as: "shipments",
});

Shipment.belongsTo(Customer, {
  foreignKey: "customerId",
  as: "customer",
});

Driver.hasMany(Shipment, {
  foreignKey: "driverId",
  as: "shipments",
});

Shipment.belongsTo(Driver, {
  foreignKey: "driverId",
  as: "driver",
});

module.exports = {
  sequelize,
  Admin,
  Customer,
  Driver,
  Shipment,
};
