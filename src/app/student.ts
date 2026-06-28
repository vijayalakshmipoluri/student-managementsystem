import { Injectable } from '@angular/core';

export interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  gpa: number;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private students: Student[] = [
    { id: 'S001', name: 'Arjun Mehta',  email: 'arjun@uni.edu',  course: 'Computer Science',    gpa: 9.1 },
    { id: 'S002', name: 'Priya Sharma', email: 'priya@uni.edu',  course: 'Data Science',         gpa: 8.6 },
    { id: 'S003', name: 'Rahul Verma',  email: 'rahul@uni.edu',  course: 'Software Engineering', gpa: 7.8 },
  ];

  getAll(): Student[] { return this.students; }
  add(s: Student) { this.students.push(s); }
  delete(id: string) { this.students = this.students.filter(s => s.id !== id); }
}