import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CourseService } from '../services/course.service';
import { Course } from '../models/course.model';
import { Student } from '../models/student.model';

@Component({
  selector: 'app-sign-up-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './sign-up-form.component.html',
  styleUrl: './sign-up-form.component.css',
})
export class SignUpFormComponent implements OnInit {
  signUpForm!: FormGroup;
  success: boolean = false;
  error: string = '';
  courses: Course[] = [];

  constructor(private fb: FormBuilder, private courseService: CourseService) {}

  ngOnInit(): void {
    this.signUpForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      enrolledCourseId: [null, Validators.required],
    });

    this.courseService.getCourses().subscribe({
      next: (data) => (this.courses = data),
      error: (error) => console.error(error),
    });
  }

  get name() {
    return this.signUpForm.get('name');
  }

  get email() {
    return this.signUpForm.get('email');
  }

  get enrolledCourseId() {
    return this.signUpForm.get('enrolledCourseId');
  }

  onSubmit(): void {
    if (this.signUpForm.invalid) return;

    const newStudent: Student = {
      id: 0,
      name: this.signUpForm.value.name,
      email: this.signUpForm.value.email,
      enrolledCourseIds: [this.signUpForm.value.enrolledCourseId],
    };

    this.courseService.addStudent(newStudent).subscribe({
      next: (student) => {
        console.log('student successfully signed up: ', student);
        this.success = true;
        this.signUpForm.reset();
      },
      error: (error) => {
        console.error('Error signing up student: ', error);
        this.error =
          'There was an error submitting your sign-up. Please try again.';
      },
    });
  }
}
