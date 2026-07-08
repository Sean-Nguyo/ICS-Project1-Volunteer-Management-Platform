# VolunteerLink EA System Documentation (Presentation Notes)

## 1) Feasibility and Scope

Yes, this is feasible. This document maps how database migrations, routes, middleware, controllers, services, models, and React/Inertia pages work together to deliver end-to-end functionality for:

- Landing page
- Authentication (register, login, email verification)
- Role-based dashboards (Volunteer, NGO, Admin)
- Engagement lifecycle (apply -> brief -> active -> complete)
- Impact analytics and reporting
- User/account governance and logout

---

## 2) Architecture at a Glance

### Frontend (Inertia + React)

- Inertia bootstraps React page components from route responses.
- Main pages:
  - Welcome
  - Auth/Login
  - Auth/Register
  - Dashboard (single role-adaptive shell with sub-pages)

### Backend (Laravel)

- Web routes define all HTTP endpoints for UI rendering and AJAX JSON calls.
- Middleware enforces session, auth, and suspension policy.
- Controllers orchestrate business operations.
- Services compute matching and analytics.
- Eloquent models implement relationships and persistence logic.

### Data Layer

- Relational schema supports users, profiles, opportunities, engagements, skills, briefings, and audit logs.
- Migration history shows the platform feature evolution over time.

---

## 3) End-to-End User Journey

### A. Landing to Authentication

1. GET / renders Welcome via Inertia.
2. User selects Sign In or Register.
3. Register flow creates User plus role-specific profile:
   - Volunteer -> volunteer_profiles row
   - NGO -> ngo_profiles row
4. Login validates credentials (with rate-limiting and suspended-user checks).
5. Authenticated user is redirected to /dashboard.

### B. Dashboard Shell and Role Routing

- /dashboard always renders Dashboard page component.
- Dashboard component reads auth.user.role and activates role-specific nav/page set:
  - Volunteer: Dashboard, Opportunities, Engagements, Profile, Passport
  - NGO: Dashboard, My Opportunities, Applications, Impact, Profile
  - Admin: Overview, User Management, NGO Verification, Audit, Platform Analytics

### C. Logout

- Sidebar logout button posts to /logout.
- Session is invalidated and CSRF token is regenerated.
- User is redirected to landing page (/).

---

## 4) Route -> Controller -> Model/Service -> UI Mapping

## Public and Auth Entrypoints

- GET / -> Inertia Welcome page.
- GET /dashboard -> Inertia Dashboard page, guarded by auth+verified middleware.
- Auth routes in routes/auth.php:
  - POST /register -> RegisteredUserController@store
  - POST /login -> AuthenticatedSessionController@store
  - POST /logout -> AuthenticatedSessionController@destroy

## Volunteer Functional Routes

- GET /opportunities -> OpportunityController@index
  - loads published opportunities
  - computes per-opportunity reviews, capacity/fullness, and match score
- POST /engagements -> EngagementController@store
  - checks volunteer profile and capacity via Opportunity::isFull()
- GET /engagements/my -> EngagementController@myEngagements
- POST /engagements/{id}/log-hours -> EngagementController@logHours
- POST /engagements/{id}/feedback -> EngagementController@submitFeedback (type=volunteer)
- PATCH /engagements/{id}/withdraw -> EngagementController@withdraw
- PATCH /engagements/{id}/confirm-start -> EngagementController@confirmStart
- GET /volunteer/dashboard-stats -> VolunteerProfileController@dashboardStats
- GET/PUT /volunteer/profile -> VolunteerProfileController@show/update
- GET /volunteer/passport/{userId} -> VolunteerProfileController@passport
- GET /engagements/{engagement}/briefing/{doc} -> EngagementController@downloadBriefing

## NGO Functional Routes

