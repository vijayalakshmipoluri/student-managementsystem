import { Routes } from '@angular/router';
import { Home } from './home/home';
import { StudentList } from './student-list/student-list';
import { AddStudent } from './add-student/add-student';

export const routes: Routes = [
  { path: '',         component: Home },
  { path: 'students', component: StudentList },
  { path: 'add',      component: AddStudent },
];