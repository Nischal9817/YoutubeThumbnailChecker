import React, { useState } from 'react';
 // Import your CSS file for styling

const Input = ({setTitle,setChannel,setViews,setProfilePic,title,channel,views,profilePic}) => {

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    const objectUrl = URL.createObjectURL(selectedFile);
    setProfilePic(objectUrl);
  };
  return (
    <>
    <div className="flex justify-center mt-5">
      <div className="w-full flex flex-col justify-center items-center">
        <input className='capitalize py-1 px-3 rounded-xl' style={{width:"400px"}}
          type="text"
          placeholder="Enter Your Content Title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        
        {/* <input className='capitalize py-1 px-3 rounded-xl' style={{width:"400px"}}
          type="text"
          placeholder="Views"
          value={views}
          onChange={(e) => setViews(e.target.value)}
        /> */}
        

      </div>
     
      {/* <div className="display-container">
        <h2>{title}</h2>
        <p>{channel}</p>
        <p>{views} views</p>
        {profilePic && <img src={profilePic} alt="Profile" style={{ width: '100px', height: '100px', borderRadius: '50%' }} />}
      </div> */}
    </div>
    </>
  );
};

export default Input;
