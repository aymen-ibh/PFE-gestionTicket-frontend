import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BasicSnackbarComponent } from '../communToast/basic-snackbar/basic-snackbar.component';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class CustomToastServiceService {
  errorMessage: string = '';
  successMessage: string = '';
  constructor(private snackBar: MatSnackBar,
              private toastr: ToastrService) { }

  success(messagePath: string){
    console.log('work 2')
    this.successMessage = messagePath;
    this.toastr.success(messagePath, 'Success', {
      timeOut: 3000, // Durée d'affichage du toast (en ms)
      positionClass: 'toast-top-right', // Position du toast
      closeButton: true, // Afficher le bouton de fermeture
    });
    // this.snackBar.open(this.successMessage, '', {
    //   duration: 300000,
    //   verticalPosition:'bottom',
    //   horizontalPosition:'center'
    // });
    /*this.snackBar.openFromComponent(BasicSnackbarComponent, {
      data:  this.successMessage,
      duration: 1000000,
      verticalPosition: 'top', // Allowed values are  'top' | 'bottom'
      horizontalPosition: 'center',
    });*/
  }

  error(){
    this.snackBar.open(this.errorMessage
      , '', {
      duration: 3000,
      verticalPosition:'top',
      horizontalPosition:'end',
      panelClass:  ['red-snackbar'],
    });
  }

}
