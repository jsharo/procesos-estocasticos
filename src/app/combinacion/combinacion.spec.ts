import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Combinacion } from './combinacion';

describe('Combinacion', () => {
  let component: Combinacion;
  let fixture: ComponentFixture<Combinacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Combinacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Combinacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
