import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MemberImportGroupsComponent } from './member-import-groups.component';
import { MemberImportLeaderGroup } from './member-import.utils';

export interface MemberImportDialogData {
  leaderGroups: MemberImportLeaderGroup[];
}

@Component({
  selector: 'app-member-import-preview-dialog',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MemberImportGroupsComponent],
  templateUrl: './member-import-preview-dialog.component.html',
  styleUrl: './member-import-preview-dialog.component.scss'
})
export class MemberImportPreviewDialogComponent {
  readonly data = inject<MemberImportDialogData>(MAT_DIALOG_DATA);
}
