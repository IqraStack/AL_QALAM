import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IslamicContent } from './islamic-content';

describe('IslamicContent', () => {
  let component: IslamicContent;
  let fixture: ComponentFixture<IslamicContent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IslamicContent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IslamicContent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
