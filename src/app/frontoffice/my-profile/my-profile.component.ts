import { Component, OnInit } from '@angular/core';
import { error } from 'jquery';
import { AuthService } from 'src/app/auth/auth.service';
import { Societe } from 'src/app/model/societe';
import { User } from 'src/app/model/user';
import { SocieteService } from 'src/app/services/societe.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-my-profile',
  templateUrl: './my-profile.component.html',
  styleUrls: ['./my-profile.component.scss']
})
export class MyProfileComponent implements OnInit {

  user!: any;
  role!: string;
  societe!: Societe;

  constructor(public authService: AuthService,
              private userService: UserServiceService,
              private societeService: SocieteService
  ){}

  ngOnInit(): void {
    const userId = this.authService.getUserId();
    this.role = this.authService.getRole();
    if (userId && this.role){
      this.userService.getUser(Number(userId),this.role).subscribe(
        data => {
          this.user = data;
          console.log('user: ',this.user);
        }, error => {
          console.log('Error while loading user data!!')
        }
      )
    }
    this.getSociete();
  }

  getSociete(){
    const idSociete = localStorage.getItem('idSociete');
    this.societeService.getSociety(Number(idSociete)).subscribe(
      data =>{
        this.societe = data;
      }, error =>{
        console.log("Error while loading data!!");
      }
    );
  }

}
