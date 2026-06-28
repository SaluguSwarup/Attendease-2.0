import express from "express";
import authRouter from "./modules/auth/routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
const app = express();
app.use(express.json());
app.use("/api/auth", authRouter);
app.use(errorMiddleware);
export default app;