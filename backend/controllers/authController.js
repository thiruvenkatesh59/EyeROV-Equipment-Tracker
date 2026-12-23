
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_this";

const DEMO_USER = {
    id: 1,
    username: "admin",
    passwordHash: bcrypt.hashSync("Admin@123", 10)
};

// Login controller
exports.login = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    const validUser = username === DEMO_USER.username &&
        bcrypt.compareSync(password, DEMO_USER.passwordHash);

    if (!validUser) {
        return res.status(401).json({
            message: "Invalid username or password"
        });
    }

    const token = jwt.sign(
        { id: DEMO_USER.id, username: DEMO_USER.username },
        JWT_SECRET,
        { expiresIn: "1h" }
    );

    res.status(200).json({
        message: "Login successful",
        token,
        user: {
            id: DEMO_USER.id,
            username: DEMO_USER.username
        }
    });
};
