import express from "express";
import userController from "../controller/userController.js";

const publicRouter = new express.Router();
publicRouter.post("/api/users", userController.register);
publicRouter.post("/api/users/login", userController.login);
publicRouter.get("/", async (req, res) => {
    res.send("server is running...");
});

export { publicRouter };
