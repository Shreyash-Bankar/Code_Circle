# Code Circle Platform Implementation Plan

This document outlines the architecture and implementation details for the Code Circle web-based collaboration platform using the MERN stack.

## Goal Description
Build a collaborative web platform facilitating developer team formation. Key capabilities include user registration/profiles, creating projects with specific skill requirements, discovering and applying to projects, and allowing project creators to review applications and select candidates. 

## User Review Required
> [!IMPORTANT]
> - Since plain CSS is specified, we will construct a custom UI component system prioritizing a modern, dynamic, responsive aesthetic without relying on Tailwind or CSS frameworks.
> - We will use `Multer` to handle file uploads locally (saving PDFs and Images to the server disk) unless you'd prefer uploading to an external cloud bucket like AWS S3 or Cloudinary. We will assume local uploads (stored in a `public/uploads` directory on the backend) for this MVP.
> - We will use `nodemailer` for email sending. We will use a mockup or Ethereal email account for testing unless you provide an SMTP server configuration.
> Please review these architectural decisions before proceeding.

## Proposed Architecture

The application will be split into two main directories under `c:\Users\SHREYAS\Desktop\Codng Circle Project`:
1. `server/` (Node.js/Express backend)
2. `client/` (React Vite frontend)

### Backend (`/server`)

**Dependencies:** express, mongoose, cors, dotenv, bcrypt, jsonwebtoken, multer, nodemailer.

**Database Models:**
1. **User:** Name, Email, PasswordHash, Skills (Array), Bio, Resume URL, CreatedAt.
2. **Project:** Title, Description, RequiredSkills (Array), Status (Open/Closed), Thumbnail URL, BlueprintDoc URL, Creator (Ref to User), CreatedAt.
3. **Application:** Project (Ref to Project), Applicant (Ref to User), Resume/Doc URL, Comment, Status (Pending, Accepted, Rejected), CreatedAt.

**API Modules:**
- `authRoutes`: Registration, Login, Profile generation/updates.
- `projectRoutes`: Create, Edit, Delete, Read all projects, Read project by ID, Read user's created projects.
- `applicationRoutes`: Submit application, Get applications for a project, Update status (triggers email notification), Get user's applied applications.

### Frontend (`/client`)

**Dependencies:** react, react-dom, react-router-dom, axios.

**Global State:**
We will use React Context API (`AuthContext`) to manage user session and authentication tokens universally.

**Pages & Modules:**
- **Navigation Navbar:** Dynamic based on Auth state. Links to Home, Dashboard, Profile.
- **Home/Discovery:** Grid of project cards, Search bar (by title/skills).
- **Project Details:** Detailed view. If not creator, shows "Apply" button triggering a modal form.
- **Dashboard:** Tabbed or Split layout showing "Created Projects" directly vs "Projects Applied To". Buttons on "Created Projects" to open Applicant Review modal.
- **Applicant Review:** Detailed list/table of applicants for a specific project. Approval/Rejection buttons.
- **Profile Setup:** Form to update bio, skills, and resume.

## Aesthetics & Design
We will build a clean, dark-mode native or modern sleek UI using vanilla CSS. Emphasis will be placed on grid layouts, subtle shadow/glassmorphism effects, flexbox alignment, and responsive scaling. Emphasized primary colors (likely a vibrant blue or purple alongside deep dark grays) to make it look professional and tech-oriented.

## Verification Plan

### Automated Tests
- Test API endpoints locally using `curl` or Postman configurations, verifying JSON responses, JWT validations, and correct MongoDB insertions.
- Run frontend build checks.

### Manual Verification
- Register a user account, upload a dummy resume.
- Create a project with attached documents and thumbnails.
- Log out, register a second user account.
- Discover the created project, view it, and apply to it.
- Log back into the first creator account, review the application, accept the candidate, and verify status updates visually and theoretically verify the email function ran.
