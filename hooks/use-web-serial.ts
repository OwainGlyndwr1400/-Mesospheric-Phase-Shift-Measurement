"use client";

import { useState, useCallback, useRef } from "react";

export interface SerialTelemetry {
  timestamp: number;
  quaternion: [number, number, number, number]; // [a, b, c, d]
  frequency: number; // Hz
  microGal: number; // For mass calibrations
  voltageRatio: number; // Tesla coil V_ratio
  temp?: number;
  wind?: number;
  ionDensity?: number;
}

export function useWebSerial() {
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [telemetry, setTelemetry] = useState<SerialTelemetry | null>(null);

  const portRef = useRef<any>(null);
  const readerRef = useRef<any>(null);
  const decoderRef = useRef<TextDecoderStream | null>(null);
  const lastTelemetryUpdateRef = useRef<number>(0);

  const readLoop = useCallback(async (reader: any) => {
    let buffer = "";
    while (true) {
      try {
        const { value, done } = await reader.read();
        if (done) break;
        if (value) {
          buffer += value;
          // Normalize \r\n and \r to \n so we can reliably split
          buffer = buffer.replace(/\r\n?/g, "\n");
          const lines = buffer.split("\n");
          if (lines.length > 1) {
            // Process the latest complete line
            const latestData = lines[lines.length - 2];
            buffer = lines[lines.length - 1]; // keep the incomplete part
            
            try {
              // Expecting standard JSON telemetry from hardware:
              // {"q":[1,0.2,0.1,0],"f":23.5,"g":1.0001,"v":0.97}
              const parsed = JSON.parse(latestData.trim());
              const now = Date.now();
              if (now - lastTelemetryUpdateRef.current > 50) { // Throttle to 20 updates per sec
                lastTelemetryUpdateRef.current = now;
                setTelemetry({
                  timestamp: now,
                  quaternion: parsed.q || [1, 0, 0, 0],
                  frequency: parsed.f || 0,
                  microGal: parsed.g || 0,
                  voltageRatio: parsed.v || 0,
                  temp: parsed.t || 0,
                  wind: parsed.w || 0,
                  ionDensity: parsed.i || 0,
                });
              }
            } catch (e) {
              // Ignore partial or corrupted JSON lines
            }
          }
        }
      } catch (err) {
        console.error("Serial read error:", err);
        break;
      }
    }
    setIsConnected(false);
  }, []);

  const connect = useCallback(async (baudRate: number = 115200): Promise<boolean> => {
    if (!("serial" in navigator)) {
      setError("Web Serial API not supported in this browser. Please use Chrome/Edge and open in a new tab.");
      return false;
    }

    try {
      // @ts-ignore
      const port = await navigator.serial.requestPort();
      await port.open({ baudRate }); // Setup dynamically
      
      portRef.current = port;
      setIsConnected(true);
      setError(null);

      decoderRef.current = new TextDecoderStream();
      port.readable.pipeTo(decoderRef.current.writable);
      const reader = decoderRef.current.readable.getReader();
      readerRef.current = reader;

      readLoop(reader);
      return true;
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to connect to Serial Port.");
      return false;
    }
  }, [readLoop]);

  const disconnect = useCallback(async () => {
    try {
      if (readerRef.current) {
        await readerRef.current.cancel();
      }
      if (portRef.current) {
        await portRef.current.close();
      }
      setIsConnected(false);
    } catch (err: any) {
      console.error("Disconnect error:", err);
    }
  }, []);

  return { isConnected, connect, disconnect, error, telemetry };
}
