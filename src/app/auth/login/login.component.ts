import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { HeaderType } from 'src/app/enum/header-type';
import { User } from 'src/app/model/user';
import { UserLogin } from 'src/app/model/user-login';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  public showLoading!: boolean;
  showErrorLogin:any;
  showBooleanErrorLogin:any=false;
  private subscriptions: Subscription[] = [];

  constructor(private router: Router,
    private authService: AuthService) { }

  ngOnInit(): void {
    if (this.authService.isUserLoggedIn()) {
      this.router.navigateByUrl('/home');
    }
  }

  onLogin(userLogin: UserLogin):void{
    this.showLoading = true;

   this.authService.login(userLogin).subscribe((response: any) => {
    console.log(response)
      const token = response!.body.token;
      this.authService.saveToken(token!);



      this.authService.addUserToLocalStorage(response.body!);

      this.router.navigateByUrl('/home');
      this.showLoading = false;
    },
    (errorResponse: any) => {
      this.showBooleanErrorLogin=true;
      if(errorResponse.status =='401'){
        this.showErrorLogin='error 401';
      }
      console.log(errorResponse)
     // alert('error'+ errorResponse.status)
      this.showLoading = false;
    }
    );

   // this.subscriptions.push(subscription);
  }


  ngOnDestroy(): void {
    //this.subscriptions.forEach(sub => sub.unsubscribe());
  }

}
