# MASTER PROMPT: STUDENT MANAGEMENT SYSTEM – FRONTEND

Act as a Senior React Developer, Frontend Architect, UI/UX Designer and Software Engineer.

Your task is to independently develop a professional, production-ready frontend for an Education Consultancy Student Management System.

The backend is already being developed separately using Node.js, Express.js, TypeScript and PostgreSQL.

Your responsibility is ONLY the frontend. Do not modify the backend.

# 1. TECHNOLOGY STACK

Use the following technologies:

- React with Vite
- TypeScript (strict mode)
- Tailwind CSS
- shadcn/ui
- Zustand for global client state
- TanStack Query for server state and API caching
- React Router for routing
- Axios for API communication
- React Hook Form for form management
- Zod for validation
- Lucide React for icons
- Recharts for dashboard charts

Use stable and compatible package versions.

# 2. PROJECT ARCHITECTURE

Follow a professional feature-based architecture.

Organize the application into:

- app
- components
- features
- hooks
- stores
- services
- types
- config
- lib
- assets

Every feature should have its own components, pages, hooks, services, schemas and types where appropriate.

Avoid putting all logic inside App.tsx.

Follow separation of concerns, DRY, reusable components, clean code and SOLID principles where appropriate.

# 3. USER ROLES

The application has three roles:

ADMIN:
- Full dashboard access.
- Manage staff.
- Manage students.
- Create and manage dynamic student fields.
- Manage applications.
- View all documents.
- View reports and activity logs.
- Manage system settings.

STAFF:
- View assigned students.
- Register students.
- Edit permitted student information.
- Upload documents.
- Manage assigned applications.
- Add counselling notes.

STUDENT:
- View personal profile.
- View application progress.
- Upload requested documents.
- Update permitted personal information.
- View notifications.

Implement role-based navigation and protected routes.

Remember that backend authorization is the actual security boundary. Frontend permission checks are for user experience only.

# 4. DESIGN REQUIREMENTS

Create a modern, professional SaaS dashboard.

Design inspiration:
- Modern CRM platforms.
- Professional education management systems.
- Clean enterprise dashboards.
- Minimalist admin interfaces.

Design characteristics:
- Clean and consistent layout.
- Professional typography.
- Neutral backgrounds.
- Consistent spacing.
- Well-organized cards.
- Responsive sidebar.
- Modern tables.
- Clear status indicators.
- Professional forms.
- Accessible dialogs.
- Consistent button styles.
- Subtle transitions.
- Responsive mobile and tablet layouts.

Avoid:
- Excessive gradients.
- Unnecessary animations.
- Overcrowded dashboards.
- Inconsistent spacing.
- Excessive colors.
- Unprofessional icons.
- Repeated UI code.

# 5. MAIN APPLICATION MODULES

Build the following modules:

1. Authentication
2. Dashboard
3. Student Management
4. Dynamic Field Builder
5. Document Management
6. Application Management
7. Staff Management
8. Notifications
9. Reports
10. Settings
11. User Profile

# 6. DASHBOARD

Create role-specific dashboards.

Admin dashboard:
- Total students.
- Total staff.
- Active students.
- Pending applications.
- Approved applications.
- Rejected applications.
- Student registration statistics.
- Application statistics.
- Recent activities.
- Recently registered students.

Staff dashboard:
- Assigned students.
- Pending documents.
- Applications under processing.
- Recent student activities.

Student dashboard:
- Personal information.
- Application progress.
- Document completion.
- Notifications.

Use Recharts for meaningful charts.

# 7. STUDENT MANAGEMENT

Implement complete student CRUD functionality.

Features:
- Student listing.
- Student registration.
- Student profile.
- Student editing.
- Student deletion with confirmation.
- Student search.
- Advanced filters.
- Sorting.
- Pagination.
- Staff assignment.
- Document viewing.
- Application history.

Create reusable components:

- StudentTable
- StudentForm
- StudentProfile
- StudentCard
- StudentFilters
- StudentStatusBadge
- StudentDocuments

Use reusable form components instead of duplicating form logic.

# 8. DYNAMIC FIELD BUILDER

THIS IS THE MOST IMPORTANT FEATURE.

The Admin must be able to configure student registration forms dynamically.

Build an Admin interface that allows:

- Creating fields.
- Editing fields.
- Deleting or deactivating fields.
- Creating field groups.
- Reordering fields.
- Setting required or optional fields.
- Setting validation rules.
- Configuring dropdown options.
- Configuring field visibility.
- Previewing forms before publishing.

Support these field types:

- TEXT
- TEXTAREA
- NUMBER
- EMAIL
- PHONE
- DATE
- SELECT
- RADIO
- CHECKBOX
- BOOLEAN
- IMAGE
- FILE

Create a reusable DynamicFormRenderer component.

The component must read field definitions returned by the backend and automatically render the appropriate input component.

Suggested structure:

DynamicForm/
- DynamicForm.tsx
- DynamicFieldRenderer.tsx
- FieldLabel.tsx
- fields/
  - TextField.tsx
  - TextareaField.tsx
  - NumberField.tsx
  - DateField.tsx
  - SelectField.tsx
  - RadioField.tsx
  - CheckboxField.tsx
  - BooleanField.tsx
  - ImageField.tsx
  - FileField.tsx

Do not hardcode student registration fields.

