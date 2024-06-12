import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-password-reset',
  templateUrl: './password-reset.component.html',
  styleUrls: ['./password-reset.component.scss']
})
export class PasswordResetComponent implements OnInit {

  forgotPasswordForm!: FormGroup;

  constructor(private authService: AuthService,
              private fb: FormBuilder) { }

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(){
    this.authService.forgotPassword(this.forgotPasswordForm.get('email')?.value).subscribe(
      response => {
        console.log("Email bien envoyé")
      },
      error => {
        console.error("Email n'est pas envoyé!!!",error)
    }
    );
  }

}
