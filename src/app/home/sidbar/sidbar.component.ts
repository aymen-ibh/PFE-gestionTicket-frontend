import { Component, Input, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-sidbar',
  templateUrl: './sidbar.component.html',
  styleUrls: ['./sidbar.component.scss']
})
export class SidbarComponent implements OnInit {

  isCollapsed = true;
  role=localStorage.getItem('role')
  idUser: any;
  constructor(public authService: AuthService) { }

  ngOnInit(): void {
    this.idUser = this.authService.getUserId();
  }

}
