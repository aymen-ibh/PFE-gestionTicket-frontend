import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { error } from 'jquery';
import { Client } from 'src/app/model/client';
import { ClientService } from 'src/app/services/client.service';

@Component({
  selector: 'app-client-profile',
  templateUrl: './client-profile.component.html',
  styleUrls: ['./client-profile.component.scss']
})
export class ClientProfileComponent implements OnInit {

  client!: Client;

  constructor(private route: ActivatedRoute,
              private clientService: ClientService
  ) { }

  ngOnInit(): void {
    const clientId = this.route.snapshot.paramMap.get('clientId');
    this.loadClient(Number(clientId));
  }

  loadClient(clientId: number){
    this.clientService.getClient(clientId).subscribe(
      resp =>{
        this.client = resp;
      }, error =>{
        console.log("Error while loading client data!!");
      }
    );
  }

}
