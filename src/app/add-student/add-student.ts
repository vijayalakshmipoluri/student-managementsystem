import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { StudentService, Student } from '../student';

@Component({
  selector: 'app-add-student',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './add-student.html',
})
export class AddStudent {
  student: Student = { id: '', name: '', email: '', course: '', gpa: 0 };
  submitted = false;
  error = '';

  constructor(private studentService: StudentService, private router: Router) {}

  save() {
    if (!this.student.name || !this.student.email || !this.student.course || !this.student.gpa) {
      this.error = 'Please fill in all fields.';
      return;
    }
    this.student.id = 'S' + Date.now();
    this.studentService.add({ ...this.student });
    this.submitted = true;
    setTimeout(() => this.router.navigate(['/students']), 1500);
  }

  reset() {
    this.student = { id: '', name: '', email: '', course: '', gpa: 0 };
    this.error = '';
    this.submitted = false;
  }
}
