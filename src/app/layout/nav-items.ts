/** One entry in the side navigation. Add a feature: add a route + an item here. */
export interface NavItem {
  /** Router path, must match a route in app.routes.ts. */
  path: string;
  label: string;
  /** Short glyph shown when the nav is collapsed. */
  icon: string;
  /** Tooltip / secondary line. */
  hint: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    path: 'squares',
    label: 'Squares',
    icon: 'x²',
    hint: 'Learn the list, then quiz yourself',
  },
  {
    path: 'cubes',
    label: 'Cubes',
    icon: 'x³',
    hint: 'Learn the list, then quiz yourself',
  },
  {
    path: 'fractions',
    label: 'Fractions',
    icon: '%',
    hint: 'Fraction to percentage recall',
  },
];
