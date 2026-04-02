import Header from './components/Header';
import Sidebar from './components/Sidebar';
import VideoList from './components/VideoList';
import VideoModal from './components/VideoModal';
import useVideos from './hooks/useVideos';
import { useState } from 'react';
import type { Video } from "./types/video";

function App() {
  const { videos, loading, search, loadMore } = useVideos();
  const [selected, setSelected] = useState<Video | null>(null);

  return (
    <div className="bg-white min-h-screen">
      <Header onSearch={search} />

      <div className="flex">
        <Sidebar />

        <div className="ml-60 pt-2 p-4">
          <VideoList
            videos={videos}
            loading={loading}
            onSelect={setSelected}
            loadMore={loadMore}
          />
        </div>
      </div>

      <VideoModal
        video={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

export default App;