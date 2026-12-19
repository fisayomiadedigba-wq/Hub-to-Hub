import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from './config'

export interface UploadResult {
  publicId: string
  url: string
  secureUrl: string
  format: string
  width: number
  height: number
  bytes: number
}

export async function uploadImage(file: File, options?: {
  folder?: string
  transformation?: string
}): Promise<UploadResult> {
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET)
  
  if (options?.folder) {
    formData.append('folder', options.folder)
  }
  
  if (options?.transformation) {
    formData.append('transformation', options.transformation)
  }

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
    {
      method: 'POST',
      body: formData
    }
  )

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error.error?.message || 'Upload failed')
  }

  const data = await response.json()
  
  return {
    publicId: data.public_id,
    url: data.url,
    secureUrl: data.secure_url,
    format: data.format,
    width: data.width,
    height: data.height,
    bytes: data.bytes
  }
}

export async function uploadMultipleImages(files: File[], options?: {
  folder?: string
  transformation?: string
}): Promise<UploadResult[]> {
  const uploadPromises = files.map(file => uploadImage(file, options))
  return Promise.all(uploadPromises)
}

export async function deleteImage(publicId: string): Promise<void> {
  // Note: This requires server-side API with API secret
  // For client-side deletion, you'll need to create a Cloud Function
  throw new Error('Client-side deletion requires API secret. Use Cloud Function instead.')
}

export function getOptimizedImageUrl(publicId: string, options?: {
  width?: number
  height?: number
  quality?: number
  format?: string
}): string {
  const transformations = []
  
  if (options?.width) transformations.push(`w_${options.width}`)
  if (options?.height) transformations.push(`h_${options.height}`)
  if (options?.quality) transformations.push(`q_${options.quality}`)
  if (options?.format) transformations.push(`f_${options.format}`)
  
  const transformationString = transformations.join(',')
  
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformationString ? transformationString + '/' : ''}${publicId}`
}

export function getThumbnailUrl(publicId: string, size: number = 200): string {
  return getOptimizedImageUrl(publicId, {
    width: size,
    height: size,
    quality: 80,
    format: 'auto'
  })
}
