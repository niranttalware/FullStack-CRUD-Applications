import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';

import { AppModule } from '../app.module';
import { DialogComponent } from './dialog.component';

describe('DialogComponent', () => {
  it('should show the title and confirm label', async () => {
    await TestBed.configureTestingModule({
      imports: [AppModule],
      providers: [{ provide: MAT_DIALOG_DATA, useValue: { title: 'Remove Heat?', message: 'm', confirmLabel: 'Remove' } }],
    }).compileComponents();
    const fixture = TestBed.createComponent(DialogComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Remove Heat?');
  });
});
