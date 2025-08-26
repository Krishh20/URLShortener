
import {Admin} from "../models/admin.js";
import Jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

import { z } from "zod";

export const signupSchema = z.object({
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(30, "Username must be at most 30 characters"),
  email: z
    .string()
    .email("Invalid email address")
    .transform((val) => val.trim().toLowerCase()), // normalize
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(128, "Password is too long")
    .regex(/(?=.*[A-Za-z])(?=.*\d)/, "Password must contain letters and numbers"),
});

async function Signup(req, res) {
  try {

    const parseResult = signupSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ errors: parseResult.error.flatten() });
    }

    const { username, email, password } = parseResult.data;


    const existingUser = await Admin.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }


    const hashedPassword = await bcrypt.hash(password, 10);


    await Admin.create({
      username,
      email,
      password: hashedPassword,
    });

    return res.json({ message: "Signup Successful" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
}


async function Signin(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required" });
    }


    const user = await Admin.findOne({ username });
    if (!user) {
      return res.status(400).json({ error: "Incorrect credentials" });
    }


    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: "Incorrect credentials" });
    }


    const token = Jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET ,

    );

    res.json({ token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
}


export {Signin,Signup}