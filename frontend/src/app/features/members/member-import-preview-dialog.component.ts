import { Component } from '@angular/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-member-import-preview-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './member-import-preview-dialog.component.html',
  styleUrl: './member-import-preview-dialog.component.scss'
})
export class MemberImportPreviewDialogComponent {}
