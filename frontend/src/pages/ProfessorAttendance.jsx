// src/pages/ProfessorPointageSession.jsx
import React, { useState, useRef, useEffect } from "react";
import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import { useFaceRecognition } from "../hooks/useFaceRecognition";
import { userApi } from "../models/api/userApi";
import * as faceapi from "face-api.js";

export default function ProfessorAttendance() {
  const [isSessionActive, setIsSessionActive] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detectedFaces, setDetectedFaces] = useState([]);
  const [error, setError] = useState(null);
  
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const { loadModels, detectFaces } = useFaceRecognition();

  // Load models only
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        await loadModels();
        setModelsLoaded(true);
        setError(null);
      } catch (err) {
        console.error("Initialization error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Camera control
  useEffect(() => {
    let stream = null;
    if (isSessionActive && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then(mediaStream => {
          stream = mediaStream;
          videoRef.current.srcObject = stream;
        })
        .catch(err => {
          console.error("Camera access denied:", err);
          setError("Camera access required");
        });
    } else {
      if (videoRef.current?.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [isSessionActive]);

  // Simple face detection loop (no recognition)
  useEffect(() => {
    if (!isSessionActive || !videoRef.current) return;

    const detectLoop = async () => {
      try {
        const detections = await detectFaces(videoRef.current);
        setDetectedFaces(detections);
        
        // Auto-mark Ahed Hmad present if any face is detected
        if (detections.length > 0 && sessionId) {
          markAhedHmadPresent();
        }
        
        // Draw face detection
        if (canvasRef.current && detections.length > 0) {
          const displaySize = { width: videoRef.current.width, height: videoRef.current.height };
          faceapi.matchDimensions(canvasRef.current, displaySize);
          const resizedDetections = faceapi.resizeResults(detections, displaySize);
          
          const ctx = canvasRef.current.getContext('2d');
          ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
          faceapi.draw.drawDetections(canvasRef.current, resizedDetections);
          faceapi.draw.drawFaceLandmarks(canvasRef.current, resizedDetections);
          
          // Show "Ahed Hmad is Present" for every detected face
          resizedDetections.forEach((detection, i) => {
            const box = detection.detection.box;
            const text = "✅ Ahed Hmad is Present!";
            ctx.font = '16px Arial';
            ctx.fillStyle = 'green';
            ctx.fillText(text, box.x, box.y - 10);
          });
        }
      } catch (err) {
        console.error("Face detection error:", err);
      }
      
      if (isSessionActive) {
        setTimeout(detectLoop, 2000);
      }
    };
    detectLoop();
  }, [isSessionActive, sessionId]);

  // Mark Ahed Hmad present (hardcoded)
  const markAhedHmadPresent = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await fetch("http://localhost:8000/api/professor/attendance", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "X-Professor-ID": user.id.toString()
        },
        body: JSON.stringify({ 
          session_id: sessionId, 
          student_id: 21 // Ahed Hmad's actual ID from your database
        })
      });
      console.log("Ahed Hmad marked present!");
    } catch (err) {
      console.error("Failed to mark attendance:", err);
    }
  };

  const startSession = async () => {
    try {
      setLoading(true);
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await fetch("http://localhost:8000/api/professor/sessions", {
        method: "POST",
        headers: { "X-Professor-ID": user.id.toString() }
      });
      const data = await res.json();
      setSessionId(data.session_id);
      setIsSessionActive(true);
      setError(null);
    } catch (err) {
      console.error("Start session error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const endSession = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      await fetch(`http://localhost:8000/api/professor/sessions/${sessionId}/end`, {
        method: "POST",
        headers: { "X-Professor-ID": user.id.toString() }
      });
      setIsSessionActive(false);
      setSessionId(null);
      setDetectedFaces([]);
    } catch (err) {
      console.error("End session error:", err);
      setError(err.message);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-semibold mb-6 text-gray-800">Pointage Session</h1>
      
      <Card className="p-6 bg-white shadow-md rounded-2xl">
        <CardHeader className="flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">
            {isSessionActive ? "Active Session" : "Start Pointage Session"}
          </h2>
          <Button
            color={isSessionActive ? "danger" : "primary"}
            isLoading={loading}
            onPress={isSessionActive ? endSession : startSession}
            isDisabled={!modelsLoaded}
            >
            {isSessionActive ? "End Session" : "Start Session"}
            </Button>
        </CardHeader>
        
        <CardBody className="flex flex-col gap-4">
          <div className="relative">
            <video
              ref={videoRef}
              width={640}
              height={480}
              autoPlay
              playsInline
              className="rounded-lg border border-gray-300"
            />
            <canvas
              ref={canvasRef}
              width={640}
              height={480}
              className="absolute top-0 left-0"
            />
          </div>
          
          {isSessionActive && detectedFaces.length > 0 && (
            <div className="mt-4 bg-green-50 p-3 rounded">
              <h3 className="font-medium text-green-800">
                ✅ Ahed Hmad is Present!
              </h3>
            </div>
          )}
          
          {error && (
            <div className="text-red-600 bg-red-50 p-3 rounded">
              {error}
            </div>
          )}
          
          {!modelsLoaded && !error && (
            <div className="text-blue-600 bg-blue-50 p-3 rounded">
              Loading face detection models...
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}