import { Router } from "express";
import { ParkingController } from "../controllers/ParkingController";
import { ParkingSpotController } from "../controllers/ParkingSpotController";

const router = Router();
const parkingController = new ParkingController();
const spotController = new ParkingSpotController();

router.post("/check-in", parkingController.checkIn);
router.post("/check-out", parkingController.checkOut);

router.post("/spot", spotController.createSpot);
router.get("/availability", parkingController.getAvailability);

export default router;
