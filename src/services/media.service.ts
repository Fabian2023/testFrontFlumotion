import api from "../api/axios";
import type { Media } from "../interfaces/media.interface";

class MediaService {
  async getMedias(): Promise<Media[]> {
    const response = await api.get("/getmedias");

    return response.data.data;
  }
}

export default new MediaService();