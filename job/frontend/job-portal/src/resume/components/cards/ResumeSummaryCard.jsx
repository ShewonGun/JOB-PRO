import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { getLightColorFromImage } from '../../utils/resumeHelper';

const ResumeSummaryCard = ({imgUrl, title, lastUpdated, onSelect}) => {

    const [bgColor, setBgColor] = useState('#ffffff');

    useEffect(() => {
        if(imgUrl) {
            getLightColorFromImage(imgUrl)
            .then(color => setBgColor(color))
            .catch(()=> setBgColor('#ffffff'));
        }
    }, [imgUrl]);
  return (
    <div className='h-[300px] flex flex-col items-center justify-between bg-white rounded-lg border border-gray-200 hover:border-purple-300 overflow-hidden cursor-pointer'
         onClick={onSelect}
         style={{ backgroundColor: bgColor }}>
            <div className='p-4'>
                {imgUrl ? (
                    <img src={imgUrl} alt="Resume Thumbnail" className='w-[100%] h-[200px] justify-between bg-white rounded-lg mb-2' />
                ) : (
                    <div className=''>
                        
                    </div>
                )}
            </div>

            <div className='w-full bg-white px-4 py-3'>
                <h5 className='text-sm font-medium truncate overflow-hidden whitespace-nowrap'>{title}</h5>
                <p className='text-xs font-medium text-gray-500 mt-0.5'>Last Updated: {lastUpdated}</p>
            </div>

    </div>
  )
}

export default ResumeSummaryCard