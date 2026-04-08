# 🧠 HireIQ — AI-Powered Recruitment Platform

<p align="center">
  <strong>Hire Smarter. Interview Better. Powered by AI.</strong>
</p>

<p align="center">
  HireIQ is a full-stack recruitment platform that connects candidates, recruiters, and administrators through AI-powered resume analysis, candidate evaluation, job management, and mock interviews.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Java-21-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java 21" />
  <img src="https://img.shields.io/badge/Spring%20Boot-3.4-6DB33F?style=for-the-badge&logo=springboot&logoColor=white" alt="Spring Boot" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Docker-Enabled-2496ED?style=for-the-badge&logo=docker&logoColor=white" alt="Docker" />
</p>

<p align="center">
  <a href="#-features">Features</a> •
  <a href="#-architecture">Architecture</a> •
  <a href="#-technology-stack">Tech Stack</a> •
  <a href="#-getting-started">Getting Started</a> •
  <a href="#-api-overview">API</a> •
  <a href="#-project-structure">Project Structure</a>
</p>

---

## 📌 Overview

Recruitment often involves repetitive manual work: reviewing resumes, comparing candidates against job requirements, conducting initial interviews, and tracking applications.

**HireIQ** streamlines these workflows using AI-assisted tools while keeping candidates, recruiters, and administrators in separate role-based portals.

The platform enables:

* Candidates to create profiles, upload resumes, discover jobs, apply, and practice AI-generated interviews.
* Recruiters to create job postings, review applicants, compare candidate profiles, and manage application statuses.
* Administrators to manage users, approve recruiters, monitor platform activity, and view system-wide analytics.
* AI-assisted resume analysis, interview generation, answer evaluation, and candidate ranking using Google Gemini.

> **Note:** AI-generated scores, recommendations, and evaluations are decision-support tools. They should not be treated as the sole basis for hiring decisions.

---

## ✨ Features

### 🔐 Authentication & Authorization

* Secure user registration and login
* JWT-based authentication
* Access and refresh token support
* Refresh token rotation
* Role-based access control
* Email verification workflow
* Forgot-password and password-reset workflow
* Protected frontend routes
* Secure password hashing

### 👤 Candidate Portal

* Create and manage a candidate profile
* Upload and manage resumes
* Extract text from PDF resumes using Apache PDFBox
* Receive AI-generated resume analysis
* View:

  * ATS compatibility score
  * Technical and professional strengths
  * Areas for improvement
  * Missing or recommended skills
  * Resume summary
* Search and filter job postings
* View detailed job descriptions
* Apply for available jobs
* Track application status
* View application history
* Take AI-generated mock interviews
* Receive question-by-question feedback
* Review interview performance and history

### 👨‍💼 Recruiter Portal

* Create and publish job postings
* Edit, close, or manage existing jobs
* Define required skills and job requirements
* View all applicants for a job
* Review candidate profiles and resumes
* Download uploaded resumes
* View AI-generated candidate analysis
* Compare and rank candidates
* Update application status:

  * Applied
  * Under Review
  * Shortlisted
  * Rejected
  * Selected
* View recruitment analytics and application metrics

### 🛡️ Admin Portal

* View and manage platform users
* Approve or reject recruiter accounts
* Suspend or reactivate users
* Remove accounts when required
* Monitor jobs and applications
* View platform-wide analytics
* Track user registrations
* Review system activity and audit logs

### 🤖 AI-Powered Features

* Resume analysis based on candidate information and job requirements
* ATS-style resume scoring
* Skill-gap identification
* Strength and weakness analysis
* AI-generated mock interview questions
* Context-aware interview evaluation
* Feedback for individual answers
* Overall interview performance summary
* Candidate ranking assistance for recruiters

### 🎨 User Experience

* Responsive, mobile-first interface
* Dark and light themes
* Smooth theme transitions
* Modern dashboard layouts
* Interactive charts
* Animated UI components
* Accessible forms and validation feedback
* Role-specific navigation
* Protected routes and authorization-aware UI

---

## 🏗️ Architecture

