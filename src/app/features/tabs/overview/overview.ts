import { Component } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { CalendarWidget } from '../../../shared/components/calendar-widget/calendar-widget';

@Component({
  selector: 'app-overview',
  imports: [PageHeader, CalendarWidget],
  templateUrl: './overview.html',
  styleUrl: './overview.css',
})
export class Overview {}
