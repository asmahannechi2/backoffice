import { Routes } from '@angular/router';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Placeholder } from './pages/placeholder/placeholder';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', component: Dashboard },
      // User Management
      { path: 'users', component: Placeholder, data: { title: 'All Users' } },
      { path: 'users/roles', component: Placeholder, data: { title: 'Role Management' } },
      { path: 'users/profiles', component: Placeholder, data: { title: 'Profile Management' } },
      { path: 'users/password-recovery', component: Placeholder, data: { title: 'Password Recovery' } },
      // Pre-Evaluation
      { path: 'pre-evaluation/assessments', component: Placeholder, data: { title: 'Proficiency Assessments' } },
      { path: 'pre-evaluation/mcq', component: Placeholder, data: { title: 'MCQ Tests' } },
      { path: 'pre-evaluation/levels', component: Placeholder, data: { title: 'Level Assignment' } },
      { path: 'pre-evaluation/recommendations', component: Placeholder, data: { title: 'Course Recommendations' } },
      // Course Management
      { path: 'courses', component: Placeholder, data: { title: 'All Courses' } },
      { path: 'courses/create', component: Placeholder, data: { title: 'Create Course' } },
      { path: 'courses/lessons', component: Placeholder, data: { title: 'Lessons & Curriculum' } },
      { path: 'courses/enrollment', component: Placeholder, data: { title: 'Enrollment' } },
      { path: 'courses/progress', component: Placeholder, data: { title: 'Progress Tracking' } },
      { path: 'courses/ratings', component: Placeholder, data: { title: 'Ratings & Feedback' } },
      // Evaluation Management
      { path: 'evaluation/quizzes', component: Placeholder, data: { title: 'Quizzes' } },
      { path: 'evaluation/exams', component: Placeholder, data: { title: 'Exams' } },
      { path: 'evaluation/grading', component: Placeholder, data: { title: 'Grading & Results' } },
      { path: 'evaluation/analytics', component: Placeholder, data: { title: 'Performance Analytics' } },
      { path: 'evaluation/grades', component: Placeholder, data: { title: 'Grade Dashboard' } },
      // Club Management
      { path: 'clubs', component: Placeholder, data: { title: 'Learning Clubs' } },
      { path: 'clubs/create', component: Placeholder, data: { title: 'Create Club' } },
      { path: 'clubs/membership', component: Placeholder, data: { title: 'Membership Management' } },
      { path: 'clubs/activities', component: Placeholder, data: { title: 'Club Activities' } },
      // Event Management
      { path: 'events', component: Placeholder, data: { title: 'All Events' } },
      { path: 'events/create', component: Placeholder, data: { title: 'Create Event' } },
      { path: 'events/registration', component: Placeholder, data: { title: 'Event Registrations' } },
      { path: 'events/calendar', component: Placeholder, data: { title: 'Calendar' } },
      // Job Candidature
      { path: 'jobs/postings', component: Placeholder, data: { title: 'Job Postings' } },
      { path: 'jobs/applications', component: Placeholder, data: { title: 'Applications' } },
      { path: 'jobs/candidates', component: Placeholder, data: { title: 'Candidate Profiles' } },
      // Messenger
      { path: 'messenger', component: Placeholder, data: { title: 'Messages' } },
      { path: 'messenger/student-tutor', component: Placeholder, data: { title: 'Student-Tutor Chat' } },
      { path: 'messenger/groups', component: Placeholder, data: { title: 'Group Chats' } },
      // Payments
      { path: 'payments', component: Placeholder, data: { title: 'Payment History' } },
      { path: 'payments/subscriptions', component: Placeholder, data: { title: 'Subscriptions' } },
      { path: 'payments/receipts', component: Placeholder, data: { title: 'Receipts' } },
      // Certificates
      { path: 'certificates', component: Placeholder, data: { title: 'Certificates' } },
      { path: 'certificates/verification', component: Placeholder, data: { title: 'Certificate Verification' } },
      // Administration
      { path: 'admin/dashboard', component: Placeholder, data: { title: 'Admin Dashboard' } },
      { path: 'admin/moderation', component: Placeholder, data: { title: 'Content Moderation' } },
      { path: 'admin/timetable', component: Placeholder, data: { title: 'Timetable' } },
      { path: 'admin/tutor-payments', component: Placeholder, data: { title: 'Tutor Payments' } },
      { path: 'admin/attendance', component: Placeholder, data: { title: 'Attendance' } },
      { path: 'admin/analytics', component: Placeholder, data: { title: 'System Analytics' } },
    ],
  },
  {
    path: 'auth',
    component: AuthLayout,
    children: [
      { path: 'login', component: Login },
      { path: 'register', component: Placeholder, data: { title: 'Register' } },
      { path: 'forgot-password', component: Placeholder, data: { title: 'Forgot Password' } },
    ],
  },
  { path: '**', redirectTo: '' },
];
