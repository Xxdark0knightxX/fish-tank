import { useCallback, useEffect, useRef, useState } from "react";

type TCallbackWebSocket = {
  event: string;
  callback: (...args: any[]) => void;
};

const maxRetries = 20;

export default function useWebSocket() {
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const url = useRef("wss://" + document.location.host + "/chat");

  const isCloseRef = useRef<boolean>(false);
  const webSocketRef = useRef<WebSocket | null>(null);
  const retryCount = useRef(0);
  const reconnectTimeout = useRef<NodeJS.Timeout | null>(null);
  const callbackList = useRef<TCallbackWebSocket[]>([]);

  const connect = useCallback(() => {
    try {
      webSocketRef.current = new WebSocket(url.current);
      webSocketRef.current.onmessage = (event) => {
        try {
          console.log("Text JSON:",event.data);
          const json: { event: string; data: any[] } = JSON.parse(event.data);
          console.log("Parsed JSON:", json);
          const fn = callbackList.current.find((x) => x.event == json.event);
          if (fn) {
            fn.callback(...json.data);
          }
        } catch (ex) {
          console.warn("Received non-JSON message:", ex, event.data);
        }
      };
      webSocketRef.current.onopen = () => {
        console.log("websocket opened");
        setIsConnected(true);
        retryCount.current = 0;
      };
      webSocketRef.current.onclose = () => {
        setIsConnected(false);
        if (!isCloseRef.current) {
          retryCount.current += 1;
          reconnectTimeout.current = setTimeout(() => {
            console.log(
              `Reconnecting... (${retryCount.current}/${maxRetries})`
            );
            if (url.current.startsWith("wss://")) {
              url.current = url.current.replace("wss://", "ws://");
            } else {
              url.current = url.current.replace("ws://", "wss://");
            }
            if (retryCount.current <= maxRetries) connect();
          }, 3000);
        }
      };
      webSocketRef.current.onerror = () => {
        console.log("websocket error", url.current);
        setIsConnected(false);
      };
    } catch (ex) {
      setIsConnected(false);
      if (!isCloseRef.current) {
        reconnectTimeout.current = setTimeout(() => {
          console.log(`Reconnecting... (${retryCount.current}/${maxRetries})`);
          if (url.current.startsWith("wss://")) {
            url.current = url.current.replace("wss://", "ws://");
          } else {
            url.current = url.current.replace("ws://", "wss://");
          }
          if (retryCount.current <= maxRetries) connect();
        }, 3000);
      }
    }
  }, [reconnectTimeout, retryCount, isCloseRef]);

  const on = useCallback(
    (event: string, callback: (...args: any[]) => void) => {
      const exists = callbackList.current.find((cb) => cb.event === event);
      if (!exists) {
        callbackList.current.push({ event, callback });
      }
    },
    []
  );

  const off = useCallback((event: string) => {
    callbackList.current = callbackList.current.filter(
      (cb) => cb.event !== event
    );
  }, []);

  useEffect(() => {
    connect();

    return () => {
      webSocketRef.current?.close();
      if (reconnectTimeout.current) clearTimeout(reconnectTimeout.current);
    };
  }, [connect]);

  /**
   * actionName:
   * {
   * data
   * }
   */
  const sendMessage = useCallback((actionName: string, message: string) => {
    if (webSocketRef.current?.readyState === WebSocket.OPEN) {
      const plMsg = actionName + ":" + message;
      webSocketRef.current.send(plMsg);
    } else {
      console.warn("WebSocket is not open");
    }
  }, []);

  const closeConnection = useCallback(() => {
    isCloseRef.current = true;
    webSocketRef.current?.close();
  }, []);

  const openConnection = useCallback(() => {
    isCloseRef.current = false;
    connect();
  }, []);

  return {
    sendMessage,
    on,
    off,
    closeConnection,
    openConnection,
    isConnected,
  };
}
