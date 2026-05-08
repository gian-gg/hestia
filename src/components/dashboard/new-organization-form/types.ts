export type ImageItem = {
  id: string;
  file: File;
  url: string;
};

export function newImage(file: File): ImageItem {
  return {
    id: `img-${Math.random().toString(36).slice(2, 9)}`,
    file,
    url: URL.createObjectURL(file),
  };
}

export type OrganizationFormPayload = {
  name: string;
  bio: string;
  website: string;
  facebook: string;
  twitterX: string;
  instagram: string;
  hasIcon: boolean;
  hasBanner: boolean;
};
