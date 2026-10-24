export type Slugs = {
  prevSlug: string | null | undefined;
  nextSlug: string | null | undefined;
};

export interface ClientImage {
  file: File;
  imageUrl: string | ArrayBuffer | null | undefined;
  id: string;
}

export type NavigationDropdownOption = {
  id: string;
  label: string;
  link: string;
  Icon: IconType;
  iconSize: number;
};
