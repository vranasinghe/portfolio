"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
const SplineRobot = dynamic(() => import("./SplineRobot"), { ssr: false });
export default function DeferredScene() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let idleId = 0;
    const timer = window.setTimeout(() => {
      if ("requestIdleCallback" in window) {
        idleId = window.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      } else {
        setReady(true);
      }
    }, 1800);
    return () => {
      window.clearTimeout(timer);
      if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    };
  }, []);
  return ready ? <SplineRobot /> : <div className="h-full w-full" aria-hidden="true" />;
}
