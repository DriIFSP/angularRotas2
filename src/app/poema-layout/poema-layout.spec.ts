import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoemaLayout } from './poema-layout';

describe('PoemaLayout', () => {
  let component: PoemaLayout;
  let fixture: ComponentFixture<PoemaLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PoemaLayout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoemaLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
