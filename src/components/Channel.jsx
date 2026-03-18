import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function Channel({ file,title,views,channel,profilePic }) {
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
    <div className="channel-player-container">
      <h2 className='text-2xl mb-2'>Channel Page: Large</h2>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"424px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="290"
          height="238"
        />
        <div className="time-overlay" >
         1:00:00
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"424px"}}>
        <div className="ml-2 mt-2 info">
          <p className="title capitalize">{title}</p>
          <p className="time-ago">133K views  2 hours ago</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default Channel;
