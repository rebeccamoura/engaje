import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompleteMissionModal } from './complete-mission-modal';

describe('CompleteMissionModal', () => {
  let component: CompleteMissionModal;
  let fixture: ComponentFixture<CompleteMissionModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompleteMissionModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CompleteMissionModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
