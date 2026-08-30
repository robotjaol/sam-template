# Student Absence Management System

A full-stack Next.js 14 and Supabase template for student attendance, absence workflows, course administration, alerts, analytics, and role-aware dashboards.

> **Project status:** application template; database policies, identity flows, and institutional requirements must be validated before production use.

## What this repository contains

- Administrator and student dashboard routes.
- Attendance and absence records with reporting views.
- Course, student, schedule, and alert interfaces.
- Supabase/PostgreSQL schema with row-level-security foundations.
- Responsive Tailwind UI, charts, motion, and reusable components.

## Quick start


~~~bash
npm ci
copy .env.example .env.local  # if an example file is present
npm run dev
npm run build
~~~

## Engineering notes

- Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY through the deployment environment.
- Run supabase-schema.sql in a dedicated project, then inspect every row-level-security policy.
- Authentication in the UI is not sufficient without server-side and database enforcement.
- Educational records require retention, correction, export, and access-review processes.

## Repository map

| Path | Purpose |
| --- | --- |
| app/ | Next.js routes for administrators and students. |
| components/ | Shared dashboard and navigation UI. |
| contexts/AuthContext.tsx | Client authentication state. |
| lib/ | API, authentication, configuration, and Supabase clients. |
| supabase-schema.sql | Database schema and security policy foundation. |

## Safety and limitations

Use synthetic data until privacy, safeguarding, and institutional security reviews are complete. Never place service-role keys in client code, and do not rely on hidden UI elements as authorisation.

## Contributing

Open an issue before a large change. Keep changes focused, document assumptions, and include a reproducible verification step.

## License

A repository-wide open-source license has not been declared. Obtain permission before redistributing material.
