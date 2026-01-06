# SPA & Wellness Booking App 🌿

A full-stack, monorepo booking application built with the latest web technologies. This application allows users to book spa and wellness appointments through a seamless, multi-step wizard interface.

![Booking App Cover](assets/bookingApp-1.png)

## 🚀 Tech Stack

This project is built as a **Monorepo** using **TurboRepo** and **pnpm**.

### Frontend (`apps/frontend`)
* **Framework:** Next.js 16 (App Router)
* **Core:** React 19
* **Styling:** Tailwind CSS v4
* **Icons:** Lucide React
* **State/Forms:** React Hook Form
* **Date Management:** React Day Picker

### Backend (`apps/backend`)
* **Framework:** NestJS 11
* **Language:** TypeScript
* **Database:** PostgreSQL (via Docker)
* **ORM:** Prisma
* **Architecture:** Modular Architecture

---

## ✨ Features

* **Multi-step Booking Wizard:** Smooth progression through Date, Time, Details, and Summary steps.
* **Real-time Availability:** Visual indicators for available (Green) and booked slots.
* **Responsive Design:** Optimized for mobile and desktop using the latest Tailwind CSS.
* **Form Validation:** Robust validation for user details using React Hook Form.
* **Booking Confirmation:** Instant visual feedback upon successful booking.

---

## 📸 Screenshots

| Step 1: Select Date | Step 2: Select Time |
| :---: | :---: |
| ![Select Date](assets/bookingApp-1.png) | ![Select Time](assets/bookingApp-2.png) |

| Step 3: User Details | Step 4: Summary |
| :---: | :---: |
| ![User Details](assets/bookingApp-3.png) | ![Summary](assets/bookingApp-4.png) |

| Confirmation |
| :---: |
| ![Success](assets/bookingApp-5.png) |

---

## 📂 Project Structure
```
├── apps
│   ├── backend         # NestJS API
│   │   ├── src
│   │   └── prisma
│   └── frontend        # Next.js Application
│       ├── src
│       │   ├── app
│       │   ├── components
│       │   ├── lib
│       │   └── types
├── docker-compose.yml  # Docker configuration
├── packages            # Shared configurations (ui, config, etc.)
├── turbo.json          # TurboRepo configuration
└── package.json
```

## 🛠️ Getting Started

Follow these steps to run the project locally.

### Prerequisites
* Node.js (v18 or higher)
* pnpm (`npm install -g pnpm`)
* Docker (for the PostgreSQL database)

### 1. Clone the Repository
```bash
git clone [https://github.com/your-username/booking-app.git](https://github.com/your-username/booking-app.git)
cd booking-app
````

## ↓ Install Dependencies
````
pnpm install
````
## Database Setup (Docker)
Start the PostgreSQL container and push the Prisma schema:
````
# Start Docker containers (ensure you have a docker-compose.yml at root or backend)
docker-compose up -d

# Generate Prisma Client and Push Schema
pnpm --filter backend exec prisma generate
pnpm --filter backend exec prisma db push
`````

## Run the Application
````
pnpm dev

Frontend: http://localhost:3000
Backend: http://localhost:3001
````