export interface SubItem {
  title: string;
  href: string;
}

export type Sidebar = {
  id: string,
  href: string,
  title: string,
  icon: React.ElementType,
  subItems?: SubItem[], 
}

