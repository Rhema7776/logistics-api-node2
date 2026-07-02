// const express = require("express");

// const router = express.Router();

// // Get all users
// router.get("/", (req, res) => {

//     res.json([
//         {
//             id: 1,
//             name: "Rhema"
//         },
//         {
//             id: 2,
//             name: "John"
//         }
//     ]);

// });

// // Create user
// router.post("/", (req, res) => {

//     const user = req.body;

//     res.json({
//         message: "User created successfully",
//         user
//     });

// });

// // Get one user
// router.get("/:id", (req, res) => {

//     res.json({
//         message: "User retrieved successfully",
//         userId: req.params.id
//     });

// });

// // User Orders
// router.get("/:userId/orders/:orderId", (req, res) => {

//     res.json({
//         user: req.params.userId,
//         order: req.params.orderId
//     });

// });

// module.exports = router;

const express = require("express");

const router = express.Router();

const {
    getUsers,
    createUser,
    getUserById,
    getUserOrder
} = require("../controllers/userController");

router.get("/", getUsers);

router.post("/", createUser);

router.get("/:id", getUserById);

router.get("/:userId/orders/:orderId", getUserOrder);

module.exports = router;