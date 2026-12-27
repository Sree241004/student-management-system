import { Routes } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    component: Dashboard,
    title: 'Dashboard | EduSphere'
  },
  {
    path: 'students',
    component: StudentList,
    title: 'Students | EduSphere'
  },
  {
    path: 'add-student',
    component: StudentForm,
    title: 'Add Student | EduSphere'
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
