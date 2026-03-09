import Creator from "./Creator";
import type { CreatorListProps } from "../../types/creator";

export default function CreatorList ({
  filteredCreators,
  onSelectedCreator,
  selectedCreator
}: CreatorListProps) {
  return (
    <ul className="list list-creator">
      {filteredCreators.map((creator) => (
          <Creator
          key={creator.mal_id}
          creator={creator}
          onSelectedCreator={onSelectedCreator}
          selectedCreator={selectedCreator}
          />
        ))}
    </ul>
  )
}