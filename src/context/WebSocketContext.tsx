import { createContext, useContext, useEffect, useState, ReactNode, useCallback } from 'react'

interface WebSocketContextType {
  isConnected: boolean
  lastMessage: any
  sendMessage: (message: any) => void
  connect: () => void
  disconnect: () => void
}

const WebSocketContext = createContext<WebSocketContextType | undefined>(undefined)

export function WebSocketProvider({ children, url }: { children: ReactNode; url?: string }) {
  const [isConnected, setIsConnected] = useState(false)
  const [lastMessage, setLastMessage] = useState<any>(null)
  const [ws, setWs] = useState<WebSocket | null>(null)

  const connect = useCallback(() => {
    const wsUrl = url || 'wss://api.h2hlogistics.com/ws'
    const websocket = new WebSocket(wsUrl)

    websocket.onopen = () => {
      setIsConnected(true)
      console.log('WebSocket connected')
    }

    websocket.onclose = () => {
      setIsConnected(false)
      console.log('WebSocket disconnected')
    }

    websocket.onerror = (error) => {
      console.error('WebSocket error:', error)
    }

    websocket.onmessage = (event) => {
      const message = JSON.parse(event.data)
      setLastMessage(message)
    }

    setWs(websocket)
  }, [url])

  const disconnect = useCallback(() => {
    if (ws) {
      ws.close()
      setWs(null)
      setIsConnected(false)
    }
  }, [ws])

  const sendMessage = useCallback((message: any) => {
    if (ws && isConnected) {
      ws.send(JSON.stringify(message))
    } else {
      console.warn('WebSocket not connected')
    }
  }, [ws, isConnected])

  useEffect(() => {
    return () => {
      disconnect()
    }
  }, [disconnect])

  return (
    <WebSocketContext.Provider value={{ isConnected, lastMessage, sendMessage, connect, disconnect }}>
      {children}
    </WebSocketContext.Provider>
  )
}

export function useWebSocket() {
  const context = useContext(WebSocketContext)
  if (!context) {
    throw new Error('useWebSocket must be used within WebSocketProvider')
  }
  return context
}
