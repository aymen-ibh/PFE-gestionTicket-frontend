import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CustomToastServiceService } from 'src/app/service/custom-toast-service.service';
import { MessageHandle } from 'src/app/errors/message-handle';

function passwordMatchValidator(g: FormGroup) {
  return g.get('newPassword')!.value === g.get('confirmPassword')!.value
    ? null : {'mismatch': true};
}

@Component({
  selector: 'app-password-change',
  templateUrl: './password-change.component.html',
  styleUrls: ['./password-change.component.scss']
})
export class PasswordChangeComponent implements OnInit {

  resetPasswordForm!: FormGroup;
  token!: string;

  constructor(private fb: FormBuilder,
              private authService: AuthService,
              private customToastService: CustomToastServiceService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.token = this.route.snapshot.queryParams['token'];

    this.resetPasswordForm = this.fb.group({
      newPassword: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    }, {validator: passwordMatchValidator});
  }

  onSubmit(){
    if (this.resetPasswordForm.valid) {
      this.authService.resetPassword(this.token, this.resetPasswordForm.get('newPassword')!.value).subscribe(
        (response) => {
          console.log("Mot de passe réinitialisé avec succès.");
          MessageHandle.handleSuccResetPassword(this.customToastService);
          setTimeout(() => {
            this.router.navigate(['/']);
          }, 3000);
        },
        (error) => {
          console.error("Erreur lors de la réinitialisation du mot de passe.");
        }
      );
    }
  }

}