```text
┌──────────────────────────────────────────────────────┐
│                   React Frontend                     │
│                                                      │
│  React • Vite • Tailwind CSS • Redux Toolkit        │
│  React Router • Axios • React Hook Form             │
└─────────────────────────┬────────────────────────────┘
                          │
                          │ HTTPS / REST API
                          │ JWT Authentication
                          ▼
┌──────────────────────────────────────────────────────┐
│                Spring Boot Backend                   │
│                                                      │
│  Controllers → Services → Repositories               │
│                                                      │
│  Spring Security • JPA • Validation • Mail          │
│  Exception Handling • Audit Logging                 │
└───────────────┬──────────────────────┬───────────────┘
                │                      │
                ▼                      ▼
┌────────────────────────┐   ┌─────────────────────────┐
│       PostgreSQL       │   │     Google Gemini AI    │
│                        │   │                         │
│ Users • Jobs           │   │ Resume Analysis        │
│ Applications           │   │ Interview Generation   │
│ Interviews • Tokens    │   │ Answer Evaluation      │
└────────────────────────┘   └─────────────────────────┘
```

### Backend Design Principles

* **Layered architecture**
  Controllers handle HTTP requests, services contain business logic, and repositories manage database access.

* **DTO-based API design**
  Database entities are not exposed directly through API responses.

* **Separation of concerns**
  Authentication, AI integration, resume processing, job management, and application workflows are separated into focused modules.

* **Centralized exception handling**
  API errors follow a consistent response structure.

* **Validation**
  Incoming requests are validated before business logic is executed.

* **Audit support**
  Important entities track creation and modification timestamps.

* **Role-based authorization**
  Candidate, Recruiter, and Admin permissions are enforced on protected operations.

---

## 🛠️ Technology Stack

### Backend

| Technology           | Purpose                               |
| -------------------- | ------------------------------------- |
| Java 21              | Core backend language                 |
| Spring Boot 3.4      | Backend application framework         |
| Spring Web           | REST API development                  |
| Spring Data JPA      | Database persistence                  |
| Spring Security      | Authentication and authorization      |
| PostgreSQL           | Relational database                   |
| JWT                  | Stateless authentication              |
| Spring Mail          | Email verification and password reset |
| Apache PDFBox        | PDF resume text extraction            |
| Google Gemini API    | AI analysis and interview features    |
| Lombok               | Boilerplate reduction                 |
| MapStruct            | DTO and entity mapping                |
| JUnit 5              | Unit testing                          |
| Mockito              | Mock-based testing                    |
| Spring Boot Actuator | Application health and monitoring     |
| Maven                | Dependency and build management       |
| Docker               | Containerization                      |

### Frontend

| Technology      | Purpose                           |
| --------------- | --------------------------------- |
| React 18        | User interface development        |
| Vite            | Development server and build tool |
| Tailwind CSS    | Responsive styling                |
| Redux Toolkit   | Global state management           |
| React Router    | Client-side routing               |
| Axios           | API communication                 |
| React Hook Form | Form state management             |
| Zod             | Schema-based validation           |
| Framer Motion   | UI animations                     |
| Recharts        | Dashboard visualizations          |

### DevOps

| Technology     | Purpose                       |
| -------------- | ----------------------------- |
| Docker         | Application containerization  |
| Docker Compose | Multi-container orchestration |
| PostgreSQL     | Database service              |

---

## 👥 User Roles

| Role          | Main Capabilities                                                                       |
| ------------- | --------------------------------------------------------------------------------------- |
| **Candidate** | Manage profile and resume, search jobs, apply, take mock interviews, track applications |
| **Recruiter** | Create jobs, review applicants, compare candidates, manage application status           |
| **Admin**     | Manage users, approve recruiters, monitor activity, view platform analytics             |

---

## 📂 Project Structure

```text
HireIQ/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/hireiq/
│   │   │   │       ├── config/
│   │   │   │       ├── controller/
│   │   │   │       ├── dto/
│   │   │   │       ├── entity/
│   │   │   │       ├── exception/
│   │   │   │       ├── repository/
│   │   │   │       ├── security/
│   │   │   │       ├── service/
│   │   │   │       └── util/
│   │   │   └── resources/
│   │   │       ├── application.yml
│   │   │       └── application-dev.yml
│   │   └── test/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── features/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── store/
│   │   └── utils/
│   ├── package.json
│   └── Dockerfile
│
├── docker-compose.yml
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

> The exact folder structure may differ depending on the implementation. Update this section if the repository uses a different layout.

---

## 🚀 Getting Started

### Prerequisites

Choose one of the following setup methods.

#### Option 1: Docker — Recommended

Install:

* Docker
* Docker Compose

#### Option 2: Local Development

Install:

* Java 21
* Maven 3.9+
* Node.js 20+
* PostgreSQL 16+

---

## ⚙️ Environment Configuration

Create a `.env` file in the project root.

```env
# ==================================
# Backend
# ==================================

# Application
APP_BASE_URL=http://localhost:8080

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hireiq
DB_USERNAME=postgres
DB_PASSWORD=your_database_password

