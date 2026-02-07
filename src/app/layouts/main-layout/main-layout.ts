import { Component } from '@angular/core';
import { NavBar } from '../../shared/components/nav-bar/nav-bar';
import { Router, RouterOutlet } from '@angular/router';
import { PageHeader } from '../../shared/components/page-header/page-header';

@Component({
  selector: 'app-main-layout',
  imports: [NavBar, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css',
})
export class MainLayout {}
