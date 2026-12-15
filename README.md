# Job Application Tracker 💼

A modern, responsive job application management platform built with React.js to help job seekers organize applications, track recruitment progress, and manage their job search journey from a single dashboard.

## 📸 Screenshots

### Dashboard
Get an overview of job applications and application statistics.

![Dashboard](./screenshots/dashboard.png)

### Explore Jobs
Discover external job opportunities and explore available positions.

![Explore Jobs](./screenshots/explore-jobs.png)

### Profile
Manage personal information and user preferences.

![Profile](./screenshots/profile.png)

### Dark Mode
Switch between light and dark themes for a comfortable browsing experience.

![Dark Mode](./screenshots/dark-mode.png)

## 🌐 Pages

- **Dashboard** — View application statistics and get an overview of your job search activity.
- **Applications** — Manage job applications with options to add, edit, delete, search, and track application statuses.
- **Explore Jobs** — Browse external job opportunities and use job details to simplify application entry.
- **Profile** — Manage personal information and profile details.
- **Settings** — Customize preferences, language, notifications, and appearance.

## ✨ Features

- Complete CRUD operations for job application management.
- Track application statuses: Applied, Interview, Offer, Rejected, and Under Review.
- Search applications by company name and job role.
- Pagination for organized application management.
- Supabase integration for database operations and persistent storage.
- Context API for global state management.
- Dynamic notifications for application updates.
- Light and dark mode functionality.
- User profile and preference management.
- External job API integration for exploring job opportunities.
- Toast notifications for user feedback.
- Responsive design with mobile-friendly navigation.
- Reusable components and structured application architecture.

## 🛠️ Technologies Used

- **React.js** — Component-based UI development.
- **JavaScript (ES6+)** — Application logic and functionality.
- **React Router** — Client-side navigation and routing.
- **Tailwind CSS** — Responsive styling and UI design.
- **Supabase** — Database integration and data management.
- **Axios** — API requests and external data fetching.
- **Context API** — Global state management.
- **React Icons** — UI icons.
- **React Toastify** — User notifications.
- **Vercel** — Deployment and hosting.

## 📂 Project Structure

```text
job-application-tracker/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── common/
│   │   └── pages/
│   ├── Context/
│   ├── App.jsx
│   ├── main.jsx
│   └── supabaseClient.js
├── screenshots/
│   ├── dashboard.png
│   ├── explore-jobs.png
│   ├── profile.png
│   └── dark-mode.png
├── package.json
├── index.html
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

**1. Clone the repository**
https://github.com/Aayan391/job-application-tracker.git

**2. Navigate to the project directory**
cd job-application-tracker

**3. Install dependencies**
npm install


**4. Configure environment variables**
VITE_SUPABASE_ANON_KEY = sb_publishable_9YAiLNTj-FySAvQwryc_iQ_gMD8sCSl
VITE_SUPABASE_URL = https://yfmojugyynpsqcrisuto.supabase.co/rest/v1/


**5. Start the development server**
npm run dev


## 🔗 Live Demo

https://job-application-tracker-delta-three.vercel.app/

## 👨‍💻 Author

**Muhammad Aayan**

Developed as a hands-on Full Stack Development project, demonstrating practical experience in React.js, database integration, API handling, global state management, and responsive web application development.

⭐ If you like this project, consider giving the repository a star!
