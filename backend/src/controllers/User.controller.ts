import { type Request, type Response } from "express";
import User from "../models/User.model.js";

export async function createCurrentUser(request: Request, response: Response) {
  try {
    console.log(request.body);
    const { auth0Id } = request.body;
    const existingUser = await User.findOne({ auth0Id });

    if (existingUser) {
      return response.status(200).send();
    }

    const newUser = new User(request.body);
    await newUser.save();

    response.status(201).json({ status: "success", user: newUser });
  } catch (error) {
    console.log(error);
    response
      .status(500)
      .json({ status: "fail", message: "Error creating user." });
  }
}
