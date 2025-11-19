import { CREATED, INTERNAL_SERVER_ERROR } from "../../constants/index.js";
import { generateToken } from "../../helpers/index.js";
import registerUserService from "../../services/auth/register.js";

const registerController = async (req, res) => {
    try {
        const result = await registerUserService(req.body);

        if (result.error) {
            return res.status(result.status).json({ message: result.message });
        }

        const user = result.user;
        const token = generateToken({
            id: user._id,
            role: user.role
        });

        res.cookie("token", token);

        return res.status(CREATED).json({ message: "Registered Successfully." });

    } catch (err) {
        return res
            .status(INTERNAL_SERVER_ERROR)
            .json({ message: err.message });
    }
};

export default registerController;