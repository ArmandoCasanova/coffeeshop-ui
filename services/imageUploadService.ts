// Service for uploading images to Cloudinary
import axios from 'axios';

// Cloudinary configuration - Free tier
// You should create a Cloudinary account at https://cloudinary.com/
// And set your cloud_name, upload_preset in your env or directly here
const CLOUDINARY_CLOUD_NAME = 'dsi1vxgul'; // Replace with your cloud name
const CLOUDINARY_UPLOAD_PRESET = 'coffeeshop_unsigned'; // Create unsigned preset in Cloudinary dashboard
const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`;

export interface ImageUploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
}

export class ImageUploadService {
  /**
   * Upload an image to Cloudinary
   * @param uri - Local file URI from image picker
   * @param folder - Optional folder in Cloudinary (e.g., 'products', 'categories')
   * @returns Promise with the uploaded image URL and metadata
   */
  static async uploadImage(
    uri: string,
    folder: string = 'coffeeshop'
  ): Promise<ImageUploadResult> {
    try {
      const formData = new FormData();
      
      const filename = uri.split('/').pop() || 'image.jpg';
      const match = /\.(\w+)$/.exec(filename);
      const type = match ? `image/${match[1]}` : 'image/jpeg';

      formData.append('file', {
        uri,
        type,
        name: filename,
      } as any);

      formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);
      
      formData.append('folder', folder);

      const response = await axios.post(CLOUDINARY_URL, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 seconds timeout
      });

      return {
        url: response.data.secure_url,
        publicId: response.data.public_id,
        width: response.data.width,
        height: response.data.height,
      };
    } catch (error: any) {
      console.error('Error uploading image to Cloudinary:', error);
      throw new Error(
        error.response?.data?.error?.message || 
        'No se pudo subir la imagen. Por favor, intenta de nuevo.'
      );
    }
  }

  /**
   * Delete an image from Cloudinary (requires backend implementation)
   * For unsigned uploads, deletion must be done from backend with API secret
   * @param publicId - The public ID of the image to delete
   */
  static async deleteImage(publicId: string): Promise<void> {
    // implementar luego el eliminar imagenes
  }
}
