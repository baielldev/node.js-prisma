import { Router } from "express";
import todoRoutes from "../modules/todo/todo.routes";
import cors from "cors";

const router = Router();

const corsConfig = {
  origin: ["http://localhost:3000"],
};

router.use("/todo", cors(corsConfig), todoRoutes);

export default router;
