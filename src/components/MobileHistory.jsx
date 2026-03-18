import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function MobileHistory({ file,title,views,channel,profilePic }) {


  return (
    <div className="channel-player-container">
      <h2 className='text-2xl mb-3'>History</h2>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"110px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          className='rounded-xl'
          width="110"
          height="40"
        />
        <div className="time-overlay" >
        00:00
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"110px"}}>
        <div className="ml-2 mt-2 info">
          <p className="title capitalize">{title}</p>
          <p className="channel capitalize">{channel}</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default MobileHistory;
