import { Routes } from '@angular/router';
import { Login } from './features/auth/pages/login/login';
import { Signup } from './features/auth/pages/signup/signup';
import { MainLayout } from './layouts/main-layout/main-layout';
import { Overview } from './features/tabs/overview/overview';
import { Task } from './features/tabs/task/task';
import { Yourteams } from './features/tabs/yourteams/yourteams';
import { Message } from './features/tabs/message/message';
import { Settings } from './features/tabs/settings/settings';

export const routes: Routes = [
  { path: 'login', component: Login, title: 'Login' },
  { path: 'signup', component: Signup, title: 'Signup' },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', pathMatch: 'full', component: Overview },
      { path: 'task', pathMatch: 'full', component: Task },
      {
        path: 'your-team',
        pathMatch: 'full',
        component: Yourteams,
      },
      {
        path: 'message',
        pathMatch: 'full',
        component: Message,
      },
      {
        path: 'settings',
        pathMatch: 'full',
        component: Settings,
      },
    ],
  },
];
