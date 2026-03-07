import { Request, Response, NextFunction } from "express";
import { ParkingSpotService } from "../services/ParkingSpotService";
import { CreateSpotDTO } from "../dtos/CreateSpot.dto";
import { HTTP_STATUS } from "../../../core/httpStatus";

export class ParkingSpotController {
  private service = new ParkingSpotService();

  createSpot = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload: CreateSpotDTO = req.body;

      const result = await this.service.createSpot(payload);

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        message: "Parking spot created successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
