"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prisma_1 = __importDefault(require("../../config/prisma"));
const getAllData = async (req, res) => {
    try {
        const data = await prisma_1.default.todo.findMany({
            orderBy: { createdAt: "desc" },
        });
        res.status(200).json({
            success: true,
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `Error in getAllData: ${error}`,
        });
    }
};
const createData = async (req, res) => {
    try {
        const { name, image, price } = req.body;
        if (!name || !image || !price) {
            return res.status(400).json({
                success: false,
                message: "Заполните все поля!!",
            });
        }
        const newObj = {
            name,
            image,
            price,
        };
        const data = await prisma_1.default.todo.create({
            data: newObj,
        });
        res.status(200).json({
            success: true,
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `Error in createData: ${error}`,
        });
    }
};
const updateData = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, image, price } = req.body;
        const index = await prisma_1.default.todo.findUnique({
            where: { id },
        });
        if (!index) {
            return res.status(400).json({
                success: false,
                message: `not found:${id}`,
            });
        }
        const data = await prisma_1.default.todo.update({
            where: { id },
            data: {
                name,
                image,
                price,
            },
        });
        res.status(200).json({
            success: true,
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `Error in updateData: ${error}`,
        });
    }
};
const deleteData = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await prisma_1.default.todo.delete({
            where: { id },
        });
        res.status(200).json({
            success: true,
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `Error in updateData: ${error}`,
        });
    }
};
const getOneProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const data = await prisma_1.default.todo.findUnique({
            where: { id },
        });
        res.status(200).json({
            success: true,
            data,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            error: `Error in getOneProduct: ${error}`,
        });
    }
};
exports.default = {
    getAllData,
    createData,
    updateData,
    deleteData,
    getOneProduct,
};
