import type { Media } from "../interfaces/media.interface";
import MediaCard from "./MediaCard";

interface MediaGridProps {
  medias: Media[];
  selectedMedia: Media | null;
  onSelect: (media: Media) => void;
}

const MediaGrid = ({
  medias,
  selectedMedia,
  onSelect,
}: MediaGridProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {medias.map((media) => (
        <MediaCard
          key={media.id}
          media={media}
          selected={selectedMedia?.id === media.id}
          onClick={() => onSelect(media)}
        />
      ))}
    </div>
  );
};

export default MediaGrid;