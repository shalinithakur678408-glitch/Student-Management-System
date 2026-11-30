
const { verifyJWT } = require("../utils/authUtils");

const authMiddleware = (req, res, next) => {
    try {
        const header = req.headers.authorization;

        if (!header || !header.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Authorization token not found"
            });
        }

        const token = header.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is missing"
            });
        }

        const decodedToken = verifyJWT(token);

        if (!decodedToken || !decodedToken.id || !decodedToken.role) {
            return res.status(401).json({
                success: false,
                message: "Invalid token payload"
            });
        }

        req.user = {
            id: decodedToken.id,
            role: decodedToken.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token"
        });
    }
};


const roleMiddleware = (...roles) => {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized"
            });
        }

        next();
    };
};


module.exports = {
    authMiddleware,
    roleMiddleware
};
