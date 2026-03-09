import type { NumResultProps } from "../../types/creator";

export default function NumResult ({
  filteredCreators,
}: NumResultProps) {
  return (
    <p className="search-result">
              Found <strong>{filteredCreators.length}</strong> results
            </p>
  );
}