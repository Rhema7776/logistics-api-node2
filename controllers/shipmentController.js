// ===============================
// Get All Shipments
// ===============================

const getShipments = (req, res) => {

    res.json([
        {
            id: 1,
            customer: "Grace",
            pickup: "Ikeja",
            destination: "Lekki",
            status: "Pending"
        },
        {
            id: 2,
            customer: "Michael",
            pickup: "Abuja",
            destination: "Maitama",
            status: "Delivered"
        }
    ]);

};

// ===============================
// Get Shipment By ID
// ===============================

const getShipmentById = (req, res) => {

    res.json({
        success: true,
        shipmentId: req.params.id
    });

};

// ===============================
// Create Shipment
// ===============================

const createShipment = (req, res) => {

    const shipment = req.body;

    if (!shipment.customer) {

        return res.status(400).json({
            success: false,
            message: "Customer name is required"
        });

    }

    res.status(201).json({
        success: true,
        message: "Shipment created successfully",
        data: shipment
    });

};

// ===============================
// Update Shipment
// ===============================

const updateShipment = (req, res) => {

    res.json({
        success: true,
        shipmentId: req.params.id,
        updatedData: req.body
    });

};

// ===============================
// Delete Shipment
// ===============================

const deleteShipment = (req, res) => {

    res.json({
        success: true,
        message: "Shipment deleted successfully",
        shipmentId: req.params.id
    });

};

module.exports = {

    getShipments,
    getShipmentById,
    createShipment,
    updateShipment,
    deleteShipment

};