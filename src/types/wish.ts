export type OrnamentId =
  | 'bauble'
  | 'emerald'
  | 'star'
  | 'bell'
  | 'snowflake'
  | 'gingerbread'
  | 'heart'
  | 'candy'
  | 'stocking';

export type WishCategory = 'great-learning' | 'personal';

export interface Wish {
  id: number;
  name: string;
  team: string;
  category: WishCategory;
  categoryLabel: string;
  ornament: OrnamentId;
  px: number;
  py: number;
  pz: number;
  likes: number;
  liked: boolean;
  date: string;
  text: string;
}

export interface OrnamentDef {
  id: OrnamentId;
  name: string;
  desc: string;
  color: number;
  icon: string;
  badgeClass: string;
}
