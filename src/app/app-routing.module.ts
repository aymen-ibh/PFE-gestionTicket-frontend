import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegistrationComponent } from './auth/registration/registration.component';
import { HomeComponent } from './home/home.component';
import { SupervisorsListComponent } from './backoffice/supervisors-list/supervisors-list.component';
import { SocietiesListComponent } from './backoffice/societies-list/societies-list.component';
import { ClientManagementComponent } from './frontoffice/client-management/client-management.component';
import { ClientProfileComponent } from './frontoffice/client-profile/client-profile.component';
import { ManagerManagementComponent } from './frontoffice/manager-management/manager-management.component';
import { RessourceManagementComponent } from './frontoffice/ressource-management/ressource-management.component';
import { EmployeProfileComponent } from './frontoffice/employe-profile/employe-profile.component';
import { ProjectsManagementComponent } from './frontoffice/projects-management/projects-management.component';
import { ProjectOverviewComponent } from './frontoffice/project-overview/project-overview.component';
import { ProjectCreateComponent } from './frontoffice/project-create/project-create.component';
import { ClientProjectsComponent } from './frontoffice/client-projects/client-projects.component';
import { ManagerProjectsComponent } from './frontoffice/manager-projects/manager-projects.component';
import { PasswordResetComponent } from './auth/password-reset/password-reset.component';
import { PasswordChangeComponent } from './auth/password-change/password-change.component';
import { ProfileSettingsComponent } from './auth/profile-settings/profile-settings.component';
import { TicketManagementComponent } from './frontoffice/ticket/ticket-management/ticket-management.component';
import { TicketDetailsComponent } from './frontoffice/ticket/ticket-details/ticket-details.component';
import { RessourceTicketsComponent } from './frontoffice/ticket/ressource-tickets/ressource-tickets.component';
import { ManagerTicketsComponent } from './frontoffice/ticket/manager-tickets/manager-tickets.component';
import { MyProfileComponent } from './frontoffice/my-profile/my-profile.component';
import { ClientTicketsComponent } from './frontoffice/ticket/client-tickets/client-tickets.component';
import { ProjectTicketsListComponent } from './frontoffice/ticket/project-tickets-list/project-tickets-list.component';
import { SkillsManagementComponent } from './frontoffice/skills-management/skills-management.component';
import { PowerbiReportComponent } from './frontoffice/powerbi-report/powerbi-report.component';

const routes: Routes = [
  {path: '', component: LoginComponent},
  {path: 'signup', component: RegistrationComponent},
  {path: 'password-reset', component: PasswordResetComponent},
  {path: 'password-change', component: PasswordChangeComponent},
  {path: 'home', component: HomeComponent, children:[
    {path: 'powerbi-report', component: PowerbiReportComponent},
    {path: 'skillsManagement', component: SkillsManagementComponent},
  {path: 'supervisorsList', component: SupervisorsListComponent},//Admin
  {path: 'societiesList', component: SocietiesListComponent},//Admin
  {path: 'clientManagement', component: ClientManagementComponent},//superviseur
  {path: 'client-profile/:clientId', component: ClientProfileComponent},//superviseur +manager
  {path: 'managerManagement', component: ManagerManagementComponent},//superviseur
  {path: 'ressourceManagement', component: RessourceManagementComponent},//superviseur +manager
  {path: 'employe-profile/:userId', component: EmployeProfileComponent},//superviseur
  {path: 'projectsManagement', component: ProjectsManagementComponent},//superviseur +manager
  {path: 'project-overview/:idProjet', component: ProjectOverviewComponent},//all in soociete
  {path: 'project-create', component: ProjectCreateComponent},////superviseur
  {path: 'client-projects/:clientId', component: ClientProjectsComponent},//superviseur+client+manager
  {path: 'manager-projects/:managerId', component: ManagerProjectsComponent},//manager
  {path: 'my-profile', component: MyProfileComponent},
  {path: 'profile-settings', component: ProfileSettingsComponent},
  {path: ':idProjet/ticket-management', component: TicketManagementComponent},
  {path: 'ticket-management/:idTicket', component: TicketDetailsComponent},
  {path: 'ressourceTickets/:idRessource', component: RessourceTicketsComponent},
  {path: 'managerTickets/:idManager', component: ManagerTicketsComponent},
  {path: 'clientTickets/:idClient', component: ClientTicketsComponent},
  {path: 'projectTickets/:idProjet', component: ProjectTicketsListComponent}
  ]},
// list ticket by ressource
// list ticket by manager
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
