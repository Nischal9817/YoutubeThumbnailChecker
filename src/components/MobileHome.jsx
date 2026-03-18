import React, { useState, useEffect } from 'react';
import '@fortawesome/fontawesome-free/css/all.min.css';
function MobileHome({ file,title,views,channel,profilePic }) {
 

  return (
    <div className="channel-player-container">
      <h2 className='text-2xl mb-2'>Home/Search</h2>
      <div className="channel-thumbnail-container relative" style={{maxWidth:"315px"}}>
        <img
          src={file} 
          alt="Video Thumbnail"
          width="315"
          height="165"
        />
        <div className="time-overlay" >
         1:00:00
        </div>
      </div>
      <div className="metadata" style={{maxWidth:"315px"}}>
        <img src={profilePic} width="40" height="40" alt="Profile" className="profile-pic" />
        <div className="ml-2 mt-2 info">
          <p className="title capitalize">{title}</p>
          <p className="channel capitalize">{channel}</p>
          <p className="time-ago">133K views  2 hours ago</p>
        </div>
      </div>
      {/* <div className="controls">
        <p>Current Time: {currentTime} seconds</p>
      </div> */}
    </div>
  );
}

export default MobileHome;
