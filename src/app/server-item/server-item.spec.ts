import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServerItem } from './server-item';

describe('ServerItem', () => {
  let component: ServerItem;
  let fixture: ComponentFixture<ServerItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServerItem],
    }).compileComponents();

    fixture = TestBed.createComponent(ServerItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
