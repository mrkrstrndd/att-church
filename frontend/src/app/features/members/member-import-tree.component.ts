import { Component, Input } from '@angular/core';
import { MemberImportNode, memberFullName, memberKey } from './member-import.utils';

@Component({
  selector: 'app-member-import-tree',
  standalone: true,
  template: `
    <section class="leader-group">
      <header class="leader-head">
        <span class="leader-avatar">{{ initials(node) }}</span>
        <div class="leader-copy">
          <strong>{{ fullName(node) }}</strong>
          <small>
            {{ node.role || 'Leader' }}
            @if (node.leader) {
              · under {{ node.leader }}
            }
          </small>
        </div>
        <span class="member-count">
          {{ node.children.length }}
          {{ node.children.length === 1 ? 'member' : 'members' }}
        </span>
      </header>

      <div class="leader-body">
        @for (child of node.children; track trackKey(child)) {
          @if (isNestedLeader(child)) {
            <app-member-import-tree [node]="child" [ancestorKeys]="childAncestorKeys" />
          } @else {
            <article class="member-row">
              <span class="member-avatar">{{ initials(child) }}</span>
              <div class="member-copy">
                <strong>{{ fullName(child) }}</strong>
                <small>
                  {{ child.role || 'Member' }}
                  @if (child.leader) {
                    · under {{ child.leader }}
                  }
                </small>
              </div>
            </article>
          }
        } @empty {
          <p class="empty-group">No members under this leader yet.</p>
        }
      </div>
    </section>
  `,
  styleUrl: './member-import-tree.component.scss'
})
export class MemberImportTreeComponent {
  @Input({ required: true }) node!: MemberImportNode;
  @Input() ancestorKeys: string[] = [];

  get nodeKey(): string {
    return memberKey(this.node.lastname, this.node.firstname);
  }

  get childAncestorKeys(): string[] {
    return [...this.ancestorKeys, this.nodeKey];
  }

  fullName(node: MemberImportNode): string {
    return memberFullName(node);
  }

  initials(node: MemberImportNode): string {
    return `${node.firstname.charAt(0)}${node.lastname.charAt(0)}`.toUpperCase();
  }

  trackKey(node: MemberImportNode): string {
    return memberKey(node.lastname, node.firstname);
  }

  isNestedLeader(node: MemberImportNode): boolean {
    const key = memberKey(node.lastname, node.firstname);
    const leaderLike = node.role.trim().toLowerCase() === 'leader' || node.children.length > 0;
    return leaderLike && !this.childAncestorKeys.includes(key);
  }
}
