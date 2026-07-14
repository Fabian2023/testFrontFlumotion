import { useEffect, useState } from "react";
import type { Media } from "../interfaces/media.interface";
import mediaService from "../services/media.service";
import VideoPlayer from "../components/VideoPlayer";
import MediaGrid from "../components/MediaGrid";
import { Clapperboard } from "lucide-react";

const Home = () => {
  const [medias, setMedias] = useState<Media[]>([]);
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);

  useEffect(() => {
    const loadMedias = async () => {
      try {
        const data = await mediaService.getMedias();

        console.log("📦 Medias recibidas del servicio:", data);

        setMedias(data);

        if (data.length > 0) {
          console.log("🎬 Video seleccionado:", data[0]);
          setSelectedMedia(data[0]);
        }
      } catch (error) {
        console.error("❌ Error cargando medias:", error);
      }
    };

    loadMedias();
  }, []);
  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <div className="max-w-7xl mx-auto px-8 py-10">
        <div className="flex items-center gap-3 mb-10">
          <Clapperboard size={34} className="text-red-600" />

          <h1 className="text-2xl font-bold tracking-wide">
            Flumotion VideoTest
          </h1>
        </div>

        <VideoPlayer media={selectedMedia} />

        <MediaGrid
          medias={medias}
          selectedMedia={selectedMedia}
          onSelect={setSelectedMedia}
        />
      </div>
    </div>
  );
};

export default Home;
