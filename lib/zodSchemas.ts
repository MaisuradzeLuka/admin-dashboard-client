import z from "zod";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signInSchema = z.object({
  email: z.string().refine((val) => EMAIL_RE.test(val), {
    message: "Please provide a valid email address",
  }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 6 characters long" }),
});

export const signUpSchema = z
  .object({
    name: z.string().min(1, { message: "Full name is required" }),
    email: z.string().refine((val) => EMAIL_RE.test(val), {
      message: "Please provide a valid email address",
    }),
    password: z
      .string()
      .min(8, { message: "Password must be at least 6 characters long" }),
    confirmPassword: z
      .string()
      .min(8, { message: "Please confirm your password" }),
    image: z.string().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"],
  });

export type SignInSchema = z.infer<typeof signInSchema>;
export type SignUpSchema = z.infer<typeof signUpSchema>;
