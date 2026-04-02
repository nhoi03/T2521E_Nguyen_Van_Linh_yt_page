interface Video {
  id: { videoId: string };
  snippet: {
    title: string;
  };
}

interface Props {
  video: Video | null;
  onClose: () => void;
}

const VideoModal = ({ video, onClose }: Props) => {
  if (!video) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center">
      <div className="bg-white max-w-3xl w-full relative">
        <button onClick={onClose} className="absolute top-2 right-2">
          ❌
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${video.id.videoId}`}
          className="w-full h-[400px]"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default VideoModal;