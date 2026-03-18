import React from 'react'
import Player from '../components/Player'
import SmallPlayer from '../components/SmallPLayer'
import SideBar from '../components/SideBar'
import Channel from '../components/Channel'
import SmallChannel from '../components/SmallChannel'
import History from '../components/History'
import WatchList from '../components/WatchList'
import SmallWatch from '../components/SmallWatch'

const Web = ({file,title,channel,profilePic,views}) => {
  return (
<div className='mt-10 mb-10'>
  <h1 className='text-3xl text-center font-bold'>Web Browser</h1>
  <div className='grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mt-8 max-w-6xl mx-auto'>
    <div className='flex flex-col items-center justify-center'>
      <Player file={file} channel={channel} title={title} profilePic={profilePic} views={views}/>
    </div>
    <div className='flex flex-col items-center justify-center'>
      <SmallPlayer file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
    <div className='flex flex-col items-center justify-center'>
      <SideBar file={file} channel={channel} title={title} views={views}/>
    </div>
  </div>
  <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8 max-w-6xl mx-auto'>
    <div className='flex flex-col items-center justify-center'>
      <Channel file={file} channel={channel} title={title} profilePic={profilePic} views={views}/>
    </div>
    <div className='flex flex-col items-center justify-center'>
      <SmallChannel file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
  </div>
  <div className='flex justify-center mt-8'>
    <History file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
  </div>
  <div className='grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-8 max-w-6xl mx-auto'>
    <div className='flex flex-col items-center justify-center'>
      <WatchList file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
    <div className='flex flex-col items-center justify-center'>
      <SmallWatch file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
  </div>
</div>

  
  )
}

export default Web