import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TermsndconditionComponent } from './termsndcondition.component';

describe('TermsndconditionComponent', () => {
  let component: TermsndconditionComponent;
  let fixture: ComponentFixture<TermsndconditionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TermsndconditionComponent]
    });
    fixture = TestBed.createComponent(TermsndconditionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
