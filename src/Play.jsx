import React from 'react';

function Play({ file, title, views, profileIcons }) {
  return (
    <div className="video-container">
      <img src={file} alt="Video Thumbnail" />
      <div className="video-info">
        <h2>{title}</h2>
        <p>Views: {views}</p>
        <div className="profile-icons">
          {profileIcons.map((icon, index) => (
            <img key={index} src={icon} alt="Profile" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Play;
