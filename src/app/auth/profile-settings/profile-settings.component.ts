import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { User } from 'src/app/model/user';
import { UserServiceService } from 'src/app/services/user-service.service';
import { error } from 'jquery';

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
  user!: User;

  constructor(private fb: FormBuilder, private authService: AuthService,
              private userService: UserServiceService
  ) {
    this.passwordForm = this.fb.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required, Validators.minLength(5)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(5)]]
    }, {validator: passwordMatchValidator});
   }

  ngOnInit(): void {
    this.getUser();
  }

  getUser(){
    const idUser = localStorage.getItem('userId');
    const role = this.authService.getRole();
    this.userService.getUser(Number(idUser), role).subscribe(
      data =>{
        this.user = data;
      }, error => {
        console.log("User not found!!");
      }
    );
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

  photo: any;
  recuperPhotoColis(fileInput: any): void {
    const file = fileInput.target.files[0];
    const fileReader = new FileReader();
    fileReader.readAsDataURL(file);
    fileReader.onload = (e: any) => {
      if (fileReader.result) {
        const base64Photo = (fileReader.result as string); // Retirer le préfixe "data:image/jpeg;base64,"
        this.updatePhoto(base64Photo);
      } else {
        console.error('FileReader result is null');
      }
    };
  }

  updatePhoto(base64Photo: string): void {
    const userId  = localStorage.getItem('userId');
    this.userService.uploadProfilePhoto(Number(userId), base64Photo).subscribe(
      response => {
        console.log("Profile photo updated successfully!", response);
        this.user.photo = `${base64Photo}`;
      }, error => {
        console.log("Error while updated profile photo!!",error);
      }
    )
  }

}
