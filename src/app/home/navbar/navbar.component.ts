import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { error } from 'jquery';
import { AuthService } from 'src/app/auth/auth.service';
import { User } from 'src/app/model/user';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  isCollapsed = true;
  issCollapsed = true;
  isssCollapsed = true;
  isTranslationCollapsed = false;
  isNotifiacationCollapsed = false;
  user!: User;
  idUser!:number;

  constructor(private router: Router,
    public authService: AuthService,
    private userService: UserServiceService) { }

  logout() {
    this.authService.logout();
    this.router.navigateByUrl('/login')

    }
    toggleNotifications() {
      this.isNotifiacationCollapsed = !this.isNotifiacationCollapsed;
      if(this.isNotifiacationCollapsed){
        this.isTranslationCollapsed = false
      }
    }

    toggleTransalation() {
      this.isTranslationCollapsed = !this.isTranslationCollapsed;
      if(this.isTranslationCollapsed){
        this.isNotifiacationCollapsed = false;
      }
    }

  ngOnInit(): void {
    const role = this.authService.getRole();
    console.log("valeur de role: ",role);
    const iduser = localStorage.getItem('userId');
    console.log("valeur de idUser: ",Number(iduser));
    this.getUser(Number(iduser),role);
    this.idUser = Number(localStorage.getItem('userId'));
  }

  getUser(id: number, role: string){

    this.userService.getUser(Number(id), role).subscribe(
      data => {
        this.user = data;
      }, error =>{
        console.log("User not found!!");
      }
    )
  }



}
