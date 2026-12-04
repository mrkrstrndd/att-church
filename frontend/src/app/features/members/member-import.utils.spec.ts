import {
  buildMemberForest,
  flattenLeaderGroups,
  MemberImportRow,
  memberFullName
} from './member-import.utils';

describe('buildMemberForest', () => {
  const rows: MemberImportRow[] = [
    {
      lastname: 'Trinidad',
      firstname: 'Mark Aris',
      role: 'Member',
      leaderLastname: 'Gaite',
      leaderFirstname: 'Al'
    },
    {
      lastname: 'Trinidad',
      firstname: 'Mavy',
      role: 'Member',
      leaderLastname: 'Gaite',
      leaderFirstname: 'Al'
    },
    {
      lastname: 'Gaite',
      firstname: 'Al',
      role: 'Leader',
      leaderLastname: 'Pip',
      leaderFirstname: 'Pip'
    },
    {
      lastname: 'Pip',
      firstname: 'Pip',
      role: 'Leader',
      leaderLastname: '',
      leaderFirstname: ''
    },
    {
      lastname: 'Allere',
      firstname: 'Angely',
      role: 'Leader',
      leaderLastname: 'Pip',
      leaderFirstname: 'Pip'
    }
  ];

  it('maps members under their respective leaders', () => {
    const forest = buildMemberForest(rows);

    expect(forest.length).toBe(1);
    expect(memberFullName(forest[0])).toBe('Pip Pip');
    expect(forest[0].leader).toBeNull();
    expect(forest[0].children.map(memberFullName)).toEqual(['Al Gaite', 'Angely Allere']);

    const alGaite = forest[0].children[0];
    expect(alGaite.leader).toBe('Pip Pip');
    expect(alGaite.children.map(memberFullName)).toEqual(['Mark Aris Trinidad', 'Mavy Trinidad']);
  });

  it('matches leader names case-insensitively', () => {
    const forest = buildMemberForest([
      {
        lastname: 'Pip',
        firstname: 'Pip',
        role: 'Leader',
        leaderLastname: '',
        leaderFirstname: ''
      },
      {
        lastname: 'Trinidad',
        firstname: 'Mark Aris',
        role: 'Member',
        leaderLastname: 'PIP',
        leaderFirstname: 'pip'
      }
    ]);

    expect(forest[0].children.length).toBe(1);
    expect(forest[0].children[0].leader).toBe('PIP pip');
  });

  it('ignores rows without both first and last names', () => {
    const forest = buildMemberForest([
      {
        lastname: 'Pip',
        firstname: 'Pip',
        role: 'Leader',
        leaderLastname: '',
        leaderFirstname: ''
      },
      {
        lastname: '1',
        firstname: '',
        role: 'Leader',
        leaderLastname: '',
        leaderFirstname: ''
      }
    ]);

    expect(forest.length).toBe(1);
    expect(memberFullName(forest[0])).toBe('Pip Pip');
  });

  it('flattens every leader into its own group', () => {
    const groups = flattenLeaderGroups(buildMemberForest(rows));

    expect(groups.map((group) => memberFullName(group.leader))).toEqual([
      'Pip Pip',
      'Al Gaite',
      'Angely Allere'
    ]);
    expect(groups.map((group) => group.members.length)).toEqual([2, 2, 0]);
  });
});
