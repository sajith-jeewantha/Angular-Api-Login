import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,JsonPipe],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginData: any = {
    email: 'test&1234@gmail.com',
    password: '1234'
  }

  loginFrorm: FormGroup = new FormGroup({
    EmailId: new FormControl('', [Validators.required, Validators.email, Validators.pattern('\\w+([\\.-]?\\w+)*@\\w+([\\.-]?\\w+)*(\\.\\w{2,3})+')]),
    Password: new FormControl('', [Validators.required, Validators.minLength(4)])
  });

  http = inject(HttpClient);
  router = inject(Router);

  onLogin() {
    this.http.post('https://freeapi.miniprojectideas.com/api/User/Login', this.loginFrorm.value)
      .subscribe({
        next: (response: any) => {
          debugger
          if (response.result) {
            // alert('Login Successful');

            localStorage.setItem('Token',response.data.token)

            this.router.navigateByUrl('/dashboard');
          } else {
            alert('Login Failed - ' + response.message);
          }
        },
        error: (error) => {
          debugger
          alert('error ' + error.error.message);
        }
      });
  }

}
