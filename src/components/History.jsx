import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function History({ file,title,views,channel,profilePic }) {
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime(prevTime => prevTime + 1);
      }, 1000); // Update time every second
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const playPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="sidebar-player-container">
      <h2 className='text-2xl mb-2'>History</h2>
      <div className='flex flex-row container p-4'>
      <div className="sidebar-thumbnail-container relative" style={{maxWidth:"246px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'

          width="246"
          height="138"
        />
        <div className="time-overlay">
          12:00
        </div>
      </div>
      <div className="" style={{maxWidth:"350px"}}>
        <div className="ml-4 info">
          <p className="title capitalize">{title}</p>
          <p className="channel capitalize">{channel} 133K views</p>
          <p className="time-ago">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
    </div>
  );
}

export default History;
