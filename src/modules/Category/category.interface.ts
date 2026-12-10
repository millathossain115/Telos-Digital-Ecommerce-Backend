export type TCategoryFilterRequest = {
  searchTerm?: string;
  isActive?: boolean;
  isFeaturedHomepage?: boolean;
};

export type TCreateCategoryPayload = {
  name: string;
  description?: string;
  icon?: string;
  isActive?: boolean;
  isFeaturedHomepage?: boolean;
  imageUrl?: string;
};

export type TUpdateCategoryPayload = Partial<TCreateCategoryPayload> & {
  removeImage?: boolean;
};
