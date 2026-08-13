/**
 * Motion Detection Engine para PPA Dashboard
 * Detecta movimento em stream de câmera via Canvas
 */

class MotionDetector {
  constructor(canvasElement, threshold = 25) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.threshold = threshold;
    this.previousFrame = null;
    this.isMonitoring = false;
    this.motionCallback = null;
  }

  /**
   * Inicia monitoramento de movimento
   */
  startMonitoring(stream, onMotion) {
    this.motionCallback = onMotion;
    this.isMonitoring = true;

    const video = document.createElement('video');
    video.srcObject = stream;
    video.play();

    this.monitorLoop(video);
  }

  /**
   * Loop de monitoramento
   */
  monitorLoop(video) {
    if (!this.isMonitoring) return;

    requestAnimationFrame(() => this.monitorLoop(video));

    // Draw frame para análise
    this.ctx.drawImage(video, 0, 0, this.canvas.width, this.canvas.height);

    const imageData = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    const data = imageData.data;

    // Se é a primeira frame, armazene e retorne
    if (!this.previousFrame) {
      this.previousFrame = new Uint8ClampedArray(data);
      return;
    }

    // Calcule diferença de pixels
    let motionPixels = 0;
    const pixelCount = data.length / 4;

    for (let i = 0; i < pixelCount; i++) {
      const idx = i * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const prevR = this.previousFrame[idx];
      const prevG = this.previousFrame[idx + 1];
      const prevB = this.previousFrame[idx + 2];

      const diff = Math.abs(r - prevR) + Math.abs(g - prevG) + Math.abs(b - prevB);

      if (diff > this.threshold) {
        motionPixels++;
      }
    }

    // Calcule percentual de movimento
    const motionPercentage = (motionPixels / pixelCount) * 100;

    // Se movimento significativo detectado
    if (motionPercentage > 5) {
      if (this.motionCallback) {
        this.motionCallback({
          detected: true,
          percentage: motionPercentage,
          timestamp: new Date(),
          frameData: imageData
        });
      }
    }

    // Atualize frame anterior
    this.previousFrame = new Uint8ClampedArray(data);
  }

  /**
   * Para o monitoramento
   */
  stopMonitoring() {
    this.isMonitoring = false;
    this.previousFrame = null;
  }

  /**
   * Extrai frame atual como blob para upload
   */
  captureFrame() {
    return new Promise((resolve) => {
      this.canvas.toBlob((blob) => {
        resolve(blob);
      }, 'image/jpeg', 0.8);
    });
  }

  /**
   * Ajusta sensibilidade (threshold)
   */
  setSensitivity(value) {
    // value: 1-100 (baixo-alto)
    this.threshold = Math.max(5, Math.min(100, 100 - value));
  }
}

/**
 * Camera Stream Manager
 * Gerencia acesso à câmera do navegador
 */
class CameraStreamManager {
  constructor() {
    this.streams = {};
    this.constraints = {
      video: {
        width: { ideal: 640 },
        height: { ideal: 480 },
        facingMode: 'environment'
      },
      audio: false
    };
  }

  /**
   * Acessa câmera do navegador
   */
  async getStream(cameraId) {
    if (this.streams[cameraId]) {
      return this.streams[cameraId];
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia(this.constraints);
      this.streams[cameraId] = stream;
      return stream;
    } catch (error) {
      console.error('Erro ao acessar câmera:', error);
      throw error;
    }
  }

  /**
   * Para stream
   */
  stopStream(cameraId) {
    if (this.streams[cameraId]) {
      this.streams[cameraId].getTracks().forEach(track => track.stop());
      delete this.streams[cameraId];
    }
  }

  /**
   * Para todas as câmeras
   */
  stopAllStreams() {
    Object.keys(this.streams).forEach(cameraId => {
      this.stopStream(cameraId);
    });
  }
}

/**
 * Image Capture Manager
 * Gerencia captura e upload de imagens para Supabase
 */
class ImageCaptureManager {
  constructor(supabaseClient) {
    this.supabase = supabaseClient;
    this.uploadQueue = [];
    this.isUploading = false;
  }

