import { SpotType } from "../enums/SpotType.enum";

export interface CreateSpotDTO {
  floor: number;
  number: number;
  type: SpotType;
}
