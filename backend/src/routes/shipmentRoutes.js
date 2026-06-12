const express = require("express");
const shipmentController = require("../controllers/shipmentController");

const router = express.Router();

router.post("/", shipmentController.createShipment);
router.get("/", shipmentController.getShipments);
router.get("/track/:trackingNumber", shipmentController.getShipmentByTrackingNumber);
router.get("/:id", shipmentController.getShipmentById);
router.put("/:id", shipmentController.updateShipment);
router.patch("/:id/assign-driver", shipmentController.assignDriver);
router.delete("/:id", shipmentController.deleteShipment);

module.exports = router;
