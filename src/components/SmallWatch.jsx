import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function SmallWatch({ file,title,views,channel,profilePic }) {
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
      <h2 className='text-2xl mb-2'>Watch Later: Small</h2>
      <div className='flex flex-row'>
      <div className="sidebar-thumbnail-container relative" style={{maxWidth:"160px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'

          width="160"
          height="90"
        />
        <div className="time-overlay">
          12:00
        </div>
      </div>
      <div className="" style={{maxWidth:"202px"}}>
        <div className="ml-2 info">
          <p className="title capitalize">{title}</p>
          <p className="channel capitalize">{channel}</p>
          {/* <p className="time-ago">133K views 2 hours ago</p> */}
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
    </div>
  );
}

export default SmallWatch;
