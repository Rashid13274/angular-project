import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BasicOfPaginationComponent } from './basic-of-pagination.component';

describe('BasicOfPaginationComponent', () => {
  let component: BasicOfPaginationComponent;
  let fixture: ComponentFixture<BasicOfPaginationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BasicOfPaginationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BasicOfPaginationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
