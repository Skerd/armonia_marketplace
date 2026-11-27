import type {SelectForm} from "../../../../../core/types/shared.types";

export type ListingCategorySelectFormType = SelectForm & {
    excludeCategoryId?: string;
    /** Only top-level categories: the sections a company picks under What we provide (D196). */
    topLevel?: boolean;
    /** Only the sections the company works in (What we provide), when it picked any; every category otherwise (D196). */
    inCompanyBranches?: boolean;
};
