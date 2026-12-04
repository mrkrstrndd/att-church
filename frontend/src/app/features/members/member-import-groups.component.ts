import { Component, Input } from '@angular/core';
import { MemberImportLeaderGroup, MemberImportNode, memberFullName, memberKey } from './member-import.utils';

@Component({
  selector: 'app-member-import-groups',
  standalone: true,
  templateUrl: './member-import-groups.component.html',
  styleUrl: './member-import-groups.component.scss'
})
export class MemberImportGroupsComponent {
  @Input({ required: true }) groups: MemberImportLeaderGroup[] = [];

  fullName(node: MemberImportNode): string {
    return memberFullName(node);
  }

  initials(node: MemberImportNode): string {
    return `${node.firstname.charAt(0)}${node.lastname.charAt(0)}`.toUpperCase();
  }

  trackKey(node: MemberImportNode): string {
    return memberKey(node.lastname, node.firstname);
  }
}
