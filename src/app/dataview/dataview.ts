import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../data';  // adjust path
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dataview',
  standalone: true,
  imports: [CommonModule],   
  templateUrl: './dataview.html',
  styleUrl: './dataview.css',
})
export class Dataview implements OnInit {

  records: any[] = [];
  page = 1;
  loading = false;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.loading = true;

    this.dataService.getData(this.page, 100).subscribe((response) => {
      this.records = response.data;
      this.loading = false;
    });
  }

  nextPage() {
    this.page++;
    this.loadData();
  }

  prevPage() {
    if (this.page > 1) {
      this.page--;
      this.loadData();
    }
  }
}
