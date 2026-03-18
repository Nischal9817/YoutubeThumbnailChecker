import React from 'react';
// import 'App.css';

const ThumbnailWithMetadata = ({ imageUrl, title, channelName, views, hoursAgo }) => {
  return (
    <div className="thumbnail-with-metadata">
      <img className="thumbnail-image" src={imageUrl} alt="Thumbnail" />
      <div className="metadata">
        <div className="title">{title}</div>
        <div className="channel-name">{channelName}</div>
        <div className="views">{views} views</div>
        <div className="time-ago">{hoursAgo} hours ago</div>
        <div className="profile-icon"></div> {/* Profile picture icon */}
      </div>
    </div>
  );
};

export default ThumbnailWithMetadata;
