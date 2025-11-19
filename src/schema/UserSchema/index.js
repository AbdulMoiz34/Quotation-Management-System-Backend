import Joi from "joi";

const userSchema = Joi.object({
    username: Joi.string().required().messages({
        "string.empty": "Username is required"
    }),
    email: Joi.string().email().required().messages({
        "string.email": "Invalid email format",
        "string.empty": "Email is required"
    }),
    password: Joi.string().min(6).required().messages({
        "string.min": "Password must be at least 6 characters",
        "string.empty": "Password is required"
    }),
    role: Joi.string().valid("admin", "user").default("user"),
    adminId: Joi.string().optional().allow(null, ""),
    companyName: Joi.string().optional().allow("")
});

export default userSchema;