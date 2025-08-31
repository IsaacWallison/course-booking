import { Component, OnInit } from '@angular/core';
import { Student } from '../../../models/student.model';
import { Course } from '../../../models/course.model';
import { CourseService } from '../../../services/course.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css',
})
export class StudentListComponent implements OnInit {
  students: Student[] = [];
  courses: Course[] = [];
  errorMessage: string = '';
  loading: boolean = false;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.fetchStudents();
    this.fetchCourses();
  }

  fetchStudents(): void {
    this.loading = true;
    this.courseService.getStudents().subscribe({
      next: (students) => {
        this.students = students;
        this.loading = false;
      },
      error: (error) => {
        console.error(`Error fetching students: `, error);
        this.errorMessage = 'Failed to load students. Please try again later.';
        this.loading = false;
      },
    });
  }

  fetchCourses(): void {
    this.loading = true;
    this.courseService.getCourses().subscribe({
      next: (courses) => {
        this.courses = courses;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error fetching courses: ', error);
        this.loading = false;
      },
    });
  }

  getCourseTitle(courseId: number) {
    if (!this.courses.length) return;
    return this.courses.find((c) => c.id === courseId)?.title || '';
  }
}
