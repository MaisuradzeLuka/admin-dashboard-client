import { z } from "zod";
import { signInSchema, signUpSchema } from "../lib/zodSchemas";

export type SignInData = z.infer<typeof signInSchema>;

export type SignUpData = z.infer<typeof signUpSchema>;
