import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateMissionModal } from './create-mission-modal';

describe('CreateMissionModal', () => {
  let component: CreateMissionModal;
  let fixture: ComponentFixture<CreateMissionModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateMissionModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateMissionModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
