const BASE_URL = 'https://52ve8mm1q0ra.share.zrok.io';

export interface RegisterResponse {
  message: string;
  cuil: string;
}

export interface RecognizeResponse {
  matches: string[];
}

export interface ValidationError {
  loc: string[];
  msg: string;
  type: string;
}

export interface ErrorResponse {
  detail: ValidationError[];
}

class FaceApiService {
  private async makeRequest(
    endpoint: string, 
    method: 'POST' = 'POST', 
    body?: FormData
  ): Promise<Response> {
    const url = `${BASE_URL}${endpoint}`;
    
    console.log(`Making ${method} request to:`, url);
    
    const response = await fetch(url, {
      method,
      headers: {
        'skip_zrok_interstitial': 'true',
      },
      body,
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    return response;
  }

  async registerFace(cuil: string, imageUri: string): Promise<RegisterResponse> {
    try {
      const formData = new FormData();
      const normalizedCuil = cuil.replace(/-/g, '');
      formData.append('cuil', normalizedCuil.trim());
      
      const imageFile = {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'image.jpg',
      };
      
      formData.append('image', imageFile as any);
      
      console.log('Registering face for CUIL:', normalizedCuil);
      console.log('Image URI:', imageUri);

      const response = await this.makeRequest('/register', 'POST', formData);
      
      const responseText = await response.text();
      console.log('Raw response:', responseText);

      if (!response.ok) {
        await this.handleErrorResponse(response, responseText);
      }

      const data: RegisterResponse = JSON.parse(responseText);
      console.log('Parsed response:', data);
      
      return data;
      
    } catch (error) {
      console.error('Register face error:', error);
      throw error;
    }
  }

  async recognizeFace(cuil: string, imageUri: string): Promise<RecognizeResponse> {
    try {
      const formData = new FormData();
      const normalizedCuil = cuil.replace(/-/g, '');
      formData.append('cuil', normalizedCuil.trim());
      
      const imageFile = {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'image.jpg',
      };
      
      formData.append('image', imageFile as any);
      
      console.log('Recognizing face from image for CUIL:', normalizedCuil);

      const response = await this.makeRequest('/recognize', 'POST', formData);
      
      const responseText = await response.text();
      console.log('Raw response:', responseText);

      if (!response.ok) {
        await this.handleErrorResponse(response, responseText);
      }

      let data: RecognizeResponse;
      try {
          data = JSON.parse(responseText);
      } catch (e) {
          throw new Error('Error al analizar la respuesta JSON de la API.');
      }
      
      console.log('Parsed response:', data);
      
      return data;
      
    } catch (error) {
      console.error('Recognize face error:', error);
      throw error;
    }
  }

  private async handleErrorResponse(response: Response, responseText: string): Promise<never> {
    let errorMessage = `Error HTTP ${response.status}`;
    
    switch (response.status) {
      case 405:
        errorMessage = 'Método no permitido. Verificar endpoint y método HTTP.';
        break;
      case 422:
        try {
          const errorData: ErrorResponse = JSON.parse(responseText);
          const validationErrors = errorData.detail
            .map(err => `${err.loc.join('.')}: ${err.msg}`)
            .join('\n');
          errorMessage = `Error de validación:\n${validationErrors}`;
        } catch {
          errorMessage = `Error de validación: ${responseText}`;
        }
        break;
      case 413:
        errorMessage = 'Imagen demasiado grande. Intenta con una imagen más pequeña.';
        break;
      case 500:
        errorMessage = 'Error interno del servidor. Intenta nuevamente más tarde.';
        break;
      case 503:
        errorMessage = 'Servicio no disponible. Intenta más tarde.';
        break;
      default:
        errorMessage += `: ${responseText}`;
    }
    
    throw new Error(errorMessage);
  }

  async testConnection(): Promise<{ status: number; message: string }> {
    try {
      const response = await fetch(`${BASE_URL}/register`, {
        method: 'GET',
        headers: {
          'skip_zrok_interstitial': 'true',
        },
      });

      if (response.status === 405) {
        return {
          status: response.status,
          message: 'Conexión exitosa (405 es esperado para GET en endpoint POST)'
        };
      }

      return {
        status: response.status,
        message: `Respuesta inesperada: ${response.status}`
      };
    } catch (error: any) {
      return {
        status: 0,
        message: `Error de conexión: ${error.message}`
      };
    }
  }
}

export const faceApiService = new FaceApiService();