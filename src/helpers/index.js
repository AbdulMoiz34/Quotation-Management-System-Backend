import jwt from "jsonwebtoken";
import { ENV } from "../constants/index.js";

const generateToken = (data) => {
    return jwt.sign(data, ENV.JWT_SECRET);
}

export { generateToken };