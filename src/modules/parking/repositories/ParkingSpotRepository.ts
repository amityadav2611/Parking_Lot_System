import { ParkingSpotModel } from "../models/ParkingSpot.model";
import { IParkingSpot } from "../interfaces/ParkingSpot.interface";

export class ParkingSpotRepository {
  async findSpot(floor: number, number: number) {
    return ParkingSpotModel.findOne({ floor, number });
  }

  async createSpot(data: IParkingSpot) {
    return ParkingSpotModel.create(data);
  }
}
