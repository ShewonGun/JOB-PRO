import React from 'react'
import { useRef } from 'react'
import { LuUser, LuUpload, LuTrash } from 'react-icons/lu'
import { useState } from 'react'

const ProfilePhotoSelector = ({image, setImage, preview, setPreview}) => {

    const inputRef = useRef(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImage(file);

            const previewURL = URL.createObjectURL(file);
            setPreviewUrl(previewURL);
            
            if(setPreview){
                setPreview(previewURL);
            }
        }
    }

    const handleRemoveImage = () => {
        setImage(null);
        setPreviewUrl(null);

        // Reset the file input value
        if (inputRef.current) {
            inputRef.current.value = '';
        }

        if(setPreview){
            setPreview('');
        }
    }

    const onChooseFile = () => {
        inputRef.current.click();
    }


  return (
    <div className='flex justify-center mb-6'>
        <input 
        className='hidden'
        type='file'
        accept='image/*'
        ref={inputRef}
        onChange={handleImageChange}
        />

        {!(preview || previewUrl || image) ? (
            <div 
                className='w-20 h-20 flex items-center justify-center bg-purple-50 rounded-full relative cursor-pointer hover:bg-purple-100 transition-colors duration-200'
                onClick={onChooseFile}
            >
                <LuUser className='text-4xl text-purple-500'/>
                
                <button className='w-8 h-8 flex items-center justify-center bg-linear-to-r from-purple-500/85 to-purple-700 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer hover:from-purple-600 hover:to-purple-800 transition-all duration-200'
                type='button'
                onClick={(e) => {
                    e.stopPropagation();
                    onChooseFile();
                }}>
                <LuUpload className=''/>
                </button>
            </div>
        ) : (
            <div className='relative'>
                <img src={preview || previewUrl} alt="Profile Photo" 
                 className='w-20 h-20 rounded-full object-cover'
                 />
                 <button className='w-8 h-8 flex items-center justify-center bg-linear-to-r from-red-500/85 to-red-700 text-white rounded-full absolute -bottom-1 -right-1 cursor-pointer hover:from-red-600 hover:to-red-800 transition-all duration-200'
                 type='button'
                 onClick={handleRemoveImage}
                 >
                     <LuTrash className=''/>

                 </button>
                 
                 {/* Add upload button to change photo */}
                 <button className='w-8 h-8 flex items-center justify-center bg-linear-to-r from-blue-500/85 to-blue-700 text-white rounded-full absolute -top-1 -right-1 cursor-pointer hover:from-blue-600 hover:to-blue-800 transition-all duration-200'
                 type='button'
                 onClick={onChooseFile}
                 title='Change Photo'
                 >
                     <LuUpload className='w-3 h-3'/>
                 </button>
            </div>
        )}
    </div>
  )
}

export default ProfilePhotoSelector