import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../student';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.html',
})
export class Home {
  totalStudents = 0;

  constructor(private studentService: StudentService) {
    this.totalStudents = this.studentService.getAll().length;
  }
}
