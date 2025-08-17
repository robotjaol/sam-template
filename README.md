# Student Absence Management System

A robust student absence management system for industrial colleges, built with a modern tech stack for efficient tracking, reporting, and administration of student attendance and absences.

## Features

-   **Real-time Dashboard**: Comprehensive overview of attendance and absence statistics.
-   **Student & Course Management**: Centralized system for managing student profiles, enrollment, and courses.
-   **Absence Tracking & Approval Workflow**: Detailed recording of absences with reasons, documentation, and streamlined approval.
-   **Advanced Analytics & Reporting**: Generate insightful reports on attendance trends and absence patterns.
-   **Automated Alert System**: Configurable notifications for high absence rates.
-   **Role-Based Access Control (RBAC)**: Secure access tailored for administrators and students.
-   **Responsive & Modern UI**: Industrial design, optimized for seamless experience across all devices.
-   **Scalable Database Schema**: PostgreSQL-based schema with Row Level Security (RLS).

## Tech Stack

![Next.js](https://img.shields.io/badge/Next.js-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Lucide React](https://img.shields.io/badge/Lucide_React-222222?style=for-the-badge&logoColor=white)
![Recharts](https://img.shields.io/badge/Recharts-8884d8?style=for-the-badge&logoColor=white)
![date-fns](https://img.shields.io/badge/date--fns-F0F0F0?style=for-the-badge&logoColor=black)
![Headless UI](https://img.shields.io/badge/Headless_UI-161616?style=for-the-badge&logoColor=white)

## Getting Started

### Prerequisites

-   Node.js (v18+)
-   npm or Yarn
-   Supabase account and project

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/student-absence-dashboard.git # Replace with actual repo URL
    cd student-absence-dashboard
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Supabase**:
    -   Create a new project on [Supabase](https://supabase.com).
    -   Execute `supabase-schema.sql` in your Supabase SQL Editor.
    -   Retrieve `Project URL` and `Anon Key` from `Settings > API`.

4.  **Configure environment variables**:
    Create `.env.local` from `.env.local.example` and add your Supabase credentials:
    ```
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
    ```

5.  **Run the development server**:
    ```bash
    npm run dev
    ```
    Access the application at `http://localhost:3000`.

### Testing Mode (Hardcoded Authentication)

For development, hardcoded accounts bypass Supabase:
-   **Admin**: `admin@test.com` / `admin123` (Full access)
-   **Student**: `student@test.com` / `student123` (Student portal)
Toggle `USE_HARDCODED_AUTH` in `lib/config.ts`.

### Initial User Setup (with Supabase Auth)

If `USE_HARDCODED_AUTH` is `false`:
1.  **Register Admin**: Navigate to `/register`, create an "Administrator" account.
2.  **Register Student**: Navigate to `/register`, create a "Student" account.
3.  **Link Student Account**: Manually link `user_profiles.student_id` to `students.id` in Supabase.

### Troubleshooting

-   **Dependency Issues**: `rm -rf node_modules package-lock.json && npm install`
-   **Node.js Version**: Ensure Node.js 18+ (`node --version`).
-   **Supabase Connection**: Verify `.env.local` credentials and Supabase project status.

## System Architecture

### User Roles & Access Control

-   **Administrator**: Full system access (management, analytics, settings).
-   **Student**: Personal dashboard, absence history, requests, course views, profile management.

### Security Measures

-   **Row Level Security (RLS)**: Database-level access control.
-   **Role-Based Routing**: Dynamic navigation based on user roles.
-   **Secure Authentication**: Supabase Auth for session management.
-   **Route Protection**: Middleware for authorized access.
-   **Data Isolation**: Students access only their own data.

### Database Schema Overview

The PostgreSQL schema (`supabase-schema.sql`) defines:
-   `students`: Student information.
-   `courses`: Course catalog.
-   `enrollments`: Student-course relationships.
-   `absence_types`: Absence categories.
-   `absences`: Student absence records.
-   `attendance_records`: Daily attendance.
-   `user_profiles`: Custom user profiles and roles.
-   `user_roles`: User role mapping.
-   **Views**: `student_absence_summary`, `department_absence_stats` for analytics.
-   **Functions**: Backend logic for user handling and dashboard data.

## Project Structure

```
├── app/                    # Next.js App Router pages and layouts
├── components/             # Reusable React components
├── contexts/               # React Context API for global state
├── lib/                    # Utilities, API, Supabase client, configurations
├── public/                 # Static assets
├── supabase-schema.sql     # PostgreSQL database schema
├── .env.local.example      # Environment variables example
├── next.config.js          # Next.js configuration
├── package.json            # Project dependencies and scripts
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.js      # Tailwind CSS configuration
└── tsconfig.json           # TypeScript configuration
```

## Customization

-   **Branding**: Modify `tailwind.config.js` for colors; update logos and names in components.
-   **Features**: Extend `absence_types`, customize attendance rules, add reports, or expand user roles.
-   **Styling**: Tailwind CSS for UI development and consistent design.
-   **Database**: Flexible schema allows custom fields or tables.

## Deployment

### Vercel (Recommended)

1.  Push code to GitHub.
2.  Connect repository to [Vercel](https://vercel.com).
3.  Add Supabase environment variables in Vercel dashboard.
4.  Deploy application.
5.  **Important**: Add Vercel domain to Supabase Auth redirect URLs.

### Other Platforms

Compatible with any platform supporting Next.js (e.g., Netlify, Railway, DigitalOcean App Platform, AWS Amplify).

## Contributing

1.  Fork the repository.
2.  Create a new feature branch (`git checkout -b feature/your-feature-name`).
3.  Implement changes and ensure tests pass.
4.  Commit changes (`git commit -m 'feat: Add new feature'`).
5.  Push to the branch (`git push origin feature/your-feature-name`).
6.  Open a Pull Request with a clear description.

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.

## Support

For questions, bug reports, or feature requests, open an issue on the GitHub repository.

## Acknowledgments

-   Built with Next.js and Supabase.
-   UI/UX inspired by modern industrial dashboard designs.
-   Icons by Lucide React.
-   Charting by Recharts.
