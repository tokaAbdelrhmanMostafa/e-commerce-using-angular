import { Component } from '@angular/core';
import { AuthService } from '../../../../Core/services/auth/auth.service';
import { Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  islogin: boolean = false;
  msg: string = '';

  constructor(private auth: AuthService, private routes: Router) {}

  // نموذج تسجيل الدخول
  LoginForm: FormGroup = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });

  onSubmit() {
    if (this.LoginForm.valid) {
      console.log('📤 البيانات المرسلة:', this.LoginForm.value);

      this.auth.login(this.LoginForm.value).subscribe({
        next: (res) => {
          console.log('🔑 Login response:', res);
          console.log('Saved token in localStorage:', localStorage.getItem('token'));


          // 👀 تأكد هنا من اسم حقل التوكن اللي راجع من الـ API
          const token = res.token || res.data?.token;
          if (token) {
            localStorage.setItem('token', token);
            console.log('✅ Saved token:', token);
            this.routes.navigate(['/']);
          } else {
            console.error('❌ Token not found in response!');
          }
        },
        error: (err) => {
          console.error('❌ Login error:', err);
        }
      });
    } else {
      this.msg = 'من فضلك املأ الحقول بشكل صحيح';
    }
  }
}
