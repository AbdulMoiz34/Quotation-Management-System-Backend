import { BAD_REQUEST, INTERNAL_SERVER_ERROR, UNAUTHORIZED } from "../../constants/index.js";
import { generateToken } from "../../helpers/index.js";
import { getUserByEmail } from "../../services/user.js";
import bcrypt from "bcrypt";
import { OK } from "../../constants/index.js";

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(BAD_REQUEST).json({
                status: BAD_REQUEST,
                message: "All fields are required."
            });
        }

        const user = await getUserByEmail(email);
        if (!user) {
            return res.status(UNAUTHORIZED).json({ status: UNAUTHORIZED, message: "Invalid credientials." });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(BAD_REQUEST).json({
                status: BAD_REQUEST,
                message: "Invalid credientials."
            });
        }

        const token = generateToken({ id: user._id, role: user.role });

        res.cookie("token", token);

        return res.status(OK).json({
            message: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        return res.status(INTERNAL_SERVER_ERROR).json({
            status: INTERNAL_SERVER_ERROR,
            message: err.message
        });
    }
}

export default loginController;