import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

function passwordMatchValidator(g: FormGroup) {
  return g.get('newPassword')!.value === g.get('confirmPassword')!.value
    ? null : {'mismatch': true};
}

@Component({
  selector: 'app-profile-settings',
  templateUrl: './profile-settings.component.html',
  styleUrls: ['./profile-settings.component.scss']
})
export class ProfileSettingsComponent implements OnInit {

  passwordForm!: FormGroup;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(5)]]
    }, {validator: passwordMatchValidator});
   }

  ngOnInit(): void {
  }

  public onSubmit(){
    if (this.passwordForm.valid){
      const userId = this.authService.getUserId();
      this.authService.changeMyPassword(Number(userId), this.passwordForm.value).subscribe(
        response => {
          console.log("Mot de passe bien réinitialiser");
        },
        error => {
          console.log("Une erreur s'est produite lors de la réinitialisation du mot de passe!!!",error);
        }
      )
    }
  }

}
