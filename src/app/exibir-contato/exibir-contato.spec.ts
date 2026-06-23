import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExibirContato } from './exibir-contato';

describe('ExibirContato', () => {
  let component: ExibirContato;
  let fixture: ComponentFixture<ExibirContato>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExibirContato],
    }).compileComponents();

    fixture = TestBed.createComponent(ExibirContato);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
