import express from "express";
import cors from "cors";
import { createApp } from "./adapters/inbound/http/app";

export async function startServer(port: number) {
  const app = express();
  app.use(cors());
  app.use(express.json());

  const router = await createApp();
  app.use("/", router);

  return new Promise<void>((resolve) => {
    app.listen(port, () => resolve());
  });
}
