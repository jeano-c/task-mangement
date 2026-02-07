import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common'; // Import CommonModule for *ngFor
import { LucideAngularModule, ChevronLeft, ChevronRight } from 'lucide-angular';

interface CalendarDay {
  date: Date;
  dayName: string; // 'S', 'M', 'T', etc.
  dayNumber: number; // 10, 11, 12...
  isToday: boolean;
}

@Component({
  selector: 'app-calendar-widget',
  standalone: true,
  imports: [CommonModule, LucideAngularModule], // Add CommonModule here
  providers: [DatePipe], // Add DatePipe for formatting
  templateUrl: './calendar-widget.html',
  styleUrl: './calendar-widget.css',
})
export class CalendarWidget implements OnInit {
  currentDate: Date = new Date(); // The reference date for the current view
  selectedDate: Date = new Date(); // The actual clicked date
  weekDays: CalendarDay[] = [];

  readonly ChevronLeft = ChevronLeft;
  readonly ChevronRight = ChevronRight;

  constructor(private datePipe: DatePipe) {}

  ngOnInit() {
    this.generateWeek();
  }

  // Generate the 7 days (Sun-Sat) for the current week view
  generateWeek() {
    this.weekDays = [];
    
    // 1. Find the Sunday of the current week
    const startOfWeek = new Date(this.currentDate);
    startOfWeek.setDate(this.currentDate.getDate() - this.currentDate.getDay());

    // 2. Loop to create 7 days
    for (let i = 0; i < 7; i++) {
      const date = new Date(startOfWeek);
      date.setDate(startOfWeek.getDate() + i);

      this.weekDays.push({
        date: date,
        dayName: this.datePipe.transform(date, 'EEEEE')!, // 'S', 'M', 'T'...
        dayNumber: date.getDate(),
        isToday: this.isSameDate(date, new Date())
      });
    }
  }



  previousWeek() {
    this.currentDate.setDate(this.currentDate.getDate() - 7);
    this.generateWeek();
  }

  nextWeek() {
    this.currentDate.setDate(this.currentDate.getDate() + 7);
    this.generateWeek();
  }

  selectDate(day: CalendarDay) {
    this.selectedDate = day.date;

  }

  isSameDate(date1: Date, date2: Date): boolean {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  }
}