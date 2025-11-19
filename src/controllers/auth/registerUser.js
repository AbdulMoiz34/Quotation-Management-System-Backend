import { CREATED, INTERNAL_SERVER_ERROR } from "../../constants/index.js";
import registerUserService from "../../services/auth/register.js";

const registerUserController = async (req, res) => {
    try {
        const result = await registerUserService(req.body);

        if (result.error) {
            return res.status(result.status).json({ message: result.message });
        }

        return res.status(CREATED).json({ message: "User Registered." });

    } catch (err) {
        return res.status(INTERNAL_SERVER_ERROR).json({ message: err.message });
    }
};

export default registerUserController;