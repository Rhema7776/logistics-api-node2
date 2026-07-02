const express = require("express");

const app = express();
const userRoutes = require("./routes/users");

app.use(express.json()); //without it "req.body" is undefined( While adding a POST Route ). It is JSON middleware

app.use((req, res, next) => {

    console.log("Middleware Executed");
    req.company = "Rhema Logistics";

    next();

});

const userRoutes = require("./routes/users");
const driverRoutes = require("./routes/drivers");
const shipmentRoutes = require("./routes/shipments");

// // Routes 
app.get("/", (req, res) => {
    res.send("Hello Rhema");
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
app.use("/users", userRoutes);
app.use("/drivers", driverRoutes);
app.use("/shipments", shipmentRoutes);
//*Query Parameters* Search

app.get("/search", (req, res) => {

    res.json({
        searchParameters: req.query
    });

});


app.listen(3000, () => {
    console.log("Server running on port 3000");
    
});


