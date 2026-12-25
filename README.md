# EduSphere – Student Management System

A full-stack Student Management System designed to simplify student administration, academic record management and course organization.

# Project Overview

EduSphere is being developed in four stages using Angular, Core Spring, Spring Boot and PostgreSQL.

The current implementation provides a standalone Angular frontend with in-memory student management functionality.

## Day 0 – Environment Setup and Configuration

**Date:** 24 December 2026

### Objective

To prepare and configure the development environment required for building the Student Management System.

### Software and Tools

|     Technology     |       Version / Status     |
|--------------------|----------------------------|
| Visual Studio Code | Configured                 |
| Eclipse IDE        | Configured                 |
| Node.js            | v22.19.0                   |
| npm                | v11.7.0                    |
| Angular CLI        | v20.3.43                   |
| Java JDK           | v25.0.5.1                  |
| Maven              | v3.9.16 (Eclipse embedded) |
| Git                | v2.52.0                    |
| PostgreSQL         | v17.12                     |
| pgAdmin 4          | Configured                 |
| Postman            | Configured                 |
| GitHub             | Configured                 |

### Tasks Completed

- Installed and configured the required development tools.
- Configured Java environment variables and verified Java and javac versions.
- Configured Angular CLI.
- Verified PostgreSQL connectivity.
- Created a dedicated project database.
- Tested a sample HTTP request using Postman.
- Created the project workspace.
- Generated and configured SSH keys for secure GitHub authentication.
- Successfully verified GitHub SSH authentication.
- Initialized the local Git repository.
- Configured Git user identity.
- Created and linked the remote GitHub repository.

### Technical Challenges and Resolutions

| Challenge                          | Resolution                           |
|------------------------------------|--------------------------------------|
| Java unavailable in terminal       | Configured JAVA_HOME and PATH        |
| Maven unavailable through terminal | Selected Eclipse embedded Maven      |
| SSH hostname resolution failure    | Corrected SSH configuration filename |


### Concepts Learned

- Development environment configuration
- Environment variables and system PATH
- Package and dependency management
- Database connectivity
- REST API testing
- Git version control
- SSH authentication
- Local and remote repositories

### Pending Verification

- Angular application execution
- Maven build and Spring compatibility


### Upcoming Development Plan

| Day   | Task                                   |
|-------|----------------------------------------|
| Day 0 | Environment setup                      |
| Day 1 | Angular frontend development           |
| Day 2 | Core Spring development                |
| Day 3 | Spring Boot and PostgreSQL integration |
| Day 4 | Full-stack integration and testing     |

### Day 0 Status

Environment setup completed successfully. Ready to begin application development on Day 1.

## Day 1 – Angular Frontend Development

**Date:** 25 December 2026  
**Application Name:** EduSphere – Student Management System

### Objective

Develop a standalone Angular application for managing student records using components, services, forms, routing and in-memory storage.

### Tasks Completed

- Created and configured the Angular application.
- Implemented the Student model using a TypeScript interface.
- Developed Student Service for CRUD operations.
- Created Dashboard, Student List and Student Form components.
- Implemented Add, View, Edit and Delete functionality.
- Implemented automatic student ID generation.
- Developed case-insensitive search by name, email and course.
- Implemented course selection using a dropdown.
- Added form validation for student registration and editing.
- Configured Angular routing and navigation.
- Designed a responsive premium university portal.
- Implemented SVG action icons, tooltips and success messages.
- Completed manual testing, automated testing and production build.

### Dashboard Features

- Total number of registered students.
- Total number of active courses.
- Average student age.
- Quick navigation to student registration and management.

### Form Validation

|   Field   |         Validation Rule         |
|-----------|---------------------------------|
| Full Name | Required, minimum 3 characters  |
| Email     | Required, valid email format    |
| Course    | Mandatory dropdown selection    |
| Age       | Whole number between 16 and 100 |

### Application Routes

|      Route     |                Purpose               |
|----------------|--------------------------------------|
| `/dashboard`   | Student statistics and quick actions |
| `/students`    | View and manage student records      |
| `/add-student` | Register new students                |

### UI Design

- Premium purple university theme.
- Sidebar navigation.
- Gradient welcome banner.
- Modern dashboard cards.
- Responsive forms and student table.
- SVG icons for View, Edit and Delete operations.
- Consistent styling using CSS variables.

### Concepts Learned

- Angular standalone components.
- TypeScript interfaces.
- Services and dependency injection.
- Interpolation.
- Property binding.
- Event binding.
- Two-way data binding.
- Template-driven forms.
- Angular control flow (`@if`, `@for`).
- Form validation.
- Angular routing.
- CRUD operations.
- CSS Flexbox and Grid.
- Responsive design.
- Unit testing using Jasmine and Karma.

### Testing Results

|       Testing Type     |    Result    |
|------------------------|--------------|
| Manual testing         | 32/32 Passed |
| CRUD testing           | Passed       |
| Search testing         | Passed       |
| Form validation        | Passed       |
| Routing and navigation | Passed       |
| Automated unit testing | Passed       |
| Production build       | Successful   |

### Commands Used

    ng serve --port 4200

    ng test --watch=false --browsers=ChromeHeadless

    ng build

### Current Limitations

- Student records are stored in memory.
- Data resets after a full browser refresh.
- Backend API integration is pending.
- PostgreSQL persistence is pending.
- Authentication is not yet implemented.

### Day 1 Outcome

Successfully developed and tested a functional, responsive Angular frontend for the Student Management System.

**Status:** Frontend development and testing completed.

### Next Steps – Day 2

- Create a Core Spring project.
- Implement Student POJO.
- Develop Repository and Service layers.
- Understand Inversion of Control and Dependency Injection.
- Configure Spring Beans.
- Implement and test backend CRUD operations.