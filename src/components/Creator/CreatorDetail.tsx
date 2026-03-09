import type { CreatorDetailProps } from "../../types/creator";

export default function CreatorDetail ({
  selectedCreator
}: CreatorDetailProps) {
  return (
    <div className="details">
        <header>
            <img
              src={selectedCreator.image}
              alt={`${selectedCreator.title} cover`}
            />
            <div className="details-overview">
              <h2>{selectedCreator.title}</h2>
              <p>
                {selectedCreator.year} &bull; {selectedCreator.score}
              </p>
            </div>
        </header>
        <section>
              <p>
                <em>{selectedCreator.synopsis}</em>
              </p>
            <div className="info-card">
              <h4>Platform</h4>
            <div className="platform-links">
              {selectedCreator.platforms?.youtube && (
                <a
                href={selectedCreator.platforms.youtube}
                target="_blank"
                rel="noreferrer"
                >
                  YouTube
                </a>
              )}
              {selectedCreator.platforms?.tiktok && (
                <a
                href={selectedCreator.platforms.tiktok}
                target="_blank"
                rel="noreferrer"
                >
                  TikTok
                </a>
              )}
              {selectedCreator.platforms?.instagram && (
                <a
                href={selectedCreator.platforms.instagram}
                target="_blank"
                rel="noreferrer"
                >
                  Instagram
                </a>
              )}
            </div>
            </div>
        </section>
    </div>
  )
}