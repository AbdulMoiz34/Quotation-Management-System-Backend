import { FORBIDDEN } from "../constants/index.js";

const authorize = (role) => {
    return (req, res, next) => {
        if (role !== req.user?.role) {
            return res.status(FORBIDDEN).json({ status: FORBIDDEN, message: "Access denied." });
        }
        next();
    }
}

export default authorize;