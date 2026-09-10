export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
  dropdownItems?: NavDropdownItem[];
}

export const cuoreNavCategories: NavItem[] = [
  { 
    label: 'Joyería', 
    href: '#categories',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Anillos de Oro 18kt', href: '#categories' },
      { label: 'Cadenas y Dijes', href: '#categories' },
      { label: 'Aros y Pulseras', href: '#categories' },
      { label: 'Joyería en Plata 925', href: '#categories' },
    ]
  },
  { 
    label: 'Alianzas & Compromiso', 
    href: '#categories',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Anillos de Compromiso', href: '#hero' },
      { label: 'Alianzas de Bodas Oro 18k', href: '#categories' },
      { label: 'Alianzas Plata & Oro', href: '#categories' },
    ]
  },
  { 
    label: 'Relojes', 
    href: '#watches',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Casio & G-Shock', href: '#watches' },
      { label: 'Bulova & Tissot', href: '#watches' },
      { label: 'Festina & Seiko', href: '#watches' },
      { label: 'Swatch & Citizen', href: '#watches' },
      { label: 'Tommy Hilfiger & Hugo Boss', href: '#watches' },
      { label: 'Orient, Ferrari, Hummer & Más', href: '#watches' },
    ]
  },
  { 
    label: 'Taller Propio', 
    href: '#workshop',
    hasDropdown: true,
    dropdownItems: [
      { label: 'Fabricación a Medida', href: '#workshop' },
      { label: 'Reparación de Joyas', href: '#workshop' },
      { label: 'Grabados Personalizados', href: '#workshop' },
    ]
  },
  { 
    label: 'Compramos Oro', 
    href: '#benefits',
    hasDropdown: false
  },
  { 
    label: 'Nuestra Historia', 
    href: '#history',
    hasDropdown: false
  },
];

export const leftNavItems: NavItem[] = [
  { label: 'Joyería', href: '#categories' },
  { label: 'Relojes', href: '#watches' },
  { label: 'Taller', href: '#workshop' },
];

export const navItems: NavItem[] = cuoreNavCategories;
