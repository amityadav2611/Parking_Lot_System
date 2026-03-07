import express from "express";
import parkingRoutes from "./modules/parking/routes/parking.routes";
import { errorHandler } from "./middlewares/error.middleware";

export const app = express();

app.use(express.json());
app.use("/api/parking", parkingRoutes);
app.use(errorHandler);
