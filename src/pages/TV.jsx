import React from 'react'
import HomeTv from '../components/HomeTv'

const TV = ({file,channel,views,profilePic,title}) => {
  return (
    <div className='flex mt-10 mb-10 flex-row justify-around items-center mx-auto' style={{maxWidth:"90%"}}>
<HomeTv file={file} channel={channel} title={title} profilePic={profilePic} views={views} />
</div>
  )
}

export default TV