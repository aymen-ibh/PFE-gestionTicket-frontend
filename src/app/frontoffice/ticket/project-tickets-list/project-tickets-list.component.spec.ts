import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectTicketsListComponent } from './project-tickets-list.component';

describe('ProjectTicketsListComponent', () => {
  let component: ProjectTicketsListComponent;
  let fixture: ComponentFixture<ProjectTicketsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProjectTicketsListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectTicketsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
