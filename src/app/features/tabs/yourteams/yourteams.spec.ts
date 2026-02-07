import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Yourteams } from './yourteams';

describe('Yourteams', () => {
  let component: Yourteams;
  let fixture: ComponentFixture<Yourteams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yourteams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Yourteams);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
