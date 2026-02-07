import { Component, Input } from '@angular/core';
import { LucideAngularModule, Bell } from 'lucide-angular';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './page-header.html',
  styleUrl: './page-header.css' 
})
export class PageHeader {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  
  // Icons
  readonly BellIcon = Bell;
}