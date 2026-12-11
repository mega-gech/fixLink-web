# FixLink

Local service booking and coordination platform for repair and maintenance work in Addis Ababa.

## Client setup

Requires Node.js 20.9 or newer and npm.

```sh
cd client
npm install
npm run dev
```

Open <http://localhost:3000>. To create and run a production build, use `npm run build` and then `npm start`.

The client provides public service discovery and customer, provider, and administrator workspaces. Set `NEXT_PUBLIC_FIXLINK_API_URL` when the API is not at `http://localhost:4000/api`.

## Backend setup

Requires Node.js 20.9 or newer and npm. The Express API is an independent project in `server/` and exposes REST endpoints under `/api`.

```sh
cd server
npm install
cp .env.example .env
npm run dev
```

Set `WEB_ORIGIN` in `.env` to the client origin allowed by CORS (defaults to `http://localhost:3000`) and `PORT` to the API port (defaults to `4000`). Set `DATABASE_URL` to the FixLink MySQL database and `JWT_SECRET` to a randomly generated secret of at least 32 characters. Do not commit these values. Apply the database migrations below before using the API. Cloudinary is optional; set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` together to use authenticated Cloudinary image storage. If they are absent, the API stores uploads locally.

Use `npm run build` to compile TypeScript into `server/dist/`, then `npm start` to run the compiled server. `npm run typecheck` checks the TypeScript source without emitting files.

## Database setup

The MySQL schema and Prisma deployment tools are isolated in `database/`. This package can be installed and deployed independently from the client and API.

```sh
cd database
npm install
cp .env.example .env
npm run validate
npm run generate
```

Set `DATABASE_URL` in `database/.env` to the same MySQL connection string used by the server, then apply committed migrations with `npm run migrate:deploy`. Provision the first administrator from the server environment using `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and optional `ADMIN_FULL_NAME`, then run `cd server && npm run admin:create`. The command refuses to create another bootstrap administrator once one exists. Never expose these credentials in client variables.

## Authentication flow

The client submits credentials to `POST /api/auth/login`; registration uses `POST /api/auth/register/customer` or `POST /api/auth/register/provider`. Passwords are hashed with bcrypt before storage. Successful login or registration returns the user role and sets a 15-minute signed JWT in the `fixlink_session` HTTP-only, SameSite=Lax cookie. The cookie is Secure in production. The JWT is not returned in JSON or stored in browser local storage. Client requests include credentials, and the API CORS configuration allows credentials only from `WEB_ORIGIN`.

Login redirects customers to `/customer/dashboard`, providers to `/provider/dashboard`, and administrators to `/admin/dashboard`. A customer login also honors a safe, same-site `next` path when supplied. There is no public administrator registration endpoint. Password recovery and live push notifications are not implemented. In-app notifications are stored and retrieved through the API.

## Independent deployments

`client/`, `server/`, and `database/` each have their own `package.json`, lockfile, and environment configuration. Install dependencies and configure deployment from the directory being deployed. For example, deploy the API with `cd server && npm ci && npm run build`, and deploy the client with `cd client && npm ci && npm run build`.

## Production deployment with Docker Compose

The repository includes production Dockerfiles and a Compose stack for the web client, API, MySQL, and Prisma migrations. Use a host with Docker Engine and the Compose plugin installed. Put a reverse proxy or managed HTTPS load balancer in front of the client and API, and point the public DNS names at it.

1. Copy `.env.example` to `.env` and set strong, unique `MYSQL_PASSWORD`, `MYSQL_ROOT_PASSWORD`, and `JWT_SECRET` values. For Compose's MySQL URL interpolation, use URL-safe alphanumeric passwords (for example, generate with `openssl rand -hex 32`). Set `WEB_ORIGIN` to the exact public web origin and `NEXT_PUBLIC_FIXLINK_API_URL` to the public API URL ending in `/api`. This client URL is baked into the image during build, so rebuild after changing it.
2. Run `docker compose up --build -d`. Compose waits for MySQL, applies committed migrations, then starts the API and client. Check `docker compose ps` and `https://api.example.com/api/health` after configuring the proxy and replacing the example domains.
3. Bootstrap the first administrator once the API is running: export `ADMIN_EMAIL`, `ADMIN_PASSWORD` (12+ characters), `ADMIN_FULL_NAME`, and `ADMIN_PHONE` in your shell, then run `docker compose exec -e ADMIN_EMAIL -e ADMIN_PASSWORD -e ADMIN_FULL_NAME -e ADMIN_PHONE api node dist/scripts/create-admin.js`. Remove the bootstrap credentials from the environment afterward. The command validates all four values and refuses to create another administrator if one already exists.

