import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/auth/auth.service';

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

  constructor(private router: Router,
    private authService: AuthService) { }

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
  }



}
