// Get all users
const getUsers = (req, res) => {

    res.json([
        {
            id: 1,
            name: "Rhema"
        },
        {
            id: 2,
            name: "John"
        }
    ]);

};

// Create user
// const createUser = (req, res) => {

//     const user = req.body;

//     res.json({
//         message: "User created successfully",
//         user
//     });

// };

const createUser = (req, res) => {

    const user = req.body;

    if (!user.name) {

        return res.status(400).json({
            success: false,
            message: "Name is required"
        });

    }
    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
    });
};



// Get one user
const getUserById = (req, res) => {

    res.json({
        message: "User retrieved successfully",
        userId: req.params.id
    });

};

// Get a user's order
const getUserOrder = (req, res) => {

    res.json({
        user: req.params.userId,
        order: req.params.orderId
    });

};

module.exports = {
    getUsers,
    createUser,
    getUserById,
    getUserOrder
};