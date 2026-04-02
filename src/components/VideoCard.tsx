

interface Props {
  video: any;
  onSelect: (video: any) => void;
}

const VideoCard = ({ video, onSelect }: Props) => {
  
  const videoId = video?.id?.videoId || video?.id;

  if (!videoId) return null;

  return (
    <div
      onClick={() => onSelect(video)}
      className="cursor-pointer group"
    >
      <div className="overflow-hidden rounded-xl">
        <img
          src={video.snippet.thumbnails.medium.url}
          className="w-full group-hover:scale-105 transition duration-300"
        />
      </div>

    
      <div className="flex mt-3 gap-3">
        
        <div className="w-9 h-9 bg-white rounded-full"></div>

        <div>
          <h3 className="text-sm font-semibold line-clamp-2">
            {video.snippet.title}
          </h3>

          <p className="text-sm text-gray-500">
            {video.snippet.channelTitle}
          </p>

          <p className="text-xs text-gray-400">
            2m views • 1 day ago
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;