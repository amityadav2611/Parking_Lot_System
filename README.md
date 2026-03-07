🚗 Smart Parking Lot System

A backend system to manage a multi-floor smart parking lot that automatically allocates parking spots based on vehicle type, tracks entry/exit times, and calculates parking fees.

Built using Node.js, TypeScript, Express, and MongoDB with a clean layered architecture and strong typing using DTOs and Interfaces.


✨ Features

🚗 Automatic parking spot allocation

🏍️ Supports multiple vehicle types

🏢 Multi-floor parking management

⏱ Vehicle check-in & check-out tracking

💰 Parking fee calculation

📊 Real-time parking availability

🧪 API integration tests

🧱 Clean architecture with DTOs and interfaces


🧱 Architecture

The system follows a layered architecture.
Controller → Service → Repository → Database

Layer Responsibilities

Controller → Handles API requests

Service → Business logic

Repository → Database queries

DTO → Request validation

Interface → Type safety

📂 Project Structure

Parking_Lot_System
│
├── src
│   │
│   ├── config                # Environment & app configuration
│   │
│   ├── core                  # Core utilities (DB connection, errors, status codes)
│   │
│   ├── middlewares           # Express middlewares
│   │
│   ├── modules
│   │   └── parking
│   │        ├── controllers  # Handle API requests
│   │        ├── services     # Business logic
│   │        ├── repositories # Database queries
│   │        ├── models       # Mongoose schemas
│   │        ├── dto          # Request DTOs
│   │        ├── interfaces   # TypeScript interfaces
│   │        ├── enums        # Enums (SpotType etc.)
│   │        └── routes       # Parking routes
│   │
│   ├── utils                 # Helper functions
│   │
│   ├── tests
│   │    └── parking.test.ts  # API tests
│   │
│   ├── app.ts                # Express app setup
│   └── server.ts             # Server entry point
│
├── .env                      # Environment variables
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript configuration
└── README.md                 # Project documentation



⚙️ Tech Stack

Node.js

TypeScript

Express

MongoDB

Mongoose

Supertest (API testing)


🚀 Installation

Clone project
git clone https://github.com/amityadav2611/Parking_Lot_System.git

Move to project folder
cd Parking_Lot_System

Install dependencies
npm install


⚙️ Environment Variables

Create .env
PORT=3001
MONGO_URL=mongodb://localhost:27017/parking_lot


▶️ Run Project

Start development server
npm run dev

Server runs on
http://localhost:3001


📡 API Endpoints
Create Parking Spot
POST /api/parking/spot

Check Parking Availability
GET /api/parking/availability

Vehicle Check-In
POST /api/parking/check-in

Vehicle Check-Out
POST /api/parking/check-out


💰 Fee Calculation

Parking fee is calculated based on parking duration.
Fee = hourlyRate × hoursParked


🧪 Run Tests
npx ts-node src/tests/parking.test.ts

Expected output
15 tests
15 pass
0 fail


⚠ Error Handling

Custom centralized error handling using CustomError.

Example:
throw new CustomError("Parking spot already exists", HTTP_STATUS.CONFLICT);



📈 Future Improvements

- Redis based spot locking
- Multi-floor allocation optimization
- Real-time availability with WebSockets
- Payment gateway integration
- Admin dashboard
- Docker deployment
- Load testing


👨‍💻 Author

Amit Yadav
Backend Developer
Node.js • TypeScript • MongoDB