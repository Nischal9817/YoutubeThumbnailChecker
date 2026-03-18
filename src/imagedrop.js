import React, { useState } from 'react';

const ImageDrop = ({handleDragOver,handleDrop,handleFileChange}) => {
 

  return (
    <div
      className='flex flex-col justify-center items-center'
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <label
        htmlFor="fileInput"
        className='w-72 h-48 border-4 border-dashed border-white rounded-lg flex flex-col justify-center items-center cursor-pointer'
      >
        <input
          type='file'
          id="fileInput"
          onChange={handleFileChange}
          className='hidden'
        />
        <p className='text-center text-blue-600 text-xl font-medium'>Drop your thumbnail here</p>
        <p className='text-sm text-blue-400'>Or click to browse</p>
      </label>
    </div>
  );
};

export default ImageDrop;
