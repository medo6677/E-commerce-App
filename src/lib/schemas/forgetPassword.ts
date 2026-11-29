import { z } from "zod";

// Reset email validation
export const forgotPasswordEmailSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address"),
});
// Reset OTP validation
export const otpSchema = z.object({
  resetCode: z
    .string()
    .trim()
    .min(1, "Verification code is required")
    .length(6, "Verification code must be exactly 6 digits")
    .regex(/^\d{6}$/, "Verification code must contain numbers only"),
});

// New password validation
export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, "New password is required")
      .regex(
        /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
      ),

    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });

  
  export type ForgotPasswordEmailValues = z.infer<
  typeof forgotPasswordEmailSchema
  >;
  export type OtpFormValues = z.infer<typeof otpSchema>;
  
  export type ResetPasswordFormValues = z.infer<typeof resetPasswordSchema>;