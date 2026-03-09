export type Creator = {
  mal_id: number;
  title: string;
  year: number;
  image: string;
  score: number;
  synopsis: string;
  platforms?: {
    youtube?: string;
    tiktok?: string;
    instagram?: string;
  }
};

export type NavbarProps = {
  children: React.ReactNode;
};

export type SearchProps = {
  children: React.ReactNode;
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
};

export type NumResultProps = {
  filteredCreators: Creator[];
};

export type MainProps = {
  children: React.ReactNode;
};

export type BoxProps = {
  children: React.ReactNode;
  isOpen: boolean;
  onToggle: () => void;
};

export type CreatorListProps = {
  filteredCreators: Creator[];
  onSelectedCreator: (id: number) => void;
  selectedCreator: Creator | null;
};

export type CreatorProps = {
  creator: Creator;
  onSelectedCreator: (id: number) => void;
  selectedCreator: Creator | null;
};

export type CreatorDetailProps = {
  selectedCreator: Creator;
};