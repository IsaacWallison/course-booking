import { Component, OnInit } from '@angular/core';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course.model';
import { CourseCardComponent } from '../course-card/course-card.component';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, Router, Routes } from '@angular/router';

@Component({
  selector: 'app-course-detail',
  standalone: true,
  imports: [CurrencyPipe, DatePipe, CourseCardComponent],
  templateUrl: './course-detail.component.html',
  styleUrl: './course-detail.component.css',
})
export class CourseDetailComponent implements OnInit {
  course?: Course;

  constructor(
    private courseService: CourseService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.loadCourseById(+id);
      }
    });
  }

  loadCourseById(id: number) {
    this.courseService.getCourseById(id).subscribe({
      next: (data: Course) => (this.course = data),
      error: (error) => console.error(error),
    });
  }

  goToCourses() {
    this.router.navigate(['/courses']);
  }
}
