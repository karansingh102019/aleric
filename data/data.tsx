import { CollectionItemProps, Image, NavItem } from "@/types/types";

export const navItems: NavItem[] = [
  {
    icon: (
      <svg
        width="17"
        height="15"
        viewBox="0 0 17 15"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.25 13.75H4.75C2.5 13.75 1 12.625 1 10V4.75C1 2.125 2.5 1 4.75 1H12.25C14.5 1 16 2.125 16 4.75V10C16 12.625 14.5 13.75 12.25 13.75Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.25 5.12488L9.9025 6.99988C9.13 7.61488 7.8625 7.61488 7.09 6.99988L4.75 5.12488"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "Email",
    href: "#",
    hvColor: "hover:border-[#EA4335] hover:bg-[#EA4335]",
  },
  {
    icon: (
      <svg
        width="18"
        height="17"
        viewBox="0 0 18 17"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M2.50589 12.2494C4.57662 15.836 9.16278 17.0648 12.7494 14.9941C14.2113 14.15 15.2816 12.888 15.8962 11.4461C16.7895 9.35066 16.7208 6.87526 15.4941 4.75063C14.2674 2.62599 12.1581 1.32872 9.89669 1.05462C8.34063 0.866 6.71259 1.16183 5.25063 2.00589C1.66403 4.07662 0.435172 8.66278 2.50589 12.2494Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M12.712 14.9291C12.712 14.9291 12.0079 9.98655 10.5004 7.37547C8.99289 4.76439 5.28862 2.07143 5.28862 2.07143M5.68375 15.1123C6.79479 11.7605 12.3392 8.04512 16.3967 8.93525M12.3103 1.90808C11.1945 5.22332 5.75659 8.88441 1.71808 8.08903"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    label: "Behance",
    href: "#",
    hvColor: "hover:border-[#EA4C89] hover:bg-[#EA4C89]",
  },
  {
    icon: (
      <svg
        width="17"
        height="11"
        viewBox="0 0 17 11"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="stroke-white" // optional Tailwind styling
      >
        <path
          d="M1 5.50008H6.25009C7.52511 5.50008 8.50013 6.47509 8.50013 7.75012C8.50013 9.02514 7.52511 10.0002 6.25009 10.0002H1.75001C1.30001 10.0002 1 9.70015 1 9.25014V1.75001C1 1.30001 1.30001 1 1.75001 1H5.50008C6.7751 1 7.75012 1.97502 7.75012 3.25004C7.75012 4.52506 6.7751 5.50008 5.50008 5.50008H1Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
        />
        <path
          d="M9.99988 7.00005H16C15.35002 14.65 14.65 12.9999 11.3499 12.9999 9.99988 5.35002 9.99988 7.00005Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.1249 2.125H11.8749"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    label: "YouTube",
    href: "#",
    hvColor: "hover:border-[#1769FF] hover:bg-[#1769FF]",
  },
  {
    icon: (
      <svg
        width="18"
        height="14"
        viewBox="0 0 18 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`text-white`}
      >
        <path
          d="M12.75 13H5.25C3 13 1.5 11.5 1.5 9.25V4.75C1.5 2.5 3 1 5.25 1H12.75C15 1 16.5 2.5 16.5 4.75V9.25C16.5 11.5 15 13 12.75 13Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8.70822 5.14898L10.802 6.40526C11.5558 6.90777 11.5558 7.66154 10.802 8.16405L8.70822 9.42033C7.8707 9.92285 7.20068 9.50409 7.20068 8.58281V6.07025C7.20068 4.98147 7.8707 4.64646 8.70822 5.14898Z"
          fill="currentColor"
        />
      </svg>
    ),
    label: "YouTube",
    href: "#",
    hvColor: "hover:border-[#CD201F] hover:bg-[#CD201F]",
  },
];

export const images: Image[] = [
  { id: 1, url: "/images/project.jpg", title: "Mountain Vista" },
  { id: 3, url: "/images/project-2.jpg", title: "Ocean Waves" },
  { id: 4, url: "/images/project-3.jpg", title: "Desert Dunes" },
  { id: 2, url: "/images/project-4.jpg", title: "Forest Path" },
];

export const marqueeContent = [
  "FAMILY SHOOTS",
  "EVENTS",
  "FASHION",
  "INTERIOR PHOTOGRAPHY",
  "BIRTHDAY",
  "ANNIVERSARY",
  "COMMERCIAL",
  "FAMILY SHOOTS",
  "EVENTS",
  "FASHION",
  "INTERIOR PHOTOGRAPHY",
  "BIRTHDAY",
  "ANNIVERSARY",
  "COMMERCIAL",
  "FAMILY SHOOTS",
  "EVENTS",
  "FASHION",
  "INTERIOR PHOTOGRAPHY",
  "BIRTHDAY",
  "ANNIVERSARY",
  "COMMERCIAL",
];

export const collections: CollectionItemProps[] = [
  {
    year: "2025",
    title: "Wedding",
    url: "/images/wedding.jpg",
    categories: "COLLECTIONS / DESIGN / WEDDING",
  },
  {
    year: "2025",
    title: "Event",
    url: "/images/event.jpg",
    categories: "COLLECTIONS / DESIGN / EVENT",
  },
  {
    year: "2025",
    title: "Family Shoots",
    url: "/images/family.jpg",
    categories: "COLLECTIONS / DESIGN / WEDDING",
  },
  {
    year: "2025",
    title: "Cosmetic store",
    url: "/images/cosmetic.jpg",
    categories: "COLLECTIONS / DESIGN / WEDDING",
  },
  {
    year: "2025",
    title: "Fashion",
    url: "/images/fashion.jpg",
    categories: "COLLECTIONS / DESIGN / WEDDING",
  },
];

export const menuItems = [
  { number: "01", name: "Home", href: "/" },
  { number: "02", name: "Pages", href: "/pages" },
  { number: "03", name: "Projects", href: "/projects" },
  { number: "04", name: "Blog", href: "/blog" },
  { number: "05", name: "Shop", href: "/shop" },
  { number: "06", name: "Contact", href: "/contact" },
];
