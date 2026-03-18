import React from 'react'
import MobileHome from '../components/MobileHome'
import Column from '../components/Column'
import MobileHistory from '../components/MobileHistory'
import MobileChannel from '../components/MobileChannel'
import MobileSmall from '../components/MobileSmallC'

const Mobile = ({file,channel,title,profilePic,views}) => {
  return (
<div className='mt-10 mb-10'>
  <h1 className='text-3xl font-bold text-center'>Mobile</h1>
  <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 max-w-6xl mx-auto'>
    <div className='flex flex-col items-center justify-center'>
      <MobileHome file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
    <div className='flex flex-col items-center justify-center'>
      <Column file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
    <div className='flex flex-col items-center justify-center'>
      <MobileHistory file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
  </div>
  <div className='grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-6xl mx-auto'>
    <div className='flex flex-col items-center justify-center'>
      <MobileChannel file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
    <div className='flex flex-col items-center justify-center'>
      <MobileSmall file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
    </div>
  </div>
</div>

  )
}

export default Mobile