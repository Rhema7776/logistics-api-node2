const express = require("express");

const router = express.Router();

const {

    getShipments,
    getShipmentById,
    createShipment,
    updateShipment,
    deleteShipment

} = require("../controllers/shipmentController");

router.get("/", getShipments);

router.get("/:id", getShipmentById);

router.post("/", createShipment);

router.put("/:id", updateShipment);

router.delete("/:id", deleteShipment);

module.exports = router;