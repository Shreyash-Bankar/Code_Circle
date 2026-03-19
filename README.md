# Code Circle

Code Circle is a collaborative web-based platform designed to help developers, students, and programmers connect with each other for project development and team formation. The platform provides an environment where users can post project requirements, browse available opportunities, and apply to join technical teams.

## 🚀 Features

- **User Authentication:** Secure signup, login, and session persistence using JWT and Bcrypt.
- **Profile Management:** Create and update profiles, define technical skill sets, write bios, and upload PDF resumes.
- **Project Discovery & Search:** Browse an active marketplace of open projects. Search by keyword, title, or required skills.
- **Creator Dashboard:** Unified dashboard to effortlessly track your **Created Projects** side-by-side with your **Applied Projects**.
- **Project Postings:** Create listings specifying required skills, attach blueprint documents, and upload custom thumbnails.
- **Application System:** Candidates can apply to projects instantly with customizable cover letters/comments and unique resumes.
- **Application Review Module:** Project creators can review applications, download candidate resumes, and securely accept/reject applications.
- **Email Notifications:** Triggers backend email sequences via Nodemailer whenever an application's status is decided.
- **Theme Customization:** Includes a native Light / Dark Mode toggle securely built with pure CSS Variables and Context APIs.
- **Modern UI/UX:** Responsive interface built completely entirely with Vanilla CSS featuring smooth page transitions and glassmorphism elements.

## 🛠️ Technology Stack

- **Frontend:** React.js (Vite), React Router DOM, React Icons, Axios, Vanilla CSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose ORM)
- **File Uploads:** Multer (Local Storage System)
- **Notifications:** Nodemailer (Ethereal Email for testing)

## 💻 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- A MongoDB Atlas Cluster URI or Local MongoDB setup

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   # Rename directory to whatever you prefer, e.g., code-circle
   cd code-circle
   ```

2. **Backend Setup:**
   ```bash
   cd server
   npm install
   ```
   Create a `.env` file in the `server` directory and add your environment variables:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_cluster_connection_uri
   JWT_SECRET=your_super_secret_jwt_key
   ```
   Start the backend server:
   ```bash
   npx nodemon server.js
   ```

3. **Frontend Setup:**
   Open a new terminal window:
   ```bash
   cd client
   npm install
   ```
   Start the React Vite development server:
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:5173`. 
   The backend API will run concurrently on `http://localhost:5000`.

## 📂 Architecture overview

- `client/src/` - Holds all the React components, Routing logic, Global Settings, Context States, styling parameters, and UI pages.
- `server/` - Express server handling API routing, database schema interactions, file uploading endpoints, and user authentication constraints.
- `server/public/uploads` - Targeted save directory built by Multer meant specifically to host uploaded resumes and project thumbnails.

## 🤝 Contributing
Contributions, issues, and feature requests are actively welcome! Feel free to check the issues page.
