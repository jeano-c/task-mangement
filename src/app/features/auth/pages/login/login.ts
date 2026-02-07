import { Component } from '@angular/core';
import { LucideAngularModule, Eye, EyeOff, EyeClosed } from 'lucide-angular';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './login.html',
})
export class Login {
  showPassword = false;

  readonly EyeIcon = Eye;
  readonly EyeClose = EyeClosed;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
}
