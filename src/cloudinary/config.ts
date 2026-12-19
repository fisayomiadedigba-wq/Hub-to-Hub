import { v2 as cloudinary } from 'cloudinary'

// Cloudinary configuration
cloudinary.config({
  cloud_name: 'y3kubg84',
  api_key: '249328678764149',
  api_secret: 'YOUR_API_SECRET', // Get this from Cloudinary Dashboard
  upload_preset: 'Hub to hub',
  secure: true
})

export default cloudinary

export const CLOUDINARY_UPLOAD_PRESET = 'Hub to hub'
export const CLOUDINARY_CLOUD_NAME = 'y3kubg84'
