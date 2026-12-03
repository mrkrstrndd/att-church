import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

export interface MemberImportRow {
  lastName: string;
  firstName: string;
  role: string;
  leaderLastName: string;
  leaderFirstName: string;
}

export interface MemberImportPreviewData {
  fileName: string;
  rows: MemberImportRow[];
}

@Component({
  selector: 'app-member-import-preview-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './member-import-preview-dialog.component.html',
  styleUrl: './member-import-preview-dialog.component.scss'
})
export class MemberImportPreviewDialogComponent {
  readonly data = inject<MemberImportPreviewData>(MAT_DIALOG_DATA);
}
