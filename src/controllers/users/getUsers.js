import User from "../../models/user/index.js";
import { INTERNAL_SERVER_ERROR, OK } from "../../constants/index.js";

export const getUsersController = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "", role, sort = "createdAt", order = "desc" } = req.query;

        const query = {};

        if (search) {
            query.$or = [
                { username: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ];
        }

        if (role) {
            query.role = role;
        }

        const skip = (page - 1) * limit;

        const users = await User.find(query)
            .sort({ [sort]: order === "asc" ? 1 : -1 })
            .skip(skip)
            .limit(Number(limit))
            .select("-password");

        const totalUsers = await User.countDocuments(query);

        return res.status(OK).json({
            success: true,
            message: "Users retrieved successfully",
            data: users,
            pagination: {
                totalUsers,
                currentPage: Number(page),
                totalPages: Math.ceil(totalUsers / limit),
            },
        });
    } catch (error) {
        console.log("GET USERS ERROR:", error);
        return res
            .status(INTERNAL_SERVER_ERROR)
            .json({ success: false, message: "Something went wrong" });
    }
};