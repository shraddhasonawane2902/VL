import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropsalComponent } from './propsal.component';

describe('PropsalComponent', () => {
  let component: PropsalComponent;
  let fixture: ComponentFixture<PropsalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropsalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropsalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
