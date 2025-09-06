import { Router } from "express";
import todoControllers from "./todo.controllers";

const router = Router();
router.get("/get-all", todoControllers.getAllData);
router.post("/create", todoControllers.createData);
router.put("/update/:id", todoControllers.updateData);
router.delete("/delete/:id", todoControllers.deleteData);
router.get("/details/:id", todoControllers.getOneProduct);
export default router;
