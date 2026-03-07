import { Request, Response, NextFunction } from "express";
import { ParkingService } from "../services/ParkingService";
import { CheckInDTO } from "../dtos/CheckIn.dto";
import { CheckOutDTO } from "../dtos/CheckOut.dto";
import { HTTP_STATUS } from "../../../core/httpStatus";

export class ParkingController {
  private service = new ParkingService();

  checkIn = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload: CheckInDTO = req.body;

      const result = await this.service.checkIn(payload);

      res.status(HTTP_STATUS.CREATED).json({
        success: true,
        message: "Vehicle checked in successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  checkOut = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const payload: CheckOutDTO = req.body;

      const result = await this.service.checkOut(payload.ticketId);

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: "Vehicle checked out successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };

  getAvailability = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const result = await this.service.getAvailability();

      res.status(HTTP_STATUS.OK).json({
        success: true,
        message: "Availability fetched successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  };
}
