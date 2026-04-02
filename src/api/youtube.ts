import axios from 'axios';

const KEY = 'AIzaSyCBmkh9WoBV3y5pW9rPV-r6wvH5hAUs5QM';

export default axios.create({
  baseURL: 'https://www.googleapis.com/youtube/v3',
  params: {
    part: 'snippet',
    maxResults: 12,
    key: KEY,
    type: 'video'
  }
});