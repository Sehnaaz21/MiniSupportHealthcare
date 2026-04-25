import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard  implements OnInit {

  total = 0;
  high = 0;
  volunteers = 0;
  recent: any[] = [];

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const patients = JSON.parse(localStorage.getItem('patients') || '[]');
    const volunteers = JSON.parse(localStorage.getItem('volunteers') || '[]');

    this.total = patients.length;
    this.high = patients.filter((p:any) => p.priority === 'High').length;
    this.volunteers = volunteers.length;

    this.recent = patients.slice(-5).reverse();
  }
}
