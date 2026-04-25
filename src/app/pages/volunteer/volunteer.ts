import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-volunteer',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './volunteer.html'
})
export class Volunteer implements OnInit {

  volunteerForm!: FormGroup;
  volunteers: any[] = [];
  submitted = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.volunteerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      contact: ['', [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/)
      ]],
      skills: ['', [Validators.required, Validators.minLength(3)]]
    });

    // Load existing volunteers
    const data = localStorage.getItem('volunteers');
    this.volunteers = data ? JSON.parse(data) : [];
  }

  // Getter
  get f() {
    return this.volunteerForm.controls;
  }

  // Error messages
  errorMessages: any = {
    name: {
      required: 'Name is required',
      minlength: 'Minimum 3 characters required'
    },
    contact: {
      required: 'Mobile number is required',
      pattern: 'Enter valid 10-digit number'
    },
    skills: {
      required: 'Skills are required',
      minlength: 'Minimum 3 characters required'
    }
  };

  getError(controlName: string): string {
    const control = this.volunteerForm.get(controlName);

    if (!control || !control.errors) return '';

    const errors = control.errors;

    for (let key in errors) {
      if (this.errorMessages[controlName][key]) {
        return this.errorMessages[controlName][key];
      }
    }
    return '';
  }

  submitForm() {
    this.submitted = true;
    this.volunteerForm.markAllAsTouched();

    if (this.volunteerForm.invalid) return;

    const formData = this.volunteerForm.value;

    const newVolunteer = {
      ...formData,
      assigned: "Not Assigned",
      time: new Date().toLocaleString()
    };

    this.volunteers.push(newVolunteer);

    localStorage.setItem('volunteers', JSON.stringify(this.volunteers));

    alert("Volunteer Registered ✅");

    this.volunteerForm.reset();
    this.submitted = false;
  }

  clearData() {
    localStorage.removeItem('volunteers');
    this.volunteers = [];
  }
}