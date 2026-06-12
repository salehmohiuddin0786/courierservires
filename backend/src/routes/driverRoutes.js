const express = require("express");
const driverController = require("../controllers/driverController");

const router = express.Router();

router.post("/", driverController.createDriver);
router.get("/", driverController.getDrivers);
router.get("/:id", driverController.getDriverById);
router.put("/:id", driverController.updateDriver);
router.delete("/:id", driverController.deleteDriver);

module.exports = router;
