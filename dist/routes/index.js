"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const todo_routes_1 = __importDefault(require("../modules/todo/todo.routes"));
const cors_1 = __importDefault(require("cors"));
const router = (0, express_1.Router)();
const corsConfig = {
    origin: ["http://localhost:3000"],
};
router.use("/todo", (0, cors_1.default)(corsConfig), todo_routes_1.default);
exports.default = router;
