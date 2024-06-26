import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Route } from '@angular/router';
import { error } from 'jquery';
import { switchMap } from 'rxjs';
import { Manager } from 'src/app/model/manager';
import { User } from 'src/app/model/user';
import { ManagerService } from 'src/app/services/manager.service';
import { RessourceService } from 'src/app/services/ressource.service';
import { UserServiceService } from 'src/app/services/user-service.service';

@Component({
  selector: 'app-employe-profile',
  templateUrl: './employe-profile.component.html',
  styleUrls: ['./employe-profile.component.scss']
})
export class EmployeProfileComponent implements OnInit {

  //MANAGER + RESSOURCE
  userRole!: string;
  user!: User;

  constructor(private userService: UserServiceService,
              private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const userId = this.route.snapshot.paramMap.get('userId');
    console.log("userId : ", userId);
    this.loadEmploye(Number(userId));
  }

  public loadEmploye(userId: number): void {
    this.userService.getUserRole(userId).pipe(
      switchMap(role => {
        console.log('Role fetched:', role);
        this.userRole = role;
        return this.userService.getUser(userId, role);
      })
    ).subscribe(
      data => {
        console.log('User data fetched:', data);
        this.user = data;
      },
      error => {
        console.error('Error while loading employee information!!', error);
      }
    );
  }

}
