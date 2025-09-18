import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";

export default function Alerts() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const socket = io("http://localhost:3001", {
      transports: ["websocket"],
    });

    socket.on("connect", () => {
      console.log("✅ Connected:", socket.id);
    });

    socket.on("profile.updated", (p) => {
      setLogs((prev) => [
        { msg: `Profile updated by ${p.userId}`, at: new Date().toLocaleString() },
        ...prev,
      ]);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="p-4">
      <h2 className="font-semibold mb-2">Realtime Alerts</h2>
      <ul className="space-y-1">
        {logs.map((l, i) => (
          <li key={i} className="text-sm">
            {l.at} - {l.msg}
          </li>
        ))}
      </ul>
    </div>
  );
}
