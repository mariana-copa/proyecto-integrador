import { Router } from "express";
import { iniciarSesionController, registrar } from "../controllers/authController";

const authRouter = Router();

authRouter.post("/registro", registrar);
authRouter.post("/login", iniciarSesionController);

export default authRouter;
