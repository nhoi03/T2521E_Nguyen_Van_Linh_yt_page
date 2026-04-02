import { useEffect, useState } from "react"
import youtube from "../api/youtube"
import type { Video } from "../types/video"

const useVideos = () => {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(false)
  const [nextPageToken, setNextPageToken] = useState<string | null>(null)
  const [query, setQuery] = useState("trending")

  // 🔍 SEARCH (reset list)
  const search = async (q: string) => {
    setLoading(true)
    setQuery(q)

    try {
      const res = await youtube.get("/search", {
        params: {
          part: "snippet",
          maxResults: 20,
          q,
          type: "video",
        },
      })

      setVideos(res.data.items)
      setNextPageToken(res.data.nextPageToken) // 👈 quan trọng
    } catch (err) {
      console.error(err)
    }

    setLoading(false)
  }

  // 🔥 LOAD MORE
  const loadMore = async () => {
    if (!nextPageToken || loading) return

    setLoading(true)

    try {
      const res = await youtube.get("/search", {
        params: {
          part: "snippet",
          maxResults: 20,
          q: query,
          type: "video",
          pageToken: nextPageToken, // 👈 key chính
        },
      })

      setVideos((prev) => [...prev, ...res.data.items]) // 👈 nối data
      setNextPageToken(res.data.nextPageToken)
    } catch (err) {
      console.error(err)
    }

    setLoading(false)
  }

  // load lần đầu
  useEffect(() => {
    search("trending")
  }, [])

  return {
    videos,
    loading,
    search,
    loadMore, // 👈 thêm
  }
}

export default useVideos