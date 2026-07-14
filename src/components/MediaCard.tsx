import { Play } from "lucide-react";
import type { Media } from "../interfaces/media.interface";

interface MediaCardProps {
  media: Media;
  selected: boolean;
  onClick: () => void;
}

const MediaCard = ({ media, selected, onClick }: MediaCardProps) => {
  return (
    <div
      onClick={onClick}
      className={`
        cursor-pointer
        rounded-lg
        overflow-hidden
        border-2
        transition-all
        hover:shadow-lg
        ${selected ? "border-red-900 shadow-lg" : "border-gray-500"}
      `}
    >
      <img
        src={media.thumbnail.thumbnailroute}
        alt={media.title}
        className="w-full h-48 object-cover"
      />

      <div className="p-3">
        <div className="p-3 flex items-center gap-2">
          <Play size={18} className="text-red-500 fill-red-500" />
          <h3 className="font-semibold text-white">{media.title}</h3>
        </div>
      </div>
    </div>
  );
};

export default MediaCard;
