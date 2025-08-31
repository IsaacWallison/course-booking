import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CourseService } from '../../../services/course.service';
import { Course } from '../../../models/course.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-new-course-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new-course-form.component.html',
  styleUrl: './new-course-form.component.css',
})
export class NewCourseFormComponent implements OnInit {
  addCourseForm!: FormGroup;
  success: boolean = false;
  error: string = '';

  constructor(private fb: FormBuilder, private courseService: CourseService) {}

  ngOnInit(): void {
    this.addCourseForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      price: [
        10,
        [Validators.required, Validators.min(10), Validators.max(90)],
      ],
      date: [''],
      image: ['angular-logo.png'],
      onSale: [false],
    });
  }

  get title() {
    return this.addCourseForm.get('title');
  }

  get description() {
    return this.addCourseForm.get('description');
  }

  get price() {
    return this.addCourseForm.get('price');
  }

  get date() {
    return this.addCourseForm.get('date');
  }

  get image() {
    return this.addCourseForm.get('image');
  }

  get onSale() {
    return this.addCourseForm.get('onSale');
  }

  onSubmit(): void {
    if (this.addCourseForm.invalid) return;

    const newCourse: Omit<Course, 'id'> = {
      title: this.addCourseForm.value.title,
      description: this.addCourseForm.value.description,
      price: this.addCourseForm.value.price,
      date: this.addCourseForm.value.date,
      image: this.addCourseForm.value.image,
      onSale: this.addCourseForm.value.onSale,
    };

    this.courseService.addCourse(newCourse).subscribe({
      next: (course) => {
        console.log('Course successfuly added', course);
        this.success = true;
        this.addCourseForm.reset();
      },
      error: (error) => {
        console.error(error);
        this.error = `An error ocurred while adding new course`;
      },
    });
  }
}
