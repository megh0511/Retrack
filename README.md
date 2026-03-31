# Retrack – Book Discovery & Reading Management Platform

Retrack is a full-stack web application designed for book enthusiasts to discover new titles, track their reading progress, manage reading lists, and get AI-assisted recommendations.

## Tech Stack
- **Frontend:** React + Vite + Tailwind CSS + Lucide Icons + Framer Motion
- **Backend:** Spring Boot (Java)
- **Database:** MySQL
- **Design Style:** Fable UI (Modern, clean, card-based)

---

## 1. Prerequisites
- **Node.js** (v18 or higher)
- **Java JDK 17+**
- **MySQL Server**
- **IDE:** Spring Tools Suite (STS) for Eclipse or similar for backend, VS Code or Trae for frontend.

---

## 2. Database Setup
1. Open your MySQL client (e.g., MySQL Workbench or Command Line).
2. Create a database named `retrack_db`:
   ```sql
   CREATE DATABASE retrack_db;
   ```
3. Run the provided `schema.sql` file to create the necessary tables.

---

## 3. Backend Setup (Spring Boot)
1. Open **Eclipse** or **Spring Tools Suite**.
2. Create a new **Spring Starter Project**:
   - Name: `retrack`
   - Group: `com.retrack`
   - Artifact: `retrack`
   - Package: `com.retrack.retrack`
   - Java Version: 17+
   - Packaging: Jar
3. Add the following dependencies during setup:
   - Spring Web
   - Spring Data JPA
   - MySQL Driver
   - Lombok (optional but recommended)
4. Manually copy the provided backend files (Controllers, Services, Repositories, Entities) into their respective folders under `src/main/java/com/retrack/retrack/`.
5. Update `src/main/resources/application.properties` with your MySQL credentials.
6. Run the application as a **Spring Boot App**.

---

## 4. Frontend Setup (React)
1. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open your browser at `http://localhost:5173`.

---

## 5. Project Structure
### Frontend (React)
- `src/components`: Reusable UI components (Navbar, BookCard, etc.)
- `src/pages`: Main application pages (Home, BookDetails, etc.)
- `src/services`: API call configurations
- `src/assets`: Images and static assets
- `src/styles`: Custom CSS and Tailwind configuration

### Backend (Spring Boot)
- `com.retrack.retrack.entity`: JPA Entities (User, Book, etc.)
- `com.retrack.retrack.repository`: Data access interfaces
- `com.retrack.retrack.service`: Business logic
- `com.retrack.retrack.controller`: REST API endpoints
