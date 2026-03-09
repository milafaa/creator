import type { CreatorProps } from "../../types/creator";

export default function Creator ({
  creator,
  onSelectedCreator,
  selectedCreator
}: CreatorProps) {
  const isActive = selectedCreator?.mal_id == creator.mal_id;
  return (
    <li
      className={`creator-card ${isActive ? "active" : ""}`}
      onClick={() => onSelectedCreator(creator.mal_id)}
    >
      <img src={creator.image} alt={`${creator.title} cover`} />

      <div className="creator-info">
        <h4>{creator.title}</h4>
        <p>{creator.year}</p>
      </div>
    </li>
  );
}