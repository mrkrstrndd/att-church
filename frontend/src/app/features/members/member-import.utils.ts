export interface MemberImportRow {
  lastname: string;
  firstname: string;
  role: string;
  leaderLastname: string;
  leaderFirstname: string;
}

export interface MemberImportNode {
  lastname: string;
  firstname: string;
  role: string;
  leader: string | null;
  children: MemberImportNode[];
}

export interface MemberImportLeaderGroup {
  leader: MemberImportNode;
  members: MemberImportNode[];
}

export function buildMemberForest(rows: MemberImportRow[]): MemberImportNode[] {
  const usableRows = rows.filter(
    (row) => row.lastname.trim().length > 0 && row.firstname.trim().length > 0
  );

  const nodes = usableRows.map<MemberImportNode>((row) => ({
    lastname: row.lastname,
    firstname: row.firstname,
    role: row.role,
    leader: leaderName(row.leaderLastname, row.leaderFirstname),
    children: []
  }));

  const byName = new Map<string, MemberImportNode>();
  for (const node of nodes) {
    const key = memberKey(node.lastname, node.firstname);
    if (key && !byName.has(key)) {
      byName.set(key, node);
    }
  }

  const roots: MemberImportNode[] = [];
  for (const node of nodes) {
    if (!node.leader) {
      roots.push(node);
      continue;
    }

    const parent = byName.get(memberKeyFromLeader(node.leader));
    if (!parent || parent === node) {
      roots.push(node);
      continue;
    }

    parent.children.push(node);
  }

  // Defensive fallback for a file that contains only a cycle of leader references.
  if (roots.length === 0 && nodes.length > 0) {
    roots.push(nodes[0]);
  }

  return roots;
}

export function flattenLeaderGroups(forest: MemberImportNode[]): MemberImportLeaderGroup[] {
  const groups: MemberImportLeaderGroup[] = [];
  const seen = new Set<string>();

  const visit = (node: MemberImportNode): void => {
    const key = memberKey(node.lastname, node.firstname);
    if (seen.has(key)) {
      return;
    }
    seen.add(key);

    const isLeader =
      node.role.trim().toLowerCase() === 'leader' || node.children.length > 0;
    if (isLeader) {
      groups.push({ leader: node, members: node.children });
    }

    for (const child of node.children) {
      visit(child);
    }
  };

  for (const root of forest) {
    visit(root);
  }

  return groups;
}

export function memberFullName(node: Pick<MemberImportNode, 'firstname' | 'lastname'>): string {
  return `${node.firstname} ${node.lastname}`.trim();
}

export function memberKey(lastname: string, firstname: string): string {
  return `${lastname} ${firstname}`.trim().toLowerCase().replace(/\s+/g, ' ');
}

function memberKeyFromLeader(leader: string): string {
  return leader.trim().toLowerCase().replace(/\s+/g, ' ');
}

function leaderName(lastname: string, firstname: string): string | null {
  const value = `${lastname} ${firstname}`.trim().replace(/\s+/g, ' ');
  return value || null;
}
