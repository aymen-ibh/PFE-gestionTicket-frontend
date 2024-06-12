import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../model/user';
import { UserLogin } from '../model/user-login';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  public USER_STORAGE_KEY = "user";
  public JWT_TOKEN_STORAGE_KEY = "jwt-token";

  private host: string = environment.apiUrl;
  private token!: string | null;
  private loggedInUserName!: string | null;
  private loggedInUser!: User | null;
  private storage = localStorage;

  private jwtHelper: JwtHelperService = new JwtHelperService();

  constructor(private httpClient: HttpClient ) {}

  public login(userLogin: UserLogin): Observable<any> {
    return this.httpClient.post<any>(`${this.host}/user/login`, userLogin, {observe: 'response'});
  }

  public register(user: User): Observable<User> {
    return this.httpClient
      .post<User>(`${this.host}/superviseur/registerSuperviseur`, user);
  }

  public registerCE(user: User): Observable<User>{
    return this.httpClient
      .post<User>(`${this.host}/user/registerUser`, user);
  }

  public logout(): void {
    this.token = null;
    this.loggedInUserName = null;
    this.storage.removeItem(this.JWT_TOKEN_STORAGE_KEY);
    this.storage.removeItem(this.USER_STORAGE_KEY);
    this.storage.removeItem("users");
  }

  public forgotPassword(email: string): Observable<any>{
    return this.httpClient.post(`${this.host}/user/forgot-password`,{},{
      params: new HttpParams().set('email', email)});
  }

  public resetPassword(token: string, newPassword: string){
    const params = new HttpParams()
        .set('token', token)
        .set('newPassword', newPassword);
    return this.httpClient.post(`${this.host}/user/reset-password`, {},{ params } );
  }

  public changeMyPassword(userId: number, passwordChangeRequest: { currentPassword: string; newPassword: string }){
    return this.httpClient.post(`${this.host}/user/${userId}/change-password`,passwordChangeRequest);
  }

  public saveToken(token: string): void {
    this.token = token;
    this.storage.setItem(this.JWT_TOKEN_STORAGE_KEY, token);
    this.isUserLoggedIn();
  }

  public loadToken(): void {
    this.token = this.storage.getItem(this.JWT_TOKEN_STORAGE_KEY);
  }

  public addUserToLocalStorage(user: User) {
    this.storage.setItem(this.USER_STORAGE_KEY, JSON.stringify(user));
  }

  public getUserFromLocalStorage(): User {
    let userJson = this.storage.getItem(this.USER_STORAGE_KEY);
    return JSON.parse(userJson!);
  }

  public getToken(): string | null {
    return this.token;
  }

  public isUserLoggedIn(): boolean {
    this.loadToken();
    if (this.token != null && this.token !== '') {
      let subject = this.jwtHelper.decodeToken(this.token).sub;
      let role = this.jwtHelper.decodeToken(this.token).role;
      this.storage.setItem('role', role);
      let userId = this.jwtHelper.decodeToken(this.token).userId;
      this.storage.setItem('userId', userId);
      let idSociete = this.jwtHelper.decodeToken(this.token).idSociete;
      this.storage.setItem('idSociete', idSociete);

      if (subject != null || '') {
        if (!this.jwtHelper.isTokenExpired(this.token!)) {
          this.loggedInUserName = subject;
          return true;
        }
      }
    }
    this.logout()
    return false;
  }

  public getIdSociete(): number | null {
    const idSociete = this.storage.getItem('idSociete');
    return idSociete ? parseInt(idSociete) : null;
  }

  public getUserId(): number | null {
    const userId = this.storage.getItem('userId');
    return userId ? parseInt(userId) : null;
  }

  getRole(): string {
    return localStorage.getItem('role') as string ;
  }
  isAdmin(): boolean {
    return this.getRole() === 'ADMIN';
  }
  isSuperviseur(): boolean{
    return this.getRole() === 'SUPERVISEUR';
  }
  isManager(): boolean{
    return this.getRole() === 'MANAGER';
  }
  isRessource(): boolean {
    return this.getRole() === 'RESSOURCE';
  }
  isClient(): boolean{
    return this.getRole() === 'CLIENT';
  }


}
