import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DisplayFeed } from './display-feed';

describe('DisplayFeed', () => {
  let component: DisplayFeed;
  let fixture: ComponentFixture<DisplayFeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DisplayFeed],
    }).compileComponents();

    fixture = TestBed.createComponent(DisplayFeed);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
