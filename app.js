const express = require("express");

const app = express();

// app.use(express.json()); //without it "req.body" is undefined( While adding a POST Route ). It is JSON middleware

app.use((req, res, next) => {

    console.log("Middleware Executed");
    req.company = "Rhema Logistics";

    next();

});
// // Routes 

app.get("/", (req, res) => {
    res.send("Hello Rhema");
});

// Users Route 
app.get("/users", (req, res) => {
    // res.send("Users Route");
    res.json([
        {
            id: 1,
            name: "Rhema"
        },
        {
            id:2,
            name: "John"
        }
    ]);
});


app.post("/users", (req, res) => {

    console.log(req.body);
    
    const user = req.body;

    res.json({
        message: "User created successfully",
        user: user
    });

});


app.get("/users/:id", (req, res) => {

    const id = req.params.id;

    res.json({
        message: "User retrieved successfully",
        userId: id
    });

});

// Users and Orders Route 

app.get("/users/:userId/orders/:orderId", (req, res) => {

    res.json({
        user: req.params.userId,
        order: req.params.orderId
    });

});

app.get("/about", (req, res) => {

    res.json({

        company: req.company,

        message: "Learning Express.js"

    });

});
// Logistics Route
// ===============================
// Shipments Routes
// ===============================

// Get All Shipments
app.get("/shipments", (req, res) => {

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

});

// Get One Shipment
app.get("/shipments/:id", (req, res) => {

    res.json({
        shipmentId: req.params.id
    });

});

// Create Shipment
app.post("/shipments", (req, res) => {

    res.json({
        message: "Shipment created successfully",
        shipment: req.body
    });

});

// Update Shipment
app.put("/shipments/:id", (req, res) => {

    res.json({
        message: "Shipment updated successfully",
        shipmentId: req.params.id,
        updatedData: req.body
    });

});

// Delete Shipment
app.delete("/shipments/:id", (req, res) => {

    res.json({
        message: "Shipment deleted successfully",
        shipmentId: req.params.id
    });

});
// Drivers Routes
// ===============================
// Get All Drivers
app.get("/drivers", (req, res) => {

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

});

// Get Single Driver
app.get("/drivers/:id", (req, res) => {

    res.json({
        message: "Driver retrieved successfully",
        driverId: req.params.id
    });

});

// Create Driver
app.post("/drivers", (req, res) => {

    const driver = req.body;

    res.json({
        message: "Driver created successfully",
        driver
    });

});

// Update Driver
app.put("/drivers/:id", (req, res) => {

    res.json({
        message: "Driver updated successfully",
        driverId: req.params.id,
        updatedData: req.body
    });

});

// Delete Driver
app.delete("/drivers/:id", (req, res) => {

    res.json({
        message: "Driver deleted successfully",
        driverId: req.params.id
    });

});
//*Query Parameters* Search

app.get("/search", (req, res) => {

    res.json({
        searchParameters: req.query
    });

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
    
});


