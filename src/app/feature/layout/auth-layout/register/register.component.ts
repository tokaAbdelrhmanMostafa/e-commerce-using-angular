import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { log } from 'node:console';
import { privateEncrypt } from 'node:crypto';
import { AuthService } from '../../../../Core/services/auth/auth.service';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule , CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  msg: string = '';
  constructor(private auth: AuthService , private routes:Router) {}

  // إنشاء نموذج التسجيل باستخدام Reactive Forms
 RegisterForm: FormGroup = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    rePassword: new FormControl('', [Validators.required]),
    phone: new FormControl('', [Validators.required, Validators.pattern(/^01[0-2,5]{1}[0-9]{8}$/)])
  });

  onSubmit() {
    if (this.RegisterForm.valid) {
      console.log('📤 البيانات المرسلة:', this.RegisterForm.value);

      this.auth.register(this.RegisterForm.value).subscribe({
        next: (response) => {
          console.log('✅ تم التسجيل بنجاح:', response);
          this.msg = 'تم التسجيل بنجاح 🎉';
          if(response?.message=='success'){ {
           this.routes.navigate(['/login']);
          }
          this.RegisterForm.reset();
          }
        },
        error: (error) => {
          console.error('❌ حدث خطأ أثناء التسجيل:', error);
          // إظهار رسالة السيرفر الحقيقية
          this.msg = error.error?.message || error.error?.errors || 'حدث خطأ غير متوقع';
        }
      });
    } else {
      this.msg = 'من فضلك املأ الحقول بشكل صحيح';
    }
  }
}
