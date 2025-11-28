export interface NavLink {
    name: string;
    url: string;
    hasDropdown?: boolean;
    subLinks?: NavLink[];
}
