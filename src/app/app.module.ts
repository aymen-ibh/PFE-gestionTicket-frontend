
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { SidbarComponent } from './home/sidbar/sidbar.component';
import { NavbarComponent } from './home/navbar/navbar.component';
import { FooterComponent } from './home/footer/footer.component';
import { LoginComponent } from './auth/login/login.component';
import { RegistrationComponent } from './auth/registration/registration.component';
import { LogoutComponent } from './auth/logout/logout.component';
import { AuthInterceptorService } from './auth/interceptor/auth-interceptor.service';
import { SupervisorsListComponent } from './backoffice/supervisors-list/supervisors-list.component';
import { SocietiesListComponent } from './backoffice/societies-list/societies-list.component';
import { ClientManagementComponent } from './frontoffice/client-management/client-management.component';
import { ClientProfileComponent } from './frontoffice/client-profile/client-profile.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { EmployeProfileComponent } from './frontoffice/employe-profile/employe-profile.component';
import { ManagerManagementComponent } from './frontoffice/manager-management/manager-management.component';
import { RessourceManagementComponent } from './frontoffice/ressource-management/ressource-management.component';
import { ProjectsManagementComponent } from './frontoffice/projects-management/projects-management.component';
import { ProjectOverviewComponent } from './frontoffice/project-overview/project-overview.component';
import { ProjectCreateComponent } from './frontoffice/project-create/project-create.component';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { ClientProjectsComponent } from './frontoffice/client-projects/client-projects.component';
import { ManagerProjectsComponent } from './frontoffice/manager-projects/manager-projects.component';
import { PasswordResetComponent } from './auth/password-reset/password-reset.component';
import { PasswordChangeComponent } from './auth/password-change/password-change.component';
import { ProfileSettingsComponent } from './auth/profile-settings/profile-settings.component';
import { TicketManagementComponent } from './frontoffice/ticket/ticket-management/ticket-management.component';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './errors/material.module';
import { TicketDetailsComponent } from './frontoffice/ticket/ticket-details/ticket-details.component';
import { BasicSnackbarComponent } from './communToast/basic-snackbar/basic-snackbar.component';
import { ToastrModule } from 'ngx-toastr';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { RessourceTicketsComponent } from './frontoffice/ticket/ressource-tickets/ressource-tickets.component';
import { ManagerTicketsComponent } from './frontoffice/ticket/manager-tickets/manager-tickets.component';
import { MyProfileComponent } from './frontoffice/my-profile/my-profile.component';
import { ClientTicketsComponent } from './frontoffice/ticket/client-tickets/client-tickets.component';
import { ProjectTicketsListComponent } from './frontoffice/ticket/project-tickets-list/project-tickets-list.component';
import { ProgressBarModule } from 'primeng/progressbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { SkillsManagementComponent } from './frontoffice/skills-management/skills-management.component';
import { PowerbiReportComponent } from './frontoffice/powerbi-report/powerbi-report.component';
import { SafeUrlPipe } from './safe-url.pipe';



@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    SidbarComponent,
    NavbarComponent,
    FooterComponent,
    LoginComponent,
    RegistrationComponent,
    LogoutComponent,
    SupervisorsListComponent,
    SocietiesListComponent,
    ClientManagementComponent,
    ClientProfileComponent,
    EmployeProfileComponent,
    ManagerManagementComponent,
    RessourceManagementComponent,
    ProjectsManagementComponent,
    ProjectOverviewComponent,
    ProjectCreateComponent,
    ClientProjectsComponent,
    ManagerProjectsComponent,
    PasswordResetComponent,
    PasswordChangeComponent,
    ProfileSettingsComponent,
    TicketManagementComponent,
    TicketDetailsComponent,
    BasicSnackbarComponent,
    RessourceTicketsComponent,
    ManagerTicketsComponent,
    MyProfileComponent,
    ClientTicketsComponent,
    ProjectTicketsListComponent,
    SkillsManagementComponent,
    PowerbiReportComponent,
    SafeUrlPipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    Ng2SearchPipeModule,
    NgbModule,
    CKEditorModule,
    MaterialModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),
    DragDropModule,
    ProgressBarModule,
    MatFormFieldModule,
    MatInputModule,
    MatAutocompleteModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptorService, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
