import React, { useEffect, useState } from 'react';
import './App.css';
import ImageDrop from './imagedrop';
import Input from './Input';

import Web from './pages/Web';
import Mobile from './pages/Mobile';
import TV from './pages/TV';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const DragAndDropBox = () => {
  const [title, setTitle] = useState('');
  const [channel, setChannel] = useState('');
  const [views, setViews] = useState('');
  const [profilePic, setProfilePic] = useState(null);
  const [activeTab, setActiveTab] = useState("browser");
  const [file, setFile] = useState(null);
  const [showPlayComponent, setShowPlayComponent] = useState(false);
const [user,setUser] = useState(null)
const navigate = useNavigate()
const handleFileChange = (e) => {
  const selectedFile = e.target.files[0];
  if (selectedFile) {
    if (file.size > 2 * 1024 * 1024) { // Check if file size exceeds 2MB
      alert('Image size should not exceed 2MB.');
      }else{
  const objectUrl = URL.createObjectURL(selectedFile);
  setFile(objectUrl);
      }
    }
};

useEffect(() => {
  const fetchProfile = async () => {
      try {
          const token = localStorage.getItem('token');
          const response = await axios.get('http://localhost:8080/api/users/profile', {
              headers: {
                  Authorization: `Bearer ${token}`
              }
          });
          setUser(response.data.user);
          setProfilePic(response.data.user.image)
          setChannel(response.data.user.channel)
          
          console.log(response.data)
      } catch (error) {
          console.error('Error fetching user profile:', error.response.data.message);
      }
  };
  fetchProfile();
}, []);


  const renderTab = () => {
    switch (activeTab) {
      case "browser":
        return <Web file={file} channel={channel} title={title} profilePic={profilePic} views={views}/>;
      case "mobile":
        return <Mobile file={file} channel={channel} title={title} profilePic={profilePic} views={views}/>;
      case "tv":
        return <TV file={file} channel={channel} title={title} profilePic={profilePic} views={views}/>;
      default:
        return <Web file={file} channel={channel} title={title} profilePic={profilePic} views={views} />;
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const selectedFile = e.dataTransfer.files[0];
    const objectUrl = URL.createObjectURL(selectedFile);
    setFile(objectUrl);
  };
  const handleLogout = async() => {
    localStorage.removeItem("token"); // Remove token from localStorage
    navigate("/login"); // Redirect to login page after logout
  };

  return (
<>
<div className='flex flex-col justify-center items-center h-screen' style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)),url(${file})`,backgroundPosition:"center" }}>
        
        <ImageDrop handleDragOver={handleDragOver} handleDrop={handleDrop} handleFileChange={handleFileChange}/>
        <Input setTitle={setTitle} setViews={setViews} />
     
      {/* <div>
        <Input setChannel={setChannel} setTitle={setTitle} setProfilePic={setProfilePic} setViews={setViews} />
      </div> */}
    </div>
    {title &&
    <div> 
    <div className="container-btn mt-3">
      <h1>Platforms</h1>
      <div className="buttons">
        <button className={`tab ${activeTab === "browser" && "active"}`}
          onClick={() => setActiveTab("browser")}>Web</button>
        <button className={`tab ${activeTab === "mobile" && "active"}`}
          onClick={() => setActiveTab("mobile")} >Mobile</button>
        <button className={`tab ${activeTab === "tv" && "active"}`}
          onClick={() => setActiveTab("tv")}>TV</button>
      </div>
   
    

      </div>
      <div className="content">{renderTab()}</div>

</div>

      }
   <footer id="" className="bg-gray-800 py-6">
  <div className="mx-auto px-4">
    <div className="text-center text-white">
      <p className="text-lg font-bold">© Copyright <span className="text-green-500">IT Service Nepal</span>. All Rights Reserved</p>
      <p className="mt-2">Designed by <a href="https://itservicenepal.com/" className="text-green-500 hover:underline">IT Service Nepal</a></p>
    </div>
  </div>
</footer>

      

    </>

  );
};

export default DragAndDropBox;

