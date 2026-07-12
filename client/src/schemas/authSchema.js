//zod validation for authentication forms (login and register)

import { z } from "zod";

export const loginSchema = z.object({   //Create a rule book
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email address"),

  password: z
    .string()
    .min(8, "Password must be at least 8 characters"),
});

//A schema is a blueprint or set of validation rules that defines what valid data should look like.