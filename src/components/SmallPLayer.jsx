import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function SmallPlayer({ file,title,views,channel,profilePic }) {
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
    <div className="small-player-container">
      <h2 className='text-2xl mb-2'>HomePage: Small</h2>
      <div className="small-thumbnail-container relative" style={{maxWidth:"240px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="240"
          height="135"
        />
        <div className="time-overlay">
         14:56
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"240px"}}>
        <img src={profilePic} width="36" height="36" alt="Profile" className="profile-pic" />
        <div className="ml-2 mt-2 info">
          <p className="title capitalize">{title}</p>
          <p className="channel capitalize">{channel}</p>
          <p className="time-ago">133K views 2 hours ago</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default SmallPlayer;
