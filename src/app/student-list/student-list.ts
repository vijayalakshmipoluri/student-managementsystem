import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { StudentService, Student } from '../student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './student-list.html',
})
export class StudentList {
  students: Student[] = [];

  constructor(private studentService: StudentService) {
    this.students = this.studentService.getAll();
  }

  delete(id: string) {
    this.studentService.delete(id);
    this.students = this.studentService.getAll();
  }
}