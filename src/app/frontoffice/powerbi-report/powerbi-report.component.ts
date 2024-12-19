import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth/auth.service';

@Component({
  selector: 'app-powerbi-report',
  templateUrl: './powerbi-report.component.html',
  styleUrls: ['./powerbi-report.component.scss']
})
export class PowerbiReportComponent implements OnInit {

  powerBiUrl: string = '';

  constructor(private http: HttpClient, private authService: AuthService ) {}

  ngOnInit(): void {
    const idSociete = this.authService.getIdSociete();

    if (idSociete) {
      this.powerBiUrl = `https://app.powerbi.com/reportEmbed?reportId=d30d21a3-8a11-44b4-a988-393c091f61a3&autoAuth=true&ctid=604f1a96-cbe8-43f8-abbf-f8eaf5d85730&filter=societe/idSociete eq '${idSociete}'`;
    } else {
      console.error('idSociete introuvable');
    }
  }

}
