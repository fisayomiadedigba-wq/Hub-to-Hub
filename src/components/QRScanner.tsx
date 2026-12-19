import { useState, useRef, useEffect } from 'react'

interface QRScannerProps {
  onScan: (code: string) => void
  onClose: () => void
}

export default function QRScanner({ onScan, onClose }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(true)
  const [error, setError] = useState('')
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    let stream: MediaStream | null = null

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' } 
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
          videoRef.current.play()
        }
      } catch (err) {
        setError('Camera access denied or not available')
        setIsScanning(false)
      }
    }

    startCamera()

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [])

  const handleManualInput = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const code = formData.get('code') as string
    if (code) {
      onScan(code)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      <div className="flex items-center justify-between p-4 bg-gray-900 text-white">
        <h2 className="text-lg font-semibold">Scan QR/Barcode</h2>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-700 rounded-lg"
        >
          ✕
        </button>
      </div>

      <div className="flex-1 relative">
        {isScanning ? (
          <>
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border-4 border-emerald-500 rounded-lg relative">
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-1 h-full bg-emerald-500 animate-pulse" />
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-900 text-white">
            <div className="text-center p-6">
              {error ? (
                <>
                  <span className="text-4xl mb-4 block">📷</span>
                  <p className="text-red-400 mb-4">{error}</p>
                </>
              ) : (
                <>
                  <span className="text-4xl mb-4 block">📷</span>
                  <p className="mb-4">Camera not available</p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-gray-900">
        <p className="text-gray-400 text-sm text-center mb-4">
          Or enter parcel code manually
        </p>
        <form onSubmit={handleManualInput} className="flex gap-2">
          <input
            name="code"
            type="text"
            placeholder="H2H-XXXX"
            className="flex-1 px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            autoFocus
          />
          <button
            type="submit"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-colors"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}
