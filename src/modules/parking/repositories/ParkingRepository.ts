import mongoose from "mongoose";
import { ParkingSpotModel } from "../models/ParkingSpot.model";
import { ParkingTicketModel } from "../models/ParkingTicket.model";

export class ParkingRepository {
  async allocateSpot(type: string, session: mongoose.ClientSession) {
    return ParkingSpotModel.findOneAndUpdate(
      { type, isOccupied: false },
      { $set: { isOccupied: true } },
      { new: true, session }
    );
  }

  async releaseSpot(spotId: string, session: mongoose.ClientSession) {
    return ParkingSpotModel.findByIdAndUpdate(
      spotId,
      { $set: { isOccupied: false } },
      { session }
    );
  }

  async createTicket(data: any, session: mongoose.ClientSession) {
    return ParkingTicketModel.create([data], { session });
  }

  async getActiveTicket(id: string) {
    return ParkingTicketModel.findOne({
      _id: id,
      status: "ACTIVE",
    });
  }

  async completeTicket(id: string, data: any) {
    return ParkingTicketModel.findByIdAndUpdate(id, data, { new: true });
  }

  async getAvailability() {
    return ParkingSpotModel.aggregate([
      {
        $group: {
          _id: "$type",
          total: { $sum: 1 },
          available: {
            $sum: {
              $cond: [{ $eq: ["$isOccupied", false] }, 1, 0],
            },
          },
        },
      },
    ]);
  }
}
