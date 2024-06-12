import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SocietiesListComponent } from './societies-list.component';

describe('SocietiesListComponent', () => {
  let component: SocietiesListComponent;
  let fixture: ComponentFixture<SocietiesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SocietiesListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SocietiesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
