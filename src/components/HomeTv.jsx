import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function HomeTv({ file,title,views,channel,profilePic }) {


  return (
    <div className="channel-player-container">
      <h2 className='text-2xl mb-2'>TV: Home</h2>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"512px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="512"
          height="288"
        />
        <div className="time-overlay" >
         1:00:00
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"512px"}}>
        <div className="ml-2 mt-2 info">
          <p className="title capitalize">{title}</p>
          <p className='channel capitalize'>{channel}</p>
          <p className="time-ago">133K views  2 hours ago</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default HomeTv;