# JWT
JWT_SECRET=replace_with_a_secure_secret_of_at_least_32_characters
JWT_ACCESS_TOKEN_EXPIRATION=900000
JWT_REFRESH_TOKEN_EXPIRATION=604800000

# Google Gemini
GEMINI_API_KEY=your_google_gemini_api_key

# Email
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_google_app_password

# ==================================
# Frontend
# ==================================

VITE_API_BASE_URL=http://localhost:8080/api
```

### Important Security Notes

* Never commit `.env` files to GitHub.
* Do not use real passwords or API keys in source code.
* Use a long, randomly generated JWT secret.
* Use a Google App Password instead of your normal Gmail password.
* Add `.env` to `.gitignore`.
* Commit an `.env.example` file containing placeholder values only.

Example `.gitignore` entries:

```gitignore
# Environment files
.env
.env.*
!.env.example

# Backend
target/

# Frontend
node_modules/
dist/

# IDE
.idea/
.vscode/

# OS
.DS_Store
```

---

## 🐳 Run with Docker

From the project root:

```bash
docker compose up --build
```

Run in detached mode:

```bash
docker compose up --build -d
```

View running containers:

```bash
docker compose ps
```

View application logs:

```bash
docker compose logs -f
```

Stop all containers:

```bash
docker compose down
```

Stop containers and remove database volumes:

```bash
docker compose down -v
```

After startup:

| Service         | URL                                           |
| --------------- | --------------------------------------------- |
| Frontend        | `http://localhost:5173`                       |
| Backend API     | `http://localhost:8080/api`                   |
| Swagger UI      | `http://localhost:8080/swagger-ui/index.html` |
| Actuator Health | `http://localhost:8080/actuator/health`       |

> Update the URLs if your Docker configuration uses different ports.

---

## 💻 Run Locally

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/HireIQ.git
cd HireIQ
```

Replace `your-username` with the GitHub username that owns the repository.

---

### 2. Configure PostgreSQL

Create the database:

```sql
CREATE DATABASE hireiq;
```

Update your backend configuration with the correct database credentials.

Example:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/hireiq
    username: postgres
    password: your_database_password
```

---

### 3. Start the Backend

Open a terminal:

```bash
cd backend
```

Build the application:

```bash
mvn clean package -DskipTests
```

Run the generated JAR:

```bash
java -jar target/*.jar
```

Alternatively, run through Maven:

```bash
mvn spring-boot:run
```

The backend should start at:

```text
http://localhost:8080
```

---

### 4. Start the Frontend

Open a second terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Open:

```text
http://localhost:5173
```

---

## 🔌 API Overview

### Authentication

| Method | Endpoint                    | Description                              |
| ------ | --------------------------- | ---------------------------------------- |
| `POST` | `/api/auth/register`        | Register a new user                      |
| `POST` | `/api/auth/login`           | Authenticate a user                      |
| `POST` | `/api/auth/refresh`         | Refresh an access token                  |
| `POST` | `/api/auth/logout`          | Log out and invalidate the refresh token |
| `GET`  | `/api/auth/verify-email`    | Verify email address                     |
| `POST` | `/api/auth/forgot-password` | Request a password-reset email           |
| `POST` | `/api/auth/reset-password`  | Reset the user password                  |

### Candidate

| Method | Endpoint                       | Description                       |
| ------ | ------------------------------ | --------------------------------- |
| `GET`  | `/api/candidates/profile`      | Get candidate profile             |
| `PUT`  | `/api/candidates/profile`      | Update candidate profile          |
| `POST` | `/api/resumes`                 | Upload a resume                   |
| `GET`  | `/api/resumes`                 | Get uploaded resumes              |
| `POST` | `/api/resumes/{id}/analyze`    | Analyze a resume using AI         |
| `GET`  | `/api/jobs`                    | Search available jobs             |
| `POST` | `/api/jobs/{id}/apply`         | Apply for a job                   |
| `GET`  | `/api/applications/me`         | Get candidate applications        |
| `POST` | `/api/interviews/generate`     | Generate mock interview questions |
| `POST` | `/api/interviews/{id}/answers` | Submit interview answers          |
| `GET`  | `/api/interviews/history`      | Get interview history             |

### Recruiter

