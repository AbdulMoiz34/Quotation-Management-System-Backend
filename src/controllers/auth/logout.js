import { OK, INTERNAL_SERVER_ERROR } from "../../constants/index.js";

const logoutController = (req, res) => {
    try {
        
        res.clearCookie("token");

        return res.status(OK).json({
            success: true,
            message: "Logged out successfully.",
        });
    } catch (error) {
        return res.status(INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Something went wrong.",
        });
    }
};

export default logoutController;