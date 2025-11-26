import dotenv from "dotenv";
dotenv.config();
import { startServer } from "./server";

const port = process.env.PORT || 3000;

startServer(Number(port)).then(() => {
  console.log(`Server started on port ${port}`);
}).catch(err => {
  console.error("Failed to start server", err);
  process.exit(1);
});
