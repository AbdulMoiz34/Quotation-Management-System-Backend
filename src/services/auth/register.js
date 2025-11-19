import userSchema from "../../schema/UserSchema/index.js";
import { getUserByEmail, createUser } from "../../services/user.js";
import bcrypt from "bcrypt";
import { BAD_REQUEST, CONFLICT } from "../../constants/index.js";

const registerUserService = async (body) => {
    const validatedData = await userSchema.validateAsync(body);

    const existingUser = await getUserByEmail(validatedData.email);
    if (existingUser) {
        return {
            error: true,
            status: CONFLICT,
            message: "Email already registered."
        };
    }

    if (validatedData.role === "user" && !validatedData.adminId) {
        return {
            error: true,
            status: BAD_REQUEST,
            message: "adminId is required to create a user."
        };
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 12);

    const newUser = await createUser({
        ...validatedData,
        password: hashedPassword
    });

    return { error: false, user: newUser };
};

export default registerUserService;