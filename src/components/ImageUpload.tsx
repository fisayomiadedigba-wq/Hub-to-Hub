import { useState, useRef } from 'react'
import { uploadImage, type UploadResult } from '../cloudinary/upload'

interface ImageUploadProps {
  onUpload: (result: UploadResult) => void
  onError?: (error: string) => void
  folder?: string
  accept?: string
  maxSize?: number // in bytes
  className?: string
  buttonText?: string
  showPreview?: boolean
}

export default function ImageUpload({
  onUpload,
  onError,
  folder = 'h2h-uploads',
  accept = 'image/*',
  maxSize = 5 * 1024 * 1024, // 5MB default
  className = '',
  buttonText = 'Upload Image',
  showPreview = true
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file size
    if (file.size > maxSize) {
      const maxSizeMB = (maxSize / (1024 * 1024)).toFixed(1)
      onError?.(`File size exceeds ${maxSizeMB}MB limit`)
      return
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      onError?.('Please select an image file')
      return
    }

    // Show preview
    if (showPreview) {
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(file)
    }

    setIsUploading(true)

    try {
      const result = await uploadImage(file, { folder })
      onUpload(result)
      setPreview(result.secureUrl)
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'Upload failed')
      setPreview(null)
    } finally {
      setIsUploading(false)
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemove = () => {
    setPreview(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className={className}>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />

      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-48 object-cover rounded-lg"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
            type="button"
            disabled={isUploading}
          >
            ✕
          </button>
        </div>
      ) : (
        <button
          onClick={handleButtonClick}
          disabled={isUploading}
          type="button"
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isUploading ? (
            <div className="flex items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600" />
              <span>Uploading...</span>
            </div>
          ) : (
            <div>
              <svg
                className="mx-auto h-12 w-12 text-gray-400"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 48 48"
                aria-hidden="true"
              >
                <path
                  d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-1 text-sm text-gray-600">{buttonText}</p>
              <p className="text-xs text-gray-400 mt-1">Max size: {(maxSize / (1024 * 1024)).toFixed(1)}MB</p>
            </div>
          )}
        </button>
      )}
    </div>
  )
}
