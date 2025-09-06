import express from "express";
import { config } from "dotenv";
config();
import router from "./routes";

const buildServer = () => {
  const server = express();

  server.use(express.json());

  server.get("/", (req, res) => {
    res.status(200).json({
      message: "Hello Express",
    });
  });

  server.use("/api", router);

  return server;
};

export default buildServer;
