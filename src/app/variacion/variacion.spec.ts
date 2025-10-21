import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Variacion } from './variacion';

describe('Variacion', () => {
  let component: Variacion;
  let fixture: ComponentFixture<Variacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Variacion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Variacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
