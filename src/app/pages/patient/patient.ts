import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './patient.html',
  styleUrl:'./patient.css'
})
export class Patient implements OnInit {

  patientForm!: FormGroup;
  submitted = false;
patients: any[] = [];

  constructor(private fb: FormBuilder) {}

ngOnInit() {
  this.patientForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    contact: ['', [
      Validators.required,
      Validators.pattern(/^[0-9]{10}$/)
    ]],
    problem: ['', [Validators.required, Validators.minLength(5)]]
  });

  // Load existing records
  const data = localStorage.getItem('patients');
  this.patients = data ? JSON.parse(data) : [];
}
  get f() {
  return this.patientForm.controls;
}

  //  Error messages map
errorMessages: any = {
  name: {
    required: 'Name is required',
    minlength: 'Minimum 3 characters required'
  },
  contact: {
    required: 'Mobile number is required',
    pattern: 'Enter valid 10-digit number'
  },
  problem: {
    required: 'Problem description is required',
    minlength: 'Minimum 5 characters required'
  }
};
getError(controlName: string): string {
  const control = this.patientForm.get(controlName);

  if (!control || !control.errors) {
    return '';
  }

  //  KEY FIX HERE
  if (!(control.touched || this.submitted)) {
    return '';
  }

  const errors = control.errors;

  for (let errorKey in errors) {
    if (this.errorMessages[controlName][errorKey]) {
      return this.errorMessages[controlName][errorKey];
    }
  }

  return '';
}

submitForm() {
  this.submitted = true;
  this.patientForm.markAllAsTouched();

  if (this.patientForm.invalid) {
    return;
  }

  const formData = this.patientForm.value;
const assignedVolunteer = this.assignVolunteer(formData.problem);

const newPatient = {
  ...formData,
  priority: this.getPriority(formData.problem),
  status: 'Pending',
  assigned: assignedVolunteer,   //  added
  time: new Date().toLocaleString()
};

  //  Push to array
  this.patients.push(newPatient);

  //  Save in localStorage
  localStorage.setItem('patients', JSON.stringify(this.patients));

  alert("Saved successfully ✅");

  this.patientForm.reset();
  this.submitted = false;
}
clearData() {
  localStorage.removeItem('patients');
  this.patients = [];
}

getPriority(text: string) {
  text = text.toLowerCase();

  if (text.includes('emergency') || text.includes('urgent')) return 'High';
  if (text.includes('help') || text.includes('medicine')) return 'Medium';
  return 'Low';
}

assignVolunteer(problem: string): string {

  let volunteers = JSON.parse(localStorage.getItem('volunteers') || '[]');

  if (volunteers.length === 0) return "No Volunteer Available";

  problem = problem.toLowerCase();

  let index = volunteers.findIndex((v: any) =>
    (problem.includes('emergency') && v.skills.toLowerCase().includes('doctor')) ||
    (problem.includes('transport') && v.skills.toLowerCase().includes('driver')) ||
    (problem.includes('help'))
  );

  if (index === -1) index = 0;

  //  Mark assigned
  volunteers[index].assigned = "Assigned";

  localStorage.setItem('volunteers', JSON.stringify(volunteers));

  return volunteers[index].name;
}
}