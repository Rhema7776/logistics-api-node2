// ===============================
// Get All Drivers
// ===============================

const getDrivers = (req, res) => {

    res.json([
        {
            id: 1,
            name: "James",
            vehicle: "Toyota Hiace",
            phone: "08012345678",
            status: "Available"
        },
        {
            id: 2,
            name: "Sarah",
            vehicle: "Mercedes Sprinter",
            phone: "08087654321",
            status: "On Delivery"
        }
    ]);

};

// ===============================
// Get Driver By ID
// ===============================

const getDriverById = (req, res) => {

    res.json({
        success: true,
        driverId: req.params.id
    });

};

// ===============================
// Create Driver
// ===============================

const createDriver = (req, res) => {

    const driver = req.body;

    if (!driver.name) {

        return res.status(400).json({
            success: false,
            message: "Driver name is required"
        });

    }

    res.status(201).json({
        success: true,
        message: "Driver created successfully",
        data: driver
    });

};

// ===============================
// Update Driver
// ===============================

const updateDriver = (req, res) => {

    res.json({
        success: true,
        driverId: req.params.id,
        updatedData: req.body
    });

};

// ===============================
// Delete Driver
// ===============================

const deleteDriver = (req, res) => {

    res.json({
        success: true,
        message: "Driver deleted successfully",
        driverId: req.params.id
    });

};

module.exports = {

    getDrivers,
    getDriverById,
    createDriver,
    updateDriver,
    deleteDriver

};