The Compose stack stores MySQL data and local uploads in named volumes. Back up both volumes and test restores. Local uploads suit a single API instance; configure the three Cloudinary values for shared image storage before scaling API replicas. Keep MySQL private to the Compose network. Terminate HTTPS at the proxy, allow only the required public web/API traffic, and configure proxy timeouts and request body limits to accommodate the API's 5 MB image upload limit. Store production secrets in the host's secret manager rather than committing `.env`.

For managed hosting, deploy the packages independently: provide the same production `DATABASE_URL` to the migration job and API, run `database`'s `npm ci && npm run migrate:deploy` once per release before switching traffic, run the server's `npm ci && npm run build` and `npm start`, and deploy the client with `NEXT_PUBLIC_FIXLINK_API_URL` set at build time. Persist `server/uploads` or use Cloudinary. Configure the provider's health check to use `/api/health`.

## Project brief

Short Project Documentation
Design and Development of a Local Service Booking and Coordination Platform
for Repair and Maintenance Services in Addis Ababa, Ethiopia
Version 1.0
1. Project Overview
FixLink is a web- and mobile-based platform designed to connect customers with local repair and maintenance service providers in Addis Ababa. Customers can submit service requests, describe their problems, provide their location, and select a preferred service time. Relevant providers can respond with estimated prices and arrival times. Customers can compare offers, select a provider, and follow the booking until the service is completed.
2. Project Objectives
    - Connect customers with local repair and maintenance service providers.
    - Simplify service request submission and booking.
    - Allow providers to submit price estimates and expected arrival times.
    - Improve transparency through customer ratings and reviews.
    - Help providers organize and manage service requests.
    - Provide administrators with tools to manage and monitor the platform.
3. Target Users
    - Customers: Individuals and households seeking repair and maintenance services.
    - Service providers: Plumbers, electricians, appliance technicians, phone repair technicians, and other specialists.
    - Administrators: People responsible for managing users, provider listings, service categories, and reported issues.
4. Main System Functionalities
Functionality	Description
User registration and authentication	Registration, login, and role-based access for customers, providers, and administrators.
Service category management	Organize services such as plumbing, electrical repair, appliance maintenance, and phone repair.
Provider profiles	Manage provider skills, services, contact details, and service areas.
Service requests	Submit a repair problem, location, preferred time, and optional supporting photos.
Provider offers	Submit estimated prices and expected arrival times for relevant requests.
Offer comparison and selection	Compare provider responses and select a suitable offer.
Booking and status tracking	Track bookings through pending, accepted, in progress, completed, and cancelled statuses.
Ratings and reviews	Allow customers to review providers after completed services.
Notifications	Send updates about offers, booking confirmations, and status changes.
Administrative dashboard	Manage users, providers, categories, and reported issues.
5. Technology Stack
Component	Technology
Web application	Next.js + TypeScript
Mobile application	Flutter + Dart (Android and iOS)
Backend API	Node.js + Express.js
Database	MySQL
ORM / database access	Prisma
Authentication	JSON Web Tokens (JWT)
Image storage	Cloudinary
Maps and location	Google Maps or OpenStreetMap
Push notifications	Firebase Cloud Messaging
Version control	Git and GitHub
6. System Architecture
FixLink will use a shared-backend architecture. The Next.js web application and Flutter mobile application will communicate with the same Express.js REST API. The API will handle authentication, business rules, service requests, provider offers, bookings, and other operations. MySQL will store the platform's structured data, and Prisma will be used by the backend to access and manage the database.
Client applications: Next.js Web  |  Flutter Mobile
Backend: Node.js + Express.js REST API
Database: MySQL (accessed through Prisma)
7. Development Phases
    1. Phase 1: Requirements analysis and system design.
    2. Phase 2: Database design and backend API development.
    3. Phase 3: Next.js web application development.
    4. Phase 4: Flutter mobile application development.
    5. Phase 5: Integration, testing, and bug fixing.
    6. Phase 6: Deployment and final documentation.
8. Project Scope
The initial implementation will focus on selected service categories and selected areas within Addis Ababa to keep the project feasible and testable. Initial categories will include:
    - Plumbing services
    - Electrical repair
    - Appliance maintenance
    - Phone repair
Advanced capabilities such as online payments, real-time provider tracking, and in-app messaging may be considered for later versions, depending on time and project resources.
9. Expected Outcomes
    - A functional web application for customers, providers, and administrators.
    - A mobile application for Android and iOS.
    - A centralized database for users, service requests, offers, and bookings.
    - Improved coordination between customers and local service providers.
    - A foundation that can be expanded with additional services and features.
