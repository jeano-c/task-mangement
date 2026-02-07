import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  ClipboardCheck,
  LayoutPanelLeft,
  LucideAngularModule,
  Settings,
  UserRound,
  MessageCircleMore,
  Users,
} from 'lucide-angular';

@Component({
  selector: 'app-nav-bar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar {
  readonly Overview = LayoutPanelLeft;
  readonly Task = ClipboardCheck;
  readonly Settings = Settings;
  readonly Team = Users;
  readonly Message = MessageCircleMore;
}