- GET/POST/PUT/DELETE /opportunities... -> OpportunityController CRUD/status
- GET /ngo/dashboard-stats -> NgoProfileController@dashboardStats
- GET /engagements/ngo -> EngagementController@ngoApplications
- PATCH /engagements/{id}/status -> EngagementController@updateStatus
- POST /engagements/{id}/briefing -> EngagementController@uploadBriefing
- PATCH /engagements/{id}/approve-hours -> EngagementController@approveHours
- PATCH /engagements/{id}/reject-hours -> EngagementController@rejectHours
- POST /engagements/{id}/feedback -> EngagementController@submitFeedback (type=ngo)
- GET/PUT /ngo/profile -> NgoProfileController@show/update
- GET /ngo/impact -> NgoImpactController@index -> ImpactService@ngoSummary

## Admin Functional Routes

- GET /admin/dashboard-stats -> DashboardController@stats
- GET /admin/analytics -> DashboardController@analytics -> ImpactService@platformSummary
- GET/POST/PATCH/DELETE /admin/users... -> UserController
- GET /ngo-verification + PATCH verify/reject/revoke -> NgoVerificationController
- GET /audit -> AuditController@index

---

## 5) Major Class Responsibilities and Interactions

## Controllers

- AuthenticatedSessionController:
  - login/logout lifecycle, session regeneration and invalidation.
- RegisteredUserController:
  - registration with role assignment and profile auto-provisioning.
- OpportunityController:
  - volunteer opportunity feed enrichment (capacity, rating, matching)
  - NGO opportunity CRUD and status updates.
- EngagementController:
  - application, lifecycle status transitions, hours approvals, feedback, briefing upload/download.
- VolunteerProfileController:
  - volunteer stats, profile editing, and passport projection.
- NgoProfileController:
  - NGO profile and dashboard counters.
- NgoImpactController:
  - resilient impact endpoint wrapping ImpactService.
- DashboardController:
  - admin summary + analytics.
- UserController:
  - admin user provisioning and suspension actions with audit logging.
- NgoVerificationController:
  - verification state transitions plus audit entries.
- AuditController:
  - audit trail read model.

## Models

- User:
  - role and suspension state, profile relationships, audit relationships.
- VolunteerProfile and NgoProfile:
  - role-specific extension entities for user accounts.
- Opportunity:
  - NGO-owned opportunities, skill relationships, capacity gate via isFull().
- Engagement:
  - volunteer-opportunity transactional record with lifecycle, hours, ratings, and briefing relations.
- Skill:
  - taxonomy entity shared by volunteer and opportunity many-to-many pivots.
- BriefingDoc:
  - uploaded briefing metadata linked to engagement.
- AuditLog:
  - immutable governance trail for admin actions.

## Services

- MatchingEngine:
  - computes match_score using skill, availability, and location weights.
- ImpactService:
  - computes NGO impact summary and platform analytics, including time-series data.
- UserService:
  - placeholder class (currently not feature-driving).

## Middleware

- HandleInertiaRequests:
  - shares auth user in common Inertia props.
- EnsureUserIsNotSuspended:
  - hard-stops suspended accounts (logout + redirect/423 JSON).

## Requests

- LoginRequest:
  - login validation, throttling, and suspension-aware auth checks.
- ProfileUpdateRequest:
  - profile validation for user account edits.

---

## 6) Migration Story (How Schema Enables Features)

## Foundation

- create_users_table: user accounts, sessions, password reset tokens.
- add_role_to_users_table: enables volunteer/ngo/admin branching.

## Profiles and Skills

- create_volunteer_profiles_table: volunteer domain attributes.
- create_ngo_profiles_table: NGO domain attributes and verification timestamp.
- create_skills_table + pivots:
  - skill_volunteer_profile
  - opportunity_skill

## Opportunity and Delivery Lifecycle

- create_opportunities_table: posting metadata, schedule, capacity, publication status.
- create_engagements_table: application and participation lifecycle with rating fields.
- add_rejected_to_engagement_status_enum: explicit rejection state.

## Briefing and Hours Governance

- create_briefing_docs_table: attachment storage metadata for briefing docs.
- add_pending_hours_to_engagements_table:
  - hours_pending
  - hours_note
  - hours_status workflow (none/pending/approved/rejected)

