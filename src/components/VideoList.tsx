import { useEffect, useRef } from "react"
import VideoCard from "./VideoCard"
import type { Video } from "../types/video"

interface Props {
  videos: Video[]
  onSelect: (video: Video) => void
  loading: boolean
  loadMore: () => void   // 👈 thêm
}

const VideoList = ({ videos, onSelect, loading, loadMore }: Props) => {
  const loaderRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !loading) {
          loadMore() // 👈 gọi load thêm
        }
      },
      {
        root: null,
        threshold: 1,
      }
    )

    if (loaderRef.current) observer.observe(loaderRef.current)

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current)
    }
  }, [loading, loadMore])

  return (
    <div className="w-full">
      
  
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-6 py-4">
        
        {videos.map((video) => {
          if (!video?.id?.videoId) return null

          return (
            <VideoCard
              key={video.id.videoId}
              video={video}
              onSelect={onSelect}
            />
          )
        })}

        
        {loading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="bg-gray-300 h-40 rounded-xl"></div>

              <div className="flex mt-3 gap-3">
                <div className="w-9 h-9 bg-gray-300 rounded-full"></div>

                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-gray-300 w-3/4"></div>
                  <div className="h-3 bg-gray-300 w-1/2"></div>
                </div>
              </div>
            </div>
          ))}
      </div>

      
      <div
        ref={loaderRef}
        className="h-16 flex items-center justify-center"
      >
        {loading && <p className="text-gray-500">Loading...</p>}
      </div>

      {/* empty */}
      {!loading && videos.length === 0 && (
        <p className="text-center text-gray-500">
          Không tìm thấy video 😢
        </p>
      )}
    </div>
  )
}

export default VideoList