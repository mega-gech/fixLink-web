FIXLINK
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