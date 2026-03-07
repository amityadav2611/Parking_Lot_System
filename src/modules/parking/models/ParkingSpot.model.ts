import { Schema, model, Document } from "mongoose";
import { SpotType } from "../enums/SpotType.enum";
export interface IParkingSpot extends Document {
  floor: number;
  number: number;
  type: SpotType;
  isOccupied: boolean;
}

const schema = new Schema<IParkingSpot>(
  {
    floor: { type: Number, required: true },
    number: { type: Number, required: true },
    type: { type: String, enum: Object.values(SpotType), required: true },
    isOccupied: { type: Boolean, default: false },
  },
  { timestamps: true }
);

schema.index({ type: 1, isOccupied: 1 });

export const ParkingSpotModel = model<IParkingSpot>("ParkingSpot", schema);
