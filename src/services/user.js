import User from "../models/user/index.js";

// Create a new user
export const createUser = async (userData) => {
    try {
        const user = new User(userData);
        return await user.save();
    } catch (error) {
        throw new Error(error.message);
    }
};

// Get a user by email
export const getUserByEmail = async (email) => await User.findOne({ email });

// Get a user by ID
export const getUserById = async (id) => await User.findById(id).select("-password");

// Delete a user by ID
export const deleteUser = async (id) => await User.findByIdAndDelete(id);

// Update a user by ID
export const updateUser = async (id, updateData) => {
    try {
        return await User.findByIdAndUpdate(id, updateData, { new: true });
    } catch (error) {
        throw new Error(error.message);
    }
};