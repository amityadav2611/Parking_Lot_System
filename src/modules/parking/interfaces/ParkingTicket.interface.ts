export interface IParkingTicket {
  vehicleNumber: string;
  vehicleType: string;
  entryTime: Date;
  exitTime?: Date;
  amount?: number;
  status: "ACTIVE" | "COMPLETED";
}
