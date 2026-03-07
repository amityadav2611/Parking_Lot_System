import mongoose from "mongoose";
import { ParkingRepository } from "../repositories/ParkingRepository";
import { CheckInDTO } from "../dtos/CheckIn.dto";
import { CustomError } from "../../../core/CustomError";
import { HTTP_STATUS } from "../../../core/httpStatus";

const { ObjectId } = mongoose.Types;

export class ParkingService {
  private repo = new ParkingRepository();

  private rateMap: Record<string, number> = {
    MOTORCYCLE: 10,
    CAR: 20,
    BUS: 50,
  };

  async checkIn(payload: CheckInDTO) {
    if (!payload.vehicleNumber || !payload.vehicleType) {
      throw new CustomError("Invalid request data", HTTP_STATUS.BAD_REQUEST);
    }
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
      const spot = await this.repo.allocateSpot(payload.vehicleType, session);

      if (!spot) {
        throw new CustomError(
          "No parking spot available",
          HTTP_STATUS.BAD_REQUEST
        );
      }

      const [ticket] = await this.repo.createTicket(
        {
          vehicleNumber: payload.vehicleNumber,
          vehicleType: payload.vehicleType,
          spot: spot._id,
        },
        session
      );

      await session.commitTransaction();

      return ticket;
    } catch (error) {
      await session.abortTransaction();
      throw error;
    } finally {
      session.endSession();
    }
  }

  async checkOut(ticketId: string) {
    if (!ObjectId.isValid(ticketId)) {
      throw new CustomError("Invalid ticketId format", HTTP_STATUS.BAD_REQUEST);
    }
    const ticket = await this.repo.getActiveTicket(ticketId);

    if (!ticket) {
      throw new CustomError("Ticket not found", HTTP_STATUS.NOT_FOUND);
    }

    const exitTime = new Date();

    const duration = exitTime.getTime() - ticket.entryTime.getTime();

    const hours = Math.ceil(duration / (1000 * 60 * 60));

    const amount = hours * this.rateMap[ticket.vehicleType];

    return this.repo.completeTicket(ticketId, {
      exitTime,
      amount,
      status: "COMPLETED",
    } as any);
  }

  async getAvailability() {
    return this.repo.getAvailability();
  }
}
