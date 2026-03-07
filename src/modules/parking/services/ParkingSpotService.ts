import { ParkingSpotRepository } from "../repositories/ParkingSpotRepository";
import { CreateSpotDTO } from "../dtos/CreateSpot.dto";
import { CustomError } from "../../../core/CustomError";
import { HTTP_STATUS } from "../../../core/httpStatus";
import { SpotType } from "../enums/SpotType.enum";

export class ParkingSpotService {
  private repo = new ParkingSpotRepository();

  async createSpot(data: CreateSpotDTO) {
    if (!data.floor || !data.number || !data.type) {
      throw new CustomError("Missing required fields", HTTP_STATUS.BAD_REQUEST);
    }
    if (!Object.values(SpotType).includes(data.type as SpotType)) {
      throw new CustomError(
        "Invalid parking spot type",
        HTTP_STATUS.BAD_REQUEST
      );
    }
    const exists = await this.repo.findSpot(data.floor, data.number);

    if (exists) {
      throw new CustomError(
        "Parking spot already exists on this floor",
        HTTP_STATUS.CONFLICT
      );
    }

    return this.repo.createSpot({
      ...data,
      isOccupied: false,
    });
  }
}
