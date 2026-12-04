import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MemberImportTreeComponent } from './member-import-tree.component';
import { MemberImportNode } from './member-import.utils';

export interface MemberImportDialogData {
  groups: MemberImportNode[];
}

@Component({
  selector: 'app-member-import-preview-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MemberImportTreeComponent],
  templateUrl: './member-import-preview-dialog.component.html',
  styleUrl: './member-import-preview-dialog.component.scss'
})
export class MemberImportPreviewDialogComponent {
  readonly data = inject<MemberImportDialogData>(MAT_DIALOG_DATA);
}
