import jwt from "jsonwebtoken";
import { UNAUTHORIZED } from "../constants/index.js";
import { ENV } from "../constants/index.js";

const auth = async (req, res, next) => {
    const token = req.cookies?.token;

    if (!token) {
        return res.status(UNAUTHORIZED).json({
            status: UNAUTHORIZED,
            message: "Not authenticated."
        });
    }

    try {
        const decoded = jwt.verify(token, ENV.JWT_SECRET);
        req.user = decoded;//{id , role}
        next();
    } catch (err) {
        console.log(err);
        return res.status(UNAUTHORIZED).json({ status: UNAUTHORIZED, message: "Invalid or expired token." });
    }
}

export default auth;