  /**
   * Enfilera captura para upload
   */
  async captureAndQueue(cameraId, blob, metadata = {}) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${timestamp}_motion.jpg`;

    this.uploadQueue.push({
      cameraId,
      blob,
      filename,
      metadata,
      captureTime: new Date()
    });

    // Processa fila se não está upload
    if (!this.isUploading) {
      this.processQueue();
    }
  }

  /**
   * Processa fila de uploads
   */
  async processQueue() {
    if (this.isUploading || this.uploadQueue.length === 0) return;

    this.isUploading = true;

    while (this.uploadQueue.length > 0) {
      const item = this.uploadQueue.shift();

      try {
        await this.uploadImage(item);
      } catch (error) {
        console.error('Erro ao upload:', error);
        // Re-adiciona à fila se erro
        this.uploadQueue.unshift(item);
        break;
      }
    }

    this.isUploading = false;
  }

  /**
   * Upload de imagem para Supabase Storage
   */
  async uploadImage(item) {
    const { cameraId, blob, filename, metadata, captureTime } = item;
    const userId = metadata.userId;

    const path = `${userId}/${cameraId}/${filename}`;

    // Upload para storage
    const { error: uploadError } = await this.supabase.storage
      .from('camera-images')
      .upload(path, blob, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;

    // Registre no banco de dados
    const { error: dbError } = await this.supabase
      .from('camera_captures')
      .insert([{
        camera_id: cameraId,
        user_id: userId,
        capture_time: captureTime,
        motion_detected: true,
        image_path: path,
        file_size_bytes: blob.size,
        metadata: metadata
      }]);

    if (dbError) throw dbError;

    return path;
  }

  /**
   * Retorna tamanho da fila
   */
  getQueueSize() {
    return this.uploadQueue.length;
  }
}

/**
 * Network Camera Detector
 * Detecta câmeras IP na rede local
 */
class NetworkCameraDetector {
  constructor() {
    this.networkRange = '192.168.1.0/24';
    this.timeoutMs = 250;
    this.foundCameras = [];
  }

  /**
   * Escaneia rede por câmeras
   */
  async scanNetwork(rangeOrGateway = null) {
    const range = rangeOrGateway || this.networkRange;
    const ips = this.buildCandidateIps(range);

    console.log(`Escaneando ${ips.length} IPs na rede...`);

    const results = [];

    // Paralelize scan (máx 10 simultâneos)
    const chunkSize = 10;
    for (let i = 0; i < ips.length; i += chunkSize) {
      const chunk = ips.slice(i, i + chunkSize);
      const chunkResults = await Promise.all(
        chunk.map(ip => this.checkIp(ip))
      );
      results.push(...chunkResults.filter(Boolean));
    }

    this.foundCameras = results;
    return results;
  }

  /**
   * Verifica se IP contém câmera
   */
  async checkIp(ip) {
    try {
      const response = await fetch(`http://${ip}:80`, {
        method: 'HEAD',
        mode: 'no-cors',
        timeout: this.timeoutMs
      });

      return { ip, online: true };
    } catch {
      return null;
    }
  }

  /**
   * Constrói lista de candidatos de IP
   */
  buildCandidateIps(range) {
    if (!range || !range.includes('/')) return [];

    const [base, prefix] = range.split('/');
    if (!base || !prefix) return [];

    const parts = base.split('.');
    if (parts.length !== 4) return [];

    const networkPart = parts.slice(0, 3).join('.');
    const results = [];

    for (let i = 1; i <= 254; i++) {
      results.push(`${networkPart}.${i}`);
    }

    return results;
  }

  /**
   * Retorna câmeras encontradas
   */
  getFoundCameras() {
    return this.foundCameras;
  }
}

// Export para uso global
if (typeof window !== 'undefined') {
  window.MotionDetector = MotionDetector;
  window.CameraStreamManager = CameraStreamManager;
  window.ImageCaptureManager = ImageCaptureManager;
  window.NetworkCameraDetector = NetworkCameraDetector;
}

// Export para Node.js/modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    MotionDetector,
    CameraStreamManager,
    ImageCaptureManager,
    NetworkCameraDetector
  };
}
