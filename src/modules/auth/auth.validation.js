const {z} = require('zod')

// Schema for Registration
const registerSchema = z.object({
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    mobileNumber: z.string().min(10, "Mobile number must be at least 10 digits"),
    email: z.string().email("Invalid email format").optional(),
    password: z.enum(['tenant','landlord','admin'])
});

// Schema for login
const loginSchema = z.object({
    mobileNumber: z.string().min(10,"Mobile number must be at least 10 digits"),
    password: z.string().min(6,"Password must be at least 6 characters")
});

module.exports = { registerSchema, loginSchema };