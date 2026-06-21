import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatIBuildComponent } from './what-i-build.component';

describe('WhatIBuildComponent', () => {
  let component: WhatIBuildComponent;
  let fixture: ComponentFixture<WhatIBuildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatIBuildComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatIBuildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
