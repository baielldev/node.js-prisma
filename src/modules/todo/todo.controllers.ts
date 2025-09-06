import { Request, Response } from "express";
import prisma from "../../config/prisma";

const getAllData = async (req: Request, res: Response) => {
  try {
    const data = await prisma.todo.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in getAllData: ${error}`,
    });
  }
};

const createData = async (req: Request, res: Response) => {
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

    const data = await prisma.todo.create({
      data: newObj,
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in createData: ${error}`,
    });
  }
};

const updateData = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, image, price } = req.body;

    const index = await prisma.todo.findUnique({
      where: { id },
    });

    if (!index) {
      return res.status(400).json({
        success: false,
        message: `not found:${id}`,
      });
    }

    const data = await prisma.todo.update({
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
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in updateData: ${error}`,
    });
  }
};

const deleteData = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await prisma.todo.delete({
      where: { id },
    });
    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in updateData: ${error}`,
    });
  }
};

const getOneProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await prisma.todo.findUnique({
      where: { id },
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: `Error in getOneProduct: ${error}`,
    });
  }
};

export default {
  getAllData,
  createData,
  updateData,
  deleteData,
  getOneProduct,
};
