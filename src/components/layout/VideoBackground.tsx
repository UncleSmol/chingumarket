import React, { useState, useRef, useEffect } from 'react';
import video1 from '../../assets/main-bg-video-1.mp4';
import video2 from '../../assets/main-bg-video-2.mp4';
import video3 from '../../assets/main-bg-video-3.mp4';
import video4 from '../../assets/main-bg-video-4.mp4';

// Array of video sources
const videoSources = [video1, video2, video3, video4];

export const VideoBackground = () => {
  // Start with a random video
  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * videoSources.length));
  const videoRef = useRef<HTMLVideoElement>(null);

  // When a video ends, go to the next one in the shuffled list
  const handleEnded = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % videoSources.length);
  };

  // We use key={videoSources[currentIndex]} to force React to remount the video 
  // element with the new source, ensuring autoPlay works properly between videos.
  return (
    <div className="fixed inset-0 w-full h-full -z-50 overflow-hidden bg-slate-100 pointer-events-none">
      <video
        ref={videoRef}
        key={videoSources[currentIndex]}
        autoPlay
        muted
        playsInline
        onEnded={handleEnded}
        className="absolute min-w-full min-h-full object-cover opacity-25 mix-blend-multiply"
        src={videoSources[currentIndex]}
      />
    </div>
  );
};
