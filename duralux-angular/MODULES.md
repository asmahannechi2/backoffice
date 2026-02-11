# Learning Platform - Module Structure

This document maps each route to the intended functionality for your learning platform.

## User Management Module
| Route | Description |
|-------|-------------|
| `/users` | All users list, secure registration with JWT |
| `/users/roles` | Role-based access control (Student, Tutor, Admin) |
| `/users/profiles` | Profile management with customizable settings |
| `/users/password-recovery` | Password recovery and account security features |

## Pre-Evaluation Management
| Route | Description |
|-------|-------------|
| `/pre-evaluation/assessments` | Automated proficiency assessment upon registration |
| `/pre-evaluation/mcq` | Multiple-choice question (MCQ) tests with time limits |
| `/pre-evaluation/levels` | Automatic level assignment (Beginner, Intermediate, Advanced) |
| `/pre-evaluation/recommendations` | Personalized course recommendations based on assessment |

## Course Management Module
| Route | Description |
|-------|-------------|
| `/courses` | Course listing |
| `/courses/create` | Course creation with rich multimedia (videos, PDFs, documents) |
| `/courses/lessons` | Structured lesson organization and curriculum design |
| `/courses/enrollment` | Student enrollment based on proficiency levels |
| `/courses/progress` | Progress tracking and completion status |
| `/courses/ratings` | Course ratings and feedback system |

## Evaluation Management
| Route | Description |
|-------|-------------|
| `/evaluation/quizzes` | Quiz creation by tutors |
| `/evaluation/exams` | Exam creation and management |
| `/evaluation/grading` | Automatic grading and result calculation |
| `/evaluation/analytics` | Detailed performance analytics |
| `/evaluation/grades` | Student grade dashboard with historical records |

## Club Management
| Route | Description |
|-------|-------------|
| `/clubs` | Learning clubs (Conversation Club, Business English, etc.) |
| `/clubs/create` | Club creation |
| `/clubs/membership` | Membership management and approval workflows |
| `/clubs/activities` | Club-specific activities and discussions, social learning |

## Event Management
| Route | Description |
|-------|-------------|
| `/events` | Academic and social events |
| `/events/create` | Event creation |
| `/events/registration` | Student registration with capacity limits |
| `/events/calendar` | Calendar integration and reminders |

## Job Candidature System
| Route | Description |
|-------|-------------|
| `/jobs/postings` | Job posting and management by employers/admin |
| `/jobs/applications` | Application tracking and status updates |
| `/jobs/candidates` | CV upload, profile creation, integration with achievements |

## Messenger Management
| Route | Description |
|-------|-------------|
| `/messenger` | Real-time internal messaging system |
| `/messenger/student-tutor` | Student-tutor communication channels |
| `/messenger/groups` | Group messaging for clubs and courses, notifications |

## Payment Management
| Route | Description |
|-------|-------------|
| `/payments` | Secure online payment processing, payment history |
| `/payments/subscriptions` | Subscription and enrollment fee management |
| `/payments/receipts` | Receipt generation, multiple payment methods |

## Certificate Management
| Route | Description |
|-------|-------------|
| `/certificates` | Certificate generation, download and sharing |
| `/certificates/verification` | Digital verification system, PDF certificates |

## Administration Module
| Route | Description |
|-------|-------------|
| `/admin/dashboard` | Comprehensive user management dashboard |
| `/admin/moderation` | Course and content moderation |
| `/admin/timetable` | Timetable and schedule management |
| `/admin/tutor-payments` | Tutor payment tracking |
| `/admin/attendance` | Absence and attendance monitoring |
| `/admin/analytics` | System-wide analytics and reporting |
