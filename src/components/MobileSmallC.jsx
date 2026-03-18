import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function MobileSmall({ file,title,views,channel,profilePic }) {


  return (
    <div className="channel-player-container">
      <h2 className='text-2xl mb-3'>Channel: Small</h2>
      <div className='flex flex-row'>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"110px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="110"
          height="50"
        />
        <div className="time-overlay" >
        00:00
        </div>
      </div>
      <div className="" style={{maxWidth:"200px"}}>
        <div className="ml-3 info">
          <p className="title capitalize">{title}</p>
          <p className="time-ago">133K views  2 hours ago</p>

        </div>
      </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default MobileSmall;
