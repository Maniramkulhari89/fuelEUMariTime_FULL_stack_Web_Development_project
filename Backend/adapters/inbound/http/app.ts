import express from "express";
import { createRoutes } from "./routes";
export async function createApp() {
  const router = express.Router();
  const r = await createRoutes();
  router.use("/", r);
  return router;
}
