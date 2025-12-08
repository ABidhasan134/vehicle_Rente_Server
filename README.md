🚗Vehicle Rente System🚗

A complete backend solution for vehicle rental management, built with Express.js, TypeScript, PostgreSQL, JWT Authentication, and bcrypt.
This system supports booking, returning vehicles, and managing users, ensuring safe and efficient rental operations.

 Live Server URL
live url:  https://vehicle-rente-server-ezrh4eb48-abid-hasans-projects-ae907b12.vercel.app

GitHub Repository
GitHub Repo: https://github.com/ABidhasan134/vehicle_Rente_Server

🚀 Features

🔐 User Authentication

JWT-based login & registration

Password hashing using bcrypt

🚗 Vehicle Management

Add new vehicles

Fetch all vehicles

Check vehicle availability

📅 Rental Booking System

Book a vehicle

Track booking duration

Mark vehicle as returned

🕒 Auto Status Update with Node-Cron

Automatically updates bookings when the return date passes

🧩 REST API Architecture (CRUD)

🛡 Role-based Authorization (Admin / User)

🌐 PostgreSQL Database Integration

⚙ TypeScript for Type Safety

| Technology     | Purpose                            |
| -------------- | ---------------------------------- |
| **Express.js** | Server Framework                   |
| **TypeScript** | Type Safety & Developer Experience |
| **PostgreSQL** | Relational Database                |
| **Node-Cron**  | Automated scheduled jobs           |
| **bcrypt**     | Password hashing                   |
| **JWT**        | Secure Authentication              |
| **Vercel**     | Server Deployment                  |

vehicle_Rente_Server/
│── src/
│   ├── config/
│   ├── modules/
│   ├── middleware/
│   ├── utils/
│   ├── app.ts
│   └── server.ts
│
│── .env
│── tsconfig.json
│── package.json
└── README.md

Clone the repository
git clone https://github.com/ABidhasan134/vehicle_Rente_Server.git
cd vehicle_Rente_Server

Install dependencies
npm install

Create a .env file
DATABASE_URL=postgresql://...
JWT_SECRET=your_jwt_secret(64 I have use) 
PORT=5000

Run the server in development
npm run dev

Build production
npm run build

🕒 Node-Cron Automation
Automatically checks daily for:
Overdue bookings
Vehicles past return date
Updates booking stat

