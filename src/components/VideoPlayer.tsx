import type { Media } from "../interfaces/media.interface";

interface Props {
  media: Media | null;
}

const VideoPlayer = ({ media }: Props) => {
  if (!media) return null;

 const playerUrl =
  `https://cdnapi.codev8.net/cms-player/default.iframe?injectSrc=${media.mediaroute}`;
  console.log("playerUrl:", playerUrl);

  return (
    <section className="mb-10 flex flex-col items-center">

  <iframe
    title={media.title}
    src={playerUrl}
    className="w-full max-w-3xl aspect-video rounded-xl shadow-lg"
    allowFullScreen
  />

  <div className="w-full max-w-3xl">
    <h2 className="text-2xl font-bold mt-4">
      {media.title}
    </h2>

    <p className="text-gray-600 mt-2">
      {media.description}
    </p>
  </div>

</section>
  );
};

export default VideoPlayer;