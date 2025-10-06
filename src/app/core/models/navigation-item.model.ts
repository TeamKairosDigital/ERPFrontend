export interface NavItem {
  label: string;
  route?: string;
  icon?: string;
  badge?: string | number;
  badgeClass?: string;
  children?: NavItem[];
  exact?: boolean;
  roles?: string[];            // allowed roles (any match)
  claims?: string[];           // required claims/permissions (all must exist)
  hideWhen?: (ctx: UserContext) => boolean; // optional predicate
}

export interface NavSection {
  label?: string;
  items: NavItem[];
}

export interface UserContext {
  roles: string[];
  claims: string[];
}
