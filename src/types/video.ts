export interface Video {
  id: any;
  snippet: {
    title: string;
    description?: string;
    channelTitle: string;
    thumbnails: {
      medium: {
        url: string;
      };
    };
  };
}
