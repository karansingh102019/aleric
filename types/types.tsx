export interface NavItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  hvColor:string;
}

export interface Image {
  id: number;
  url: string;
  title: string;
}

export interface CollectionItemProps {
  year: string;
  title: string;
  url:string;
  categories: string;
}