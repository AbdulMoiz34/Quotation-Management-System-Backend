import { INTERNAL_SERVER_ERROR, NOT_FOUND, OK, UNAUTHORIZED } from "../../constants/index.js";
import { getUserById } from "../../services/user.js";

const getMeController = async (req, res) => {
    try {

        const userId = req.user?.id;
        if (!userId) {
            return res.status(UNAUTHORIZED).json({
                success: false,
                message: "User not authenticated."
            });
        }

        const user = await getUserById(userId);
        if (!user) {
            return res.status(NOT_FOUND).json({
                message: "User not found",
                success: false
            });
        }

        return res.status(OK).json({
            success: true,
            data: user
        })


    } catch (err) {
        res.status(INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Something went wrong."
        });
    }

}

export { getMeController };