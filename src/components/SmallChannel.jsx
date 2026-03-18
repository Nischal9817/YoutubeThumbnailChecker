import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function SmallChannel({ file,title,views,channel,profilePic }) {

  return (
    <div className="channel-player-container">
      <h2 className='text-2xl mb-2'>Channel Page: Small</h2>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"210px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="210"
          height="117.5"
        />
        <div className="time-overlay" >
         20:00
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"210px"}}>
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

export default SmallChannel;