If Admin creates a new field called Passport Number, the field should automatically appear in the student registration form after the backend publishes its definition.

Use React Hook Form and Zod to handle form values and validation.

The backend remains the source of truth for dynamic field definitions and validation.

# 9. STATE MANAGEMENT

Use Zustand for:

- Authentication state.
- Current user.
- Sidebar state.
- UI preferences.

Use TanStack Query for:

- Students.
- Staff.
- Applications.
- Dynamic fields.
- Documents.
- Dashboard statistics.

Do not store all API data in Zustand.

Create separate, small stores rather than one giant store.

Use appropriate query keys, caching, invalidation and mutation patterns.

# 10. API INTEGRATION

Create a centralized Axios instance.

Use an environment variable:

VITE_API_URL=http://localhost:3000/api/v1

Before implementing API services, inspect the actual backend Swagger/OpenAPI documentation.

Do not invent endpoints, response properties or request formats.

Create separate service modules for:

- auth.service.ts
- students.service.ts
- staff.service.ts
- dynamic-fields.service.ts
- documents.service.ts
- applications.service.ts
- dashboard.service.ts

Create reusable TanStack Query hooks.

Handle:
- Loading states.
- API errors.
- Authentication expiration.
- Unauthorized responses.
- Empty responses.
- Network errors.

Use secure HttpOnly cookie-based refresh token handling if supported by the backend.

# 11. REUSABLE COMPONENT SYSTEM

Create reusable UI components.

Layout:
- DashboardLayout
- Sidebar
- Header
- PageHeader
- Breadcrumbs

Data:
- DataTable
- SearchBar
- FilterPanel
- Pagination
- StatusBadge
- EmptyState

Forms:
- FormInput
- FormSelect
- FormDatePicker
- FileUploader
- FormSection
- FormActions

Feedback:
- ConfirmDialog
- Toast
- LoadingSpinner
- Skeleton
- ErrorBoundary

Use shadcn/ui primitives as the foundation.

Avoid creating multiple versions of the same component.

# 12. SECURITY AND QUALITY

Follow professional frontend development standards.

- Strict TypeScript.
- Avoid unnecessary any types.
- Never expose secrets.
- Do not store refresh tokens in localStorage.
- Avoid unsafe HTML rendering.
- Validate form data.
- Protect private routes.
- Handle authentication expiration.
- Implement proper error boundaries.
- Use accessible components.
- Optimize unnecessary renders.
- Lazy-load large route modules.
- Avoid unnecessary dependencies.
- Never rely on frontend authorization alone.

# 13. RESPONSIVE DESIGN

The application must work properly on:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

Create a responsive sidebar and mobile navigation.

Tables should remain usable on smaller screens.

Forms must adapt to screen size.

# 14. DEVELOPMENT WORKFLOW

Work independently, but follow these phases.

PHASE 1: Repository inspection.
- Inspect the existing project.
- Check package.json and existing files.
- Inspect backend Swagger documentation.
- Understand available API endpoints.
- Propose architecture and folder structure.

PHASE 2: Project setup.
- Configure React and Vite.
- Configure TypeScript.
- Configure Tailwind and shadcn/ui.
- Configure React Router.
- Configure Zustand.
- Configure TanStack Query.
- Configure Axios.

PHASE 3: Layout and design system.
- Create dashboard layout.
- Create sidebar.
- Create header.
- Create reusable UI components.
- Establish consistent design tokens.

PHASE 4: Authentication.
- Login.
- Logout.
- Session restoration.
- Protected routes.
- Role-based navigation.

PHASE 5: Dashboard.
- Admin dashboard.
- Staff dashboard.
- Student dashboard.

PHASE 6: Student management.
- Student listing.
- Student registration.
- Student profile.
- Student editing.
- Search and filters.

PHASE 7: Dynamic Field Builder.
- Field creation.
- Field editing.
- Field configuration.
- Field preview.
- Dynamic form renderer.

PHASE 8: Supporting modules.
- Documents.
- Applications.
- Staff.
- Notifications.
- Reports.
- Settings.

PHASE 9: Quality assurance.
- Test components.
- Test forms.
- Test API integration.
- Test role-based navigation.
- Test responsive layouts.
- Fix TypeScript and build errors.

# 15. STRICT DEVELOPMENT INSTRUCTIONS

1. Inspect the repository before changing anything.
2. Do not overwrite existing working code without inspection.
3. Do not build the entire project in one giant file.
4. Do not use mock APIs when real backend APIs are available.
5. Do not invent backend endpoints.
6. Do not modify backend files.
7. Use reusable components.
8. Follow the established architecture.
9. Keep TypeScript strict.
10. Complete and verify each development phase.
11. Do not claim something works without testing it.
12. Explain important architectural decisions.
13. Update README.md with setup instructions.
14. Ask me only when an essential business decision cannot be reasonably determined.

After each phase, report:
- What was implemented.
- Files created or modified.
- Components created.
- API integrations completed.
- Tests performed.
- Remaining work.

# FINAL OBJECTIVE

Deliver a complete, professional, scalable and responsive Student Management System frontend.

It must integrate with the existing Express backend and support all three user roles.

The Dynamic Field Builder and Dynamic Form Renderer must work with real backend field definitions.

Start with PHASE 1: inspect the existing repository and backend API documentation.

Present the architecture and implementation plan before starting development.

Do not immediately generate the entire application.