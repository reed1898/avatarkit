/**
 * api.ts - API Client for AvatarKit Service
 */
import axios, { AxiosInstance, AxiosResponse } from 'axios';
import FormData from 'form-data';
import {
  ApiConfig,
  AvatarConfig,
  AvatarCreateOptions,
  ImageGenerationOptions,
  ImageGenerationResult,
  SceneGenerationOptions,
  VoiceSynthesisOptions,
  VoiceCloneOptions,
  Voice,
  QuotaInfo,
  QuotaUsage,
} from './types';

export class AvatarKitApi {
  private client: AxiosInstance;
  private config: ApiConfig;

  constructor(config: ApiConfig) {
    this.config = {
      baseUrl: 'https://api.avatarkit.com/v1',
      timeout: 30000,
      ...config,
    };

    this.client = axios.create({
      baseURL: this.config.baseUrl,
      timeout: this.config.timeout,
      headers: {
        'Authorization': `Bearer ${this.config.apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    // Response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 429) {
          throw new Error('QUOTA_EXCEEDED: API quota exceeded. Please upgrade your plan.');
        }
        if (error.response?.status === 401) {
          throw new Error('UNAUTHORIZED: Invalid API key.');
        }
        throw error;
      }
    );
  }

  // ==================== Avatar API ====================

  async createAvatar(options: AvatarCreateOptions): Promise<AvatarConfig> {
    const response: AxiosResponse<AvatarConfig> = await this.client.post('/avatar/create', options);
    return response.data;
  }

  async getAvatar(id: string): Promise<AvatarConfig> {
    const response: AxiosResponse<AvatarConfig> = await this.client.get(`/avatar/${id}`);
    return response.data;
  }

  async updateAvatar(id: string, options: Partial<AvatarConfig>): Promise<AvatarConfig> {
    const response: AxiosResponse<AvatarConfig> = await this.client.put(`/avatar/${id}`, options);
    return response.data;
  }

  async deleteAvatar(id: string): Promise<void> {
    await this.client.delete(`/avatar/${id}`);
  }

  // ==================== Image API ====================

  async generateImage(options: ImageGenerationOptions): Promise<ImageGenerationResult> {
    const response: AxiosResponse<ImageGenerationResult> = await this.client.post('/image/generate', options);
    return response.data;
  }

  async generateScene(options: SceneGenerationOptions): Promise<ImageGenerationResult> {
    const response: AxiosResponse<ImageGenerationResult> = await this.client.post('/image/scene', options);
    return response.data;
  }

  async getImageStatus(id: string): Promise<ImageGenerationResult> {
    const response: AxiosResponse<ImageGenerationResult> = await this.client.get(`/image/${id}/status`);
    return response.data;
  }

  async waitForImage(id: string, maxAttempts = 60, intervalMs = 2000): Promise<ImageGenerationResult> {
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      const result = await this.getImageStatus(id);
      
      if (result.status === 'completed') {
        return result;
      }
      
      if (result.status === 'failed') {
        throw new Error(`Image generation failed: ${result.error || 'Unknown error'}`);
      }

      await this.sleep(intervalMs);
    }

    throw new Error('Image generation timeout');
  }

  // ==================== Voice API ====================

  async synthesizeVoice(options: VoiceSynthesisOptions): Promise<Buffer> {
    const response = await this.client.post('/voice/synthesize', options, {
      responseType: 'arraybuffer',
    });
    return Buffer.from(response.data);
  }

  async cloneVoice(options: VoiceCloneOptions): Promise<Voice> {
    const formData = new FormData();
    
    if (typeof options.audioData === 'string') {
      // Base64 string
      formData.append('audio', Buffer.from(options.audioData, 'base64'), {
        filename: 'voice.mp3',
        contentType: 'audio/mpeg',
      });
    } else {
      // Buffer
      formData.append('audio', options.audioData, {
        filename: 'voice.mp3',
        contentType: 'audio/mpeg',
      });
    }
    
    formData.append('name', options.name);
    if (options.description) {
      formData.append('description', options.description);
    }

    const response: AxiosResponse<Voice> = await this.client.post('/voice/clone', formData, {
      headers: formData.getHeaders(),
    });

    return response.data;
  }

  async listVoices(): Promise<Voice[]> {
    const response: AxiosResponse<Voice[]> = await this.client.get('/voice/list');
    return response.data;
  }

  // ==================== Quota API ====================

  async getQuota(): Promise<QuotaInfo> {
    const response: AxiosResponse<QuotaInfo> = await this.client.get('/quota');
    return response.data;
  }

  async getQuotaUsage(): Promise<QuotaUsage> {
    const response: AxiosResponse<QuotaUsage> = await this.client.get('/quota/usage');
    return response.data;
  }

  // ==================== Utility ====================

  private sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export default AvatarKitApi;
