import { SpotType } from "../enums/SpotType.enum";

export interface IParkingSpot {
  floor: number;
  number: number;
  type: SpotType;
  isOccupied: boolean;
}