| Method  | Endpoint                                  | Description               |
| ------- | ----------------------------------------- | ------------------------- |
| `POST`  | `/api/recruiter/jobs`                     | Create a job              |
| `GET`   | `/api/recruiter/jobs`                     | Get recruiter jobs        |
| `PUT`   | `/api/recruiter/jobs/{id}`                | Update a job              |
| `PATCH` | `/api/recruiter/jobs/{id}/status`         | Open or close a job       |
| `GET`   | `/api/recruiter/jobs/{id}/applicants`     | View job applicants       |
| `PATCH` | `/api/recruiter/applications/{id}/status` | Update application status |
| `GET`   | `/api/recruiter/dashboard`                | Get recruiter analytics   |

### Admin

| Method   | Endpoint                              | Description                   |
| -------- | ------------------------------------- | ----------------------------- |
| `GET`    | `/api/admin/users`                    | Get platform users            |
| `PATCH`  | `/api/admin/users/{id}/status`        | Suspend or reactivate a user  |
| `DELETE` | `/api/admin/users/{id}`               | Delete a user                 |
| `PATCH`  | `/api/admin/recruiters/{id}/approval` | Approve or reject a recruiter |
| `GET`    | `/api/admin/analytics`                | Get platform analytics        |
| `GET`    | `/api/admin/activity-logs`            | Get audit activity            |

> These endpoints are a documentation template. Keep only endpoints that exist in the actual backend.

---

## 🔒 Security

HireIQ is designed with the following security practices:

* Password hashing using a strong password encoder
* JWT-based authentication
* Short-lived access tokens
* Refresh token support
* Role-based authorization
* Protected frontend routes
* Request validation
* Centralized exception handling
* Sensitive configuration stored in environment variables
* Secure email verification and password-reset workflows
* Restricted access to candidate and recruiter resources

For a production deployment, consider adding:

* HTTPS enforcement
* Rate limiting
* Account lockout after repeated failed logins
* Security headers
* CSRF strategy where applicable
* File upload size and type restrictions
* Malware scanning for uploaded files
* Centralized logging
* Database backups
* Secret management
* Dependency vulnerability scanning

---

## 🧪 Testing

Run backend tests:

```bash
cd backend
mvn test
```

Generate a test report:

```bash
mvn verify
```

Recommended test coverage:

* Service-layer unit tests
* Controller/API tests
* Authentication and authorization tests
* Repository integration tests
* Resume parsing tests
* AI service tests using mocked API responses
* Application workflow tests

---

## 📊 Screenshots

Add screenshots after the UI is complete.

```md
![Landing Page](docs/screenshots/landing-page.png)

![Candidate Dashboard](docs/screenshots/candidate-dashboard.png)

![Recruiter Dashboard](docs/screenshots/recruiter-dashboard.png)

![Admin Dashboard](docs/screenshots/admin-dashboard.png)
```

Recommended screenshots:

* Landing page
* Login and registration
* Candidate dashboard
* Resume analysis
* Job search
* Mock interview
* Recruiter dashboard
* Applicant ranking
* Admin analytics
* Dark mode interface

---

## 🗺️ Development Roadmap

* [x] Project architecture
* [x] Role-based authentication
* [x] Candidate, recruiter, and admin modules
* [x] Job management
* [x] Application tracking
* [x] Resume upload and PDF parsing
* [x] AI resume analysis
* [x] AI mock interviews
* [x] Responsive user interface
* [x] Automated email notifications
* [ ] Advanced job filtering
* [ ] Interview scheduling
* [ ] Real-time notifications
* [ ] Candidate recommendation engine
* [ ] Resume version comparison
* [ ] Advanced analytics
* [ ] CI/CD pipeline
* [ ] Cloud deployment

> Change the checklist to match the actual implementation. Do not mark features as complete if they are only planned.

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch:

```bash
git checkout -b feature/your-feature-name
```

3. Make your changes.
4. Run tests.
5. Commit your changes:

```bash
git commit -m "feat: add your feature"
```

6. Push the branch:

```bash
git push origin feature/your-feature-name
```

7. Open a Pull Request.

Please keep changes focused, document important behavior, and add tests where practical.

---

## 📄 License

This project is licensed under the MIT License.

See the LICENSE file for details.

---

## 👨‍💻 Author

**Yash Deth**

* GitHub: `https://github.com/yashdeth`
* LinkedIn: Add your LinkedIn profile here
* Email: Add your professional email here

---

## 🙏 Acknowledgements

* Spring Boot
* React
* PostgreSQL
* Google Gemini
* Apache PDFBox
* Tailwind CSS
* Vite
* Docker

---

<p align="center">
  Built with Java, Spring Boot, React, PostgreSQL, and AI.
</p>

<p align="center">
  <strong>HireIQ — Hire Smarter. Interview Better. Powered by AI.</strong>
</p>
