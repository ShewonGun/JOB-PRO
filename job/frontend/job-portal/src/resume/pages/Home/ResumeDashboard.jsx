import React from 'react'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { RESUME_API_PATHS } from '../../utils/resumeApiPaths';
import { useEffect } from 'react';
import axiosInstance from '../../../utils/axiosInstance';
import ResumeDashboardLayout from '../../components/layouts/ResumeDashboardLayout';
import { LucideCirclePlus } from 'lucide-react';
import moment from 'moment';
import ResumeSummaryCard from '../../components/cards/ResumeSummaryCard';
import CreateResumeForm from './CreateResumeForm';
import Modal from '../../components/Modal';

const ResumeDashboard = () => {
  const navigate = useNavigate();

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [allResumes, setAllResumes] = useState(null);

  const fetchAllResumes = async () => {
    try {
      const response = await axiosInstance.get(RESUME_API_PATHS.RESUME.GET_ALL);
      setAllResumes(response.data);
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };

  useEffect(() => {
    fetchAllResumes();
  }, []);
  return (
    <ResumeDashboardLayout>
      <div className='grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-7 pt-8 pb-6 px-4 md:px-0'>
        <div className='h-[300px] flex flex-col gap-5 items-center justify-center bg-white rounded-lg border border-purple-100 hover:border-purple-300 hover:bg-purple-50/5 transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md'
        onClick={() => setOpenCreateModal(true)}>
          <div className='w-12 h-12 flex items-center justify-center bg-purple-200/60 rounded-2xl'
          onClick={() => setOpenCreateModal(true)}>
            <LucideCirclePlus className='w-6 h-6 text-purple-500' />
          </div>
          <h3 className='font-medium text-gray-800'>Add New Resume</h3>
        </div>

        {allResumes?.map((resume) => (
          <ResumeSummaryCard
            key={resume?._id}
            imgUrl={resume?.thumbnailLink || null}
            title={resume?.title}
            lastUpdated={resume?.updatedAt ? moment(resume.updatedAt).format('MMMM Do YYYY') : 'N/A'}
            onSelect={() => navigate(`/resume/${resume._id}`)}
          />
        ))}

      </div>

      <Modal 
      isOpen={openCreateModal}
      onClose={() => setOpenCreateModal(false)}
      hideHeader>
        <div>
          <CreateResumeForm
            onClose={() => setOpenCreateModal(false)}
            onSuccess={fetchAllResumes}
          />
        </div>
      </Modal>
    </ResumeDashboardLayout>
  )
}

export default ResumeDashboard