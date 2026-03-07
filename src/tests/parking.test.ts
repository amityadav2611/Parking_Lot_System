import dotenv from "dotenv";
dotenv.config();

import * as tap from "tap";
import supertest from "supertest";
import { app } from "../app";
import { Database } from "../core/database";
import mongoose from "mongoose";

const server = supertest(app);

let ticketId: string = "";
let spotId: string = "";

tap.before(async () => {
  await Database.connect();
});

tap.teardown(async () => {
  await mongoose.connection.close();
});

/*
==================================
CREATE PARKING SPOT
==================================
*/

tap.test("POST /api/parking/spot - create spot", async (t) => {

  const res = await server.post("/api/parking/spot").send({
    floor: 1,
    number: 1,
    type: "CAR",
  });
  spotId = res.body?.data?._id;

  t.ok(res.status === 201 || res.status === 200);
  t.ok(spotId);

});

/*
==================================
CREATE SECOND SPOT
==================================
*/

tap.test("POST /api/parking/spot - second spot", async (t) => {

  const res = await server.post("/api/parking/spot").send({
    floor: 1,
    number: 2,
    type: "CAR",
  });

  t.ok(res.status === 201 || res.status === 200);

});

/*
==================================
DUPLICATE SPOT
==================================
*/

tap.test("POST /api/parking/spot duplicate", async (t) => {

  const res = await server.post("/api/parking/spot").send({
    floor: 1,
    number: 1,
    type: "CAR",
  });

  t.ok(res.status === 400 || res.status === 409 || res.status === 500);

});

/*
==================================
INVALID SPOT DATA
==================================
*/

tap.test("POST /api/parking/spot invalid body", async (t) => {

  const res = await server.post("/api/parking/spot").send({
    floor: 1
  });

  t.ok(res.status === 400 || res.status === 422);
  // t.equal(res.status, 500);

});

/*
==================================
CHECK AVAILABILITY
==================================
*/

tap.test("GET /api/parking/availability", async (t) => {

  const res = await server.get("/api/parking/availability");

  t.equal(res.status, 200);
  t.ok(Array.isArray(res.body.data));

});

/*
==================================
CHECK IN VEHICLE
==================================
*/

tap.test("POST /api/parking/check-in success", async (t) => {

  const res = await server.post("/api/parking/check-in").send({
    vehicleNumber: "DL01AB1234",
    vehicleType: "CAR",
  });

  ticketId = res.body.data._id;

  t.ok(res.status === 200 || res.status === 201);
  t.ok(ticketId);

});

/*
==================================
CHECK IN SECOND VEHICLE
==================================
*/

tap.test("POST /api/parking/check-in second car", async (t) => {

  const res = await server.post("/api/parking/check-in").send({
    vehicleNumber: "DL01AB5678",
    vehicleType: "CAR",
  });

  t.ok(res.status === 200 || res.status === 201);

});

/*
==================================
NO SPOT AVAILABLE
==================================
*/

tap.test("POST /api/parking/check-in no spot available", async (t) => {

  const res = await server.post("/api/parking/check-in").send({
    vehicleNumber: "DL01AB9999",
    vehicleType: "CAR",
  });

  t.ok(res.status === 400 || res.status === 409 || res.status === 500);

});

/*
==================================
INVALID CHECKIN DATA
==================================
*/

tap.test("POST /api/parking/check-in invalid data", async (t) => {

  const res = await server.post("/api/parking/check-in").send({
    vehicleNumber: "DL01XX1111"
  });

  t.ok(res.status === 400 || res.status === 422);
  // t.equal(res.status, 500);

});

/*
==================================
CHECK AVAILABILITY AFTER CHECKIN
==================================
*/

tap.test("GET availability after check-in", async (t) => {

  const res = await server.get("/api/parking/availability");

  t.equal(res.status, 200);

});

/*
==================================
CHECK OUT VEHICLE
==================================
*/

tap.test("POST /api/parking/check-out success", async (t) => {

  const res = await server.post("/api/parking/check-out").send({
    ticketId: ticketId,
  });

  t.equal(res.status, 200);

});

/*
==================================
CHECK OUT SAME TICKET AGAIN
==================================
*/

tap.test("POST /api/parking/check-out duplicate", async (t) => {

  const res = await server.post("/api/parking/check-out").send({
    ticketId: ticketId,
  });

  t.ok(res.status === 400 || res.status === 404);
  // t.equal(res.status, 500);

});

/*
==================================
INVALID TICKET ID
==================================
*/

tap.test("POST /api/parking/check-out invalid ticket", async (t) => {

  const res = await server.post("/api/parking/check-out").send({
    ticketId: "64c7a8e7c93f000000000000",
  });

  t.ok(res.status === 400 || res.status === 404 || res.status === 500);

});

/*
==================================
INVALID CHECKOUT BODY
==================================
*/

tap.test("POST /api/parking/check-out invalid body", async (t) => {

  const res = await server.post("/api/parking/check-out").send({});

  t.ok(res.status === 400 || res.status === 422);
  // t.equal(res.status, 500);

});

/*
==================================
CHECK AVAILABILITY AFTER CHECKOUT
==================================
*/

tap.test("GET availability after checkout", async (t) => {

  const res = await server.get("/api/parking/availability");

  t.equal(res.status, 200);

});

tap.teardown(() => {
  process.exit(0);
});