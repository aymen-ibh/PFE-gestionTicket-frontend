import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { MessageHandle } from 'src/app/errors/message-handle';
import { Router } from '@angular/router';

@Component({
  selector: 'app-password-reset',
  templateUrl: './password-reset.component.html',
  styleUrls: ['./password-reset.component.scss']
})
export class PasswordResetComponent implements OnInit {

  forgotPasswordForm!: FormGroup;

  constructor(private authService: AuthService,
              private fb: FormBuilder,
              private router: Router,
              private customToastService: CustomToastServiceService) { }

  ngOnInit(): void {
    this.forgotPasswordForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(){
    this.authService.forgotPassword(this.forgotPasswordForm.get('email')?.value).subscribe(
      response => {
        console.log("Email bien envoyé");
        MessageHandle.handleSuccSendResetLink(this.customToastService);
        this.router.navigate(['/']);
      },
      error => {
        console.error("Email n'est pas envoyé!!!",error)
    }
    );
  }

}
