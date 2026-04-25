import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingTrainings } from './upcoming-trainings';

describe('UpcomingTrainings', () => {
  let component: UpcomingTrainings;
  let fixture: ComponentFixture<UpcomingTrainings>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingTrainings],
    }).compileComponents();

    fixture = TestBed.createComponent(UpcomingTrainings);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