## Compliance and Governance

- add_suspended_at_to_users_table: account enforcement support.
- create_audit_logs_table: persistent admin action trail.
- expand_audit_log_action_enum: adds NGO verification lifecycle actions.

---

## 7) Core Runtime Interaction Diagrams

## A. Volunteer Applies to Opportunity

```mermaid
sequenceDiagram
  participant V as Volunteer UI (Dashboard.jsx)
  participant R as Route /engagements
  participant EC as EngagementController@store
  participant O as Opportunity Model
  participant E as Engagement Model

  V->>R: POST /engagements {opportunity_id}
  R->>EC: dispatch
  EC->>O: find opportunity + isFull()
  O-->>EC: capacity check (accepted lifecycle states)
  EC->>E: create(status=applied)
  E-->>EC: engagement created
  EC-->>V: 201 JSON
```

## B. NGO Briefing Upload and Volunteer Download

```mermaid
sequenceDiagram
  participant N as NGO UI
  participant EC as EngagementController
  participant B as BriefingDoc Model
  participant S as Storage(public)
  participant V as Volunteer UI

  N->>EC: POST /engagements/{id}/briefing (file)
  EC->>S: store file
  EC->>B: create briefing_docs row
  EC-->>N: 201 JSON

  V->>EC: GET /engagements/{id}/briefing/{doc}
  EC->>S: authorize + stream download
  EC-->>V: file response
```

## C. Admin Suspension Enforcement

```mermaid
sequenceDiagram
  participant A as Admin UI
  participant UC as UserController@suspend
  participant DB as users/audit_logs
  participant M as EnsureUserIsNotSuspended
  participant U as Suspended User Session

  A->>UC: PATCH /admin/users/{user}/suspend
  UC->>DB: users.suspended_at = now
  UC->>DB: insert audit_logs(action=suspend)
  UC-->>A: success JSON

  U->>M: next authenticated request
  M-->>U: force logout + redirect (or 423 JSON)
```

---

## 8) Dashboard Component Composition (Single Shell Pattern)

- Dashboard.jsx is a consolidated UI shell that renders role-specific pages.
- Every role page fetches JSON from Laravel endpoints and updates local state.
- CSRF helper flow is standardized for mutations:
  - read current token
  - retry once via /csrf-token refresh on 419
  - preserve same-origin credentials

This creates a clear split:

- Inertia for page shell/routing
- fetch(JSON) for data operations
- Laravel controllers for business and persistence logic

---

## 9) Key End-User Value Delivered by This Interaction Model

- Volunteers receive ranked opportunities, clear capacity/fullness, application tracking, briefing downloads, service-hour tracking, and passport export.
- NGOs can publish/manage opportunities, process applications, brief volunteers, approve/reject hour logs, rate volunteers, and view impact analytics.
- Admins can monitor platform health, manage user accounts, verify NGOs, and maintain an auditable governance trail.

---

## 10) Suggested Slide Deck Structure

1. Platform Objective and Personas
2. Architecture Overview (Frontend/Backend/Data)
3. Schema Evolution Timeline (Migrations)
4. Route and Controller Interaction Map
5. Volunteer Journey (Landing -> Apply -> Passport)
6. NGO Journey (Post -> Brief -> Impact)
7. Admin Journey (Governance and Analytics)
8. Security and Policy Enforcement (Auth, CSRF, Suspension)
9. Reliability Features (Error handling and safe JSON responses)
10. Future Enhancements and Technical Debt Priorities

---

## 11) Notable Technical Observations (for stakeholder Q&A)

- Capacity enforcement is server-side via Opportunity::isFull(), preventing overbooking via direct API calls.
- Opportunity card ratings are now per-opportunity (not NGO-wide aggregation).
- Audit logs support both user moderation actions and NGO verification lifecycle actions.
- Dashboard.jsx centralizes many concerns in one file; functionally complete but a candidate for modularization in future refactors.
