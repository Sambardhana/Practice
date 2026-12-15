import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Apicalling } from './apicalling';

describe('Apicalling', () => {
  let component: Apicalling;
  let fixture: ComponentFixture<Apicalling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Apicalling],
    }).compileComponents();

    fixture = TestBed.createComponent(Apicalling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
