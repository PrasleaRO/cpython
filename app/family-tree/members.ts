export type FamilyMember = {
  id: string;
  name: string;
  title?: string;
  profileUrl: string;
  parents?: string[];
  avatarUrl?: string;
};

export const familyMembers: FamilyMember[] = [
  {
    id: 'radu-furman',
    name: 'Radu Furman',
    title: 'Family Lead',
    profileUrl: '/family-tree/radu-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Radu%20Furman',
  },
  {
    id: 'maria-furman',
    name: 'Maria Furman',
    title: 'Family Lead',
    profileUrl: '/family-tree/maria-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Maria%20Furman',
  },
  {
    id: 'corneliu-nicolae-furman',
    name: 'Corneliu Nicolae Furman',
    title: 'Patriarch',
    parents: ['radu-furman', 'maria-furman'],
    profileUrl: '/family-tree/corneliu-nicolae-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Corneliu%20Nicolae%20Furman',
  },
  {
    id: 'adina-diana-furman',
    name: 'Adina Diana Furman',
    title: 'Matriarch',
    profileUrl: '/family-tree/adina-diana-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Adina%20Diana%20Furman',
  },
  {
    id: 'alex-furman',
    name: 'Alex Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/alex-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Alex%20Furman',
  },
  {
    id: 'nicole-furman',
    name: 'Nicole Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/nicole-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Nicole%20Furman',
  },
  {
    id: 'claudia-alexandra-furman',
    name: 'Claudia Alexandra Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/claudia-alexandra-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Claudia%20Alexandra%20Furman',
  },
  {
    id: 'sebastian-tomescu',
    name: 'Sebastian Tomescu',
    profileUrl: '/family-tree/sebastian-tomescu',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sebastian%20Tomescu',
  },
  {
    id: 'jonathan-furman',
    name: 'Jonathan Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/jonathan-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Jonathan%20Furman',
  },
  {
    id: 'david-furman',
    name: 'David Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/david-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=David%20Furman',
  },
  {
    id: 'eliana-furman',
    name: 'Eliana Furman',
    parents: ['david-furman'],
    profileUrl: '/family-tree/eliana-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Eliana%20Furman',
  },
  {
    id: 'emmanuel-furman',
    name: 'Emmanuel Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/emmanuel-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Emmanuel%20Furman',
  },
  {
    id: 'robert-furman',
    name: 'Robert Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/robert-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Robert%20Furman',
  },
  {
    id: 'mirela-maria-furman',
    name: 'Mirela Maria Furman',
    profileUrl: '/family-tree/mirela-maria-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Mirela%20Maria%20Furman',
  },
  {
    id: 'luke-furman',
    name: 'Luke Furman',
    parents: ['corneliu-nicolae-furman', 'adina-diana-furman'],
    profileUrl: '/family-tree/luke-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Luke%20Furman',
  },
  {
    id: 'sergiu-mazarache',
    name: 'Sergiu Mazarache',
    profileUrl: '/family-tree/sergiu-mazarache',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sergiu%20Mazarache',
  },
  {
    id: 'asociatia-furman',
    name: 'Asociatia Furman',
    title: 'Organization',
    profileUrl: '/family-tree/asociatia-furman',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Asociatia%20Furman',
  },
  {
    id: 'doloom-arkana',
    name: 'Doloom Arkana',
    profileUrl: '/family-tree/doloom-arkana',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Doloom%20Arkana',
  },
  {
    id: 'xqr',
    name: 'XQR',
    title: 'Organization',
    profileUrl: '/family-tree/xqr',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=XQR',
  },
  {
    id: 'iubia-david-tbc',
    name: 'Iubia David (nume TBC)',
    parents: ['david-furman'],
    profileUrl: '/family-tree/iubia-david-tbc',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Iubia%20David',
  },
  {
    id: 'iubita-alex-tina-tbc',
    name: 'Iubita Alex (Tina) TBC',
    parents: ['alex-furman'],
    profileUrl: '/family-tree/iubita-alex-tina-tbc',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Tina%20Alex',
  },
  {
    id: 'iubita-luke-sara-tbc',
    name: 'Iubita Luke (Sara) TBC',
    parents: ['luke-furman'],
    profileUrl: '/family-tree/iubita-luke-sara-tbc',
    avatarUrl: 'https://api.dicebear.com/7.x/initials/svg?seed=Sara%20Luke',
  },
];
