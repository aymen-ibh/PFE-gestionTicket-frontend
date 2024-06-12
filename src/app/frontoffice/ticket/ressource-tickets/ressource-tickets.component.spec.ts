import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RessourceTicketsComponent } from './ressource-tickets.component';

describe('RessourceTicketsComponent', () => {
  let component: RessourceTicketsComponent;
  let fixture: ComponentFixture<RessourceTicketsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RessourceTicketsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RessourceTicketsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
