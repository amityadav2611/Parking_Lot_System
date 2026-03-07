import { Schema, model, Document, Types } from "mongoose";

export enum TicketStatus {
  ACTIVE = "ACTIVE",
  COMPLETED = "COMPLETED",
}

export interface IParkingTicket extends Document {
  vehicleNumber: string;
  vehicleType: string;
  spot: Types.ObjectId;
  entryTime: Date;
  exitTime?: Date;
  amount?: number;
  status: TicketStatus;
}

const schema = new Schema<IParkingTicket>(
  {
    vehicleNumber: { type: String, required: true },
    vehicleType: { type: String, required: true },
    spot: { type: Schema.Types.ObjectId, ref: "ParkingSpot" },
    entryTime: { type: Date, default: Date.now },
    exitTime: Date,
    amount: Number,
    status: {
      type: String,
      enum: Object.values(TicketStatus),
      default: TicketStatus.ACTIVE,
    },
  },
  { timestamps: true }
);

export const ParkingTicketModel = model<IParkingTicket>(
  "ParkingTicket",
  schema
);
