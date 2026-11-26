import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewServer } from './new-server';

describe('NewServer', () => {
  let component: NewServer;
  let fixture: ComponentFixture<NewServer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewServer],
    }).compileComponents();

    fixture = TestBed.createComponent(NewServer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
