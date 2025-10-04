import React from 'react'
import { useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import {
  LuArrowLeft,
  LuCircleAlert,
  LuDownload,
  LuPalette,
  LuSave,
  LuTrash2
} from 'react-icons/lu';
import toast from 'react-hot-toast';
import ResumeDashboardLayout from '../../components/layouts/ResumeDashboardLayout';
import TitleInput from '../../components/inputs/TitleInput';
import { useReactToPrint } from 'react-to-print';
import axiosInstance from '../../../utils/axiosInstance';
import { RESUME_API_PATHS } from '../../utils/resumeApiPaths';
import StepProgress from '../../components/StepProgress';
import ProfileInfoForm from '../../components/forms/ProfileInfoForm';
import ContactInfoForm from '../../components/forms/ContactInfoForm';
import WorkExperienceForm from '../../components/forms/WorkExperienceForm';
import EducationDetailsForm from '../../components/forms/EducationDetailsForm';
import SkillsInfoForm from '../../components/forms/SkillsInfoForm';
import ProjectsDetailsForm from '../../components/forms/ProjectsDetailsForm';
import CertificationsDetailsForm from '../../components/forms/CertificationsDetailsForm';
import AdditionalInfoForm from '../../components/forms/AdditionalInfoForm';
import RenderResume from '../../components/ResumeTemplates/RenderResume';
import ThemeSelector from '../../components/inputs/ThemeSelector';
import PreviewModal from '../../components/PreviewModal';
import ConfirmationDialog from '../../components/ConfirmationDialog';
import { fixTailwindColors, captureElementAsImage, dataURLtoFile } from '../../utils/resumeHelper';

const EditResume = () => {
  const {resumeId} = useParams() // Assuming you get resumeId from URL params
  const navigate = useNavigate()

  const resumeRef = useRef(null);
  const resumeDownloadRef = useRef(null);

  const [baseWidth, setBaseWidth] = useState(800);
  const [openThemeSelector, setOpenThemeSelector] = useState(false);
  const [openPreviewModal, setOpenPreviewModal] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const [currentPage, setCurrentPage] = useState("profile-info");
  const [progress, setProgress] = useState(0);
  const [resumeData, setResumeData] = useState({
    title: '',
    thumbnailLink: '',
    profileInfo: {
      profilePreviewUrl: '',
      fullName: '',
      designation: '',
      summary: '',
    },
    template: {
      theme:'01',
      colorPallette: '',
    },
    contactInfo: {
      email: '',
      phone: '',
      location: '',
      linkedIn: '',
      github: '',
      website: '',
    },
    workExperience: [
      {
        company: '',
        role: '',
        startDate: '',
        endDate: '',
        description: '',
      },
    ],
    education: [
      {
        institution: '',
        degree: '',
        startDate: '',
        endDate: '',
      }
    ],
    skills: [
      {
        name: '',
        progress: 0,
      }
    ],
    projects: [
      {
        title: '',
        description: '',
        github: '',
        liveLink: '',
      }
    ],
    certifications: [
      {
        title: '',
        issuer: '',
        year:''
      }
    ],
    languages: [
      {
        name: '',
        progress: 0
      }
    ],
    interests: [""]
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);


  const validateAndNext = (e) => {
    const errors = []

    switch (currentPage) {
      case 'profile-info':
        const {fullName, designation, summary} = resumeData.profileInfo;
        if(!fullName.trim()) {
          errors.push('Full Name is required');
        }
        if(!designation.trim()) {
          errors.push('Designation is required');
        }
        if(!summary.trim()) {
          errors.push('Summary is required');
        }
        break;
    

      case 'contact-info':
        const {email, phone} = resumeData.contactInfo;
        if(!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
          errors.push('Valid Email is required');
        }
        if(!phone.trim() || !/^\d{10}$/.test(phone)) {
          errors.push('Valid Phone number is required');
        }
        break;

      case 'work-experience':
        resumeData.workExperience.forEach(({
          company, role, startDate, endDate}, index) => {
          if(!company.trim()) {
            errors.push(`Company name is required for Work Experience #${index + 1}`);
          }
          if(!role.trim()) {
            errors.push(`Role is required for Work Experience #${index + 1}`);
          }
          if(!startDate || !endDate) {
            errors.push(`Start and End dates are required for Work Experience #${index + 1}`);
          } 
          
         
          
        });
        break;


      case 'education-info':
        resumeData.education.forEach(({
          institution, degree, startDate, endDate}, index) => {
          if(!institution.trim()) {
            errors.push(`Institution name is required for Education #${index + 1}`);
          }
          if(!degree.trim()) {
            errors.push(`Degree is required for Education #${index + 1}`);
          }
          if(!startDate || !endDate) {
            errors.push(`Start and End dates are required for Education #${index + 1}`);
          }
        });
        break;

      case 'skills':
        resumeData.skills.forEach(({name, progress}, index) => {
          if(!name.trim()) {
            errors.push(`Skill name is required for Skill #${index + 1}`);
          }
          if(progress < 0 || progress > 100) {
            errors.push(`Progress must be between 0 and 100 for Skill #${index + 1}`);
          }
        });
        break;

      case 'projects':
        resumeData.projects.forEach(({title, description}, index) => {
          if(!title.trim()) {
            errors.push(`Project title is required for Project #${index + 1}`);
          }
          if(!description.trim()) {
            errors.push(`Project description is required for Project #${index + 1}`);
          }
        });
        break;

      case 'certifications':
        resumeData.certifications.forEach(({title, issuer}, index) => {
          if(!title.trim()) {
            errors.push(`Certification title is required for Certification #${index + 1}`);
          }
          if(!issuer.trim()) {
            errors.push(`Issuer is required for Certification #${index + 1}`);
          }
        }
        );
        break;

      case 'additional-info':
        if(resumeData.languages.length === 0 || 
          !resumeData.languages[0].name?.trim()
        ) {
          errors.push('At least one language is required');
        }

        if(resumeData.interests.length === 0 ||
          !resumeData.interests[0]?.trim()
        ) {
          errors.push('At least one interest is required');
        }
        break;
      default:
        break;

    }

    if(errors.length > 0) {
      setErrorMsg(errors.join(', '));
      return;
    }


    setErrorMsg('');
    goToNextStep();

  }

  const goToNextStep = () => {
    const pages = [
      'profile-info',
      'contact-info',
      'work-experience',
      'education-info',
      'skills',
      'projects',
      'certifications',
      'additional-info'
    ];

    if(currentPage === 'additional-info') {
      setOpenPreviewModal(true);
    } 

    const currentIndex = pages.indexOf(currentPage);
    if(currentIndex !== -1 && currentIndex < pages.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentPage(pages[nextIndex]);

      // Set progress as percentage
      const percent = Math.round((nextIndex / (pages.length - 1)) * 100);
      setProgress(percent);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }

  const goBack = () => {

     const pages = [
      'profile-info',
      'contact-info',
      'work-experience',
      'education-info',
      'skills',
      'projects',
      'certifications',
      'additional-info'
    ];

    if(currentPage === 'profile-info') {
      navigate('/resume/resume-dashboard');
    } 

    const currentIndex = pages.indexOf(currentPage);
    if(currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentPage(pages[prevIndex]);

      // Set progress as percentage
      const percent = Math.round((prevIndex / (pages.length - 1)) * 100);
      setProgress(percent);
      window.scrollTo({top: 0, behavior: 'smooth'});
    }

  }

  const renderForm = () => {
    switch (currentPage) {
      case 'profile-info':
        return (
          <ProfileInfoForm
            profileData={resumeData?.profileInfo}
            updateSection={(key, value) => updateSection('profileInfo', key, value)}
            onNext={validateAndNext}
            />
        )

        case 'contact-info':
        return (
          <ContactInfoForm
            contactInfo={resumeData?.contactInfo}
            updateSection={(key, value) => updateSection('contactInfo', key, value)}
            />
        )

        case 'work-experience':
        return (
          <WorkExperienceForm
            workExperience={resumeData?.workExperience}
            updateArrayItem={(index, key, value) => updateArrayItem('workExperience', index, key, value)}
            addArrayItem={(newItem) => addArrayItem('workExperience', newItem)}
            removeArrayItem={(index) => removeArrayItem('workExperience', index)}
          />
        )

      case 'education-info':
        return (
          <EducationDetailsForm
            educationInfo={resumeData?.education}
            updateArrayItem={(index, key, value) => updateArrayItem('education', index, key, value)}
            addArrayItem={(newItem) => addArrayItem('education', newItem)}
            removeArrayItem={(index) => removeArrayItem('education', index)}
          />
        )

      case 'skills':
        return (
          <SkillsInfoForm 
            skillsInfo={resumeData?.skills}
            updateArrayItem={(index, key, value) => updateArrayItem('skills', index, key, value)}
            addArrayItem={(newItem) => addArrayItem('skills', newItem)}
            removeArrayItem={(index) => removeArrayItem('skills', index)}
          />
        )

      case 'projects':
        return (
          <ProjectsDetailsForm
            projectsInfo={resumeData?.projects}
            updateArrayItem={(index, key, value) => updateArrayItem('projects', index, key, value)}
            addArrayItem={(newItem) => addArrayItem('projects', newItem)}
            removeArrayItem={(index) => removeArrayItem('projects', index)}
          />
        )

      case 'certifications':
        return (
          <CertificationsDetailsForm
            certificationsInfo={resumeData?.certifications}
            updateArrayItem={(index, key, value) => updateArrayItem('certifications', index, key, value)}
            addArrayItem={(newItem) => addArrayItem('certifications', newItem)}
            removeArrayItem={(index) => removeArrayItem('certifications', index)}
          />
        )

        case 'additional-info':
        return (
          <AdditionalInfoForm
            languages={resumeData.languages}
            interests={resumeData.interests}
            updateArrayItem={(section, index, key, value) => updateArrayItem(section, index, key, value)}
            addArrayItem={(section, newItem) => addArrayItem(section, newItem)}
            removeArrayItem={(section, index) => removeArrayItem(section, index)}
          />
        )

      default:
        return null;
    }
  }

  const updateSection = (section, key, value) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value
      }
    }))
  }

  const updateArrayItem = (section, index, key, value) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];

      if(key === null){
        updatedArray[index] = value;
      } else {
        updatedArray[index] = {
          ...updatedArray[index],
          [key]: value
        }
      }
      return {
        ...prev,
        [section]: updatedArray
      }
    })
  }

  const addArrayItem = (section, newItem) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], newItem]
    }))
  }

  const removeArrayItem = (section, index) => {
    setResumeData((prev) => {
      const updatedArray = [...prev[section]];
      updatedArray.splice(index, 1);
      return {
        ...prev,
        [section]: updatedArray
      }
    })
  }

  const fetchResumeDetailsById = async () => {
    try {
      const response = await axiosInstance.get(RESUME_API_PATHS.RESUME.GET_BY_ID(resumeId));

      if(response.data && response.data.profileInfo) {
        const resumeInfo = response.data;

        setResumeData((prevState) => ({
          ...prevState,
          title: resumeInfo?.title || 'Untitled',
          template: resumeInfo?.template || prevState?.template,
          profileInfo: resumeInfo?.profileInfo || prevState?.profileInfo,
          contactInfo: resumeInfo?.contactInfo || prevState?.contactInfo,
          workExperience: resumeInfo?.workExperience || prevState?.workExperience,
          education: resumeInfo?.education || prevState?.education,
          skills: resumeInfo?.skills || prevState?.skills,
          projects: resumeInfo?.projects || prevState?.projects,
          certifications: resumeInfo?.certifications || prevState?.certifications,
          languages: resumeInfo?.languages || prevState?.languages,
          interests: resumeInfo?.interests || prevState?.interests,
        }));
      }
  } catch (error) {
      console.error("Error fetching resume details:", error);
      setErrorMsg(error.response?.data?.message || "Failed to fetch resume details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const uploadResumeImages = async () => {
    try {
      setIsLoading(true);

      const { element: cleanedElement, cleanup } = fixTailwindColors(resumeRef.current);
      
      try {
        const imageDataUrl = await captureElementAsImage(cleanedElement);

        const thumbnailFile = dataURLtoFile(
          imageDataUrl,
          `resume-${resumeId}.png`
        )
        
        const profileImageFile = resumeData.profileInfo?.profileImg || null
        const formdata = new FormData();
        if (thumbnailFile) {
          formdata.append('thumbnail', thumbnailFile);
        }
        if (profileImageFile) {
          formdata.append('profileImage', profileImageFile);
        }

        const uploadResponse = await axiosInstance.put(
          RESUME_API_PATHS.RESUME.UPLOAD_IMAGES(resumeId),
          formdata,
          {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          }
        )

        const { thumbnailLink, profilePreviewUrl } = uploadResponse.data.resume || uploadResponse.data;

        console.log("RESUME_DATA___", resumeData);

        await updateResumeDetails(thumbnailLink, profilePreviewUrl);

        toast.success("Resume images uploaded successfully");
        navigate(`/resume/resume-dashboard/`);
      } finally {
        cleanup(); // Restore original styles
      }

    } catch (error) {
      console.error("Error uploading resume images:", error);
      toast.error("Failed to upload resume images. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const updateResumeDetails = async (thumbnailLink, profilePreviewUrl) => {
    try {
      setIsLoading(true);
      const response = await axiosInstance.put(
        RESUME_API_PATHS.RESUME.UPDATE(resumeId),
        {
          ...resumeData,
          thumbnailLink: thumbnailLink || '',
          profileInfo: {
            ...resumeData.profileInfo,
            profilePreviewUrl: profilePreviewUrl || '',
          },
        }
      );

      if (response.status === 200) {
        toast.success("Resume details updated successfully");
      }
    } catch (error) {
      console.error("Error updating resume details:", error);
      toast.error("Failed to update resume details. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeleteResume = async () => {
    try {
      const response = await axiosInstance.delete(RESUME_API_PATHS.RESUME.DELETE(resumeId));
      
      // Log the response to debug
      console.log('Delete response:', response);
      
      // Check for success in different response formats
      if (response.status === 200 || response.status === 204 || 
          response.data?.success === true || 
          response.data?.message?.includes('deleted') ||
          response.data?.message?.includes('success')) {
        setOpenDeleteDialog(false); // Close the dialog
        toast.success('Resume deleted successfully!');
        // Small delay to show the success message before redirect
        setTimeout(() => {
          navigate('/resume/resume-dashboard');
        }, 1000);
      } else {
        toast.error('Failed to delete resume');
      }
    } catch (error) {
      console.error('Error deleting resume:', error);
      toast.error('An error occurred while deleting the resume');
    }
  };

  const handleDeleteClick = () => {
    setOpenDeleteDialog(true);
  };

  const handlePreviewModal = () => {
    setOpenPreviewModal(true);
  };

  const handleDownloadPDF = async () => {
    try {
      if (!resumeDownloadRef.current) {
        toast.error('Resume not ready for download');
        return;
      }

      toast.loading('Preparing download...', { id: 'download' });

      // Use html2canvas to capture the resume as image first
      const canvas = await html2canvas(resumeDownloadRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: 800,
        height: 1056,
        ignoreElements: (element) => {
          // Skip problematic elements
          return element.tagName === 'SCRIPT' || element.tagName === 'STYLE';
        },
        onclone: (clonedDoc) => {
          try {
            // Simple color fixing approach
            const elementsToFix = clonedDoc.querySelectorAll('*');
            elementsToFix.forEach(el => {
              if (el && el.style) {
                // Remove problematic Tailwind classes
                if (el.className && typeof el.className === 'string') {
                  el.className = el.className
                    .split(' ')
                    .filter(cls => !cls.includes('oklch') && !cls.includes('oklab'))
                    .join(' ');
                }
                
                // Override any problematic styles
                const style = el.getAttribute('style') || '';
                if (style.includes('oklch') || style.includes('oklab')) {
                  el.style.cssText = style
                    .replace(/oklch\([^)]*\)/g, '#374151')
                    .replace(/oklab\([^)]*\)/g, '#374151');
                }
              }
            });
          } catch (error) {
            console.warn('Color fixing skipped:', error);
          }
        }
      });

      // Convert to blob and download as image
      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${resumeData?.title || 'resume'}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success('Resume downloaded successfully!', { id: 'download' });
      }, 'image/png');

    } catch (error) {
      console.error('Error downloading resume:', error);
      toast.error('Failed to download resume', { id: 'download' });
    }
  };

  const handleDownloadPrint = () => {
    reactToPrintFn();
  };

  const handleThemeChange = ({ theme, colorPalette, colors }) => {
    setResumeData(prev => ({
      ...prev,
      template: {
        theme: theme,
        colorPallette: colorPalette
      }
    }));
    setOpenThemeSelector(false);
    toast.success('Theme updated successfully!');
  };

  const reactToPrintFn = useReactToPrint({contentRef: resumeDownloadRef});

  const updateBaseWidth = () => {}

  useEffect(() => {
    updateBaseWidth();
    window.addEventListener('resize', updateBaseWidth);

    if(resumeId) {
      fetchResumeDetailsById();
    }
    return () => {
      window.removeEventListener('resize', updateBaseWidth);
    }
  }, [resumeId]);


  return (
    <ResumeDashboardLayout>
      <div className='container mx-auto mt-5 px-4'>
        <div className='flex items-center justify-between gap-5 bg-white rounded-xl border border-purple-100 py-4 px-6 mb-6 shadow-sm hover:shadow-md transition-shadow duration-300'>
          <TitleInput 
          title={resumeData.title}
          setTitle={(title) => setResumeData((prev) => ({...prev, title: title}))}
          />

          <div className='flex items-center gap-2'>
            <button
            className='flex items-center gap-1.5 px-3 py-1.5 text-purple-600 bg-purple-50 hover:bg-purple-100 rounded-md transition-all duration-300 font-medium border border-purple-200 hover:border-purple-300 text-sm'
            onClick={() => setOpenThemeSelector(true)}>
              <LuPalette className='w-3.5 h-3.5'/>
              <span className='hidden sm:inline'>Change Theme</span>
              <span className='sm:hidden'>Theme</span>
            </button>

            <button
            className='flex items-center gap-1.5 px-3 py-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-all duration-300 font-medium border border-red-200 hover:border-red-300 text-sm'
            onClick={handleDeleteClick}>
              <LuTrash2 className='w-3.5 h-3.5'/>
              <span className='hidden sm:inline'>Delete</span>
            </button>

            <button
            className='flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 transition-all duration-300 font-medium shadow-sm hover:shadow-md text-sm'
            onClick={handlePreviewModal}>
              <LuDownload className='w-3.5 h-3.5'/>
              <span className='hidden sm:inline'>Preview & Download</span>
              <span className='sm:hidden'>Preview</span>
            </button>
          </div>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-5 h-[calc(100vh-200px)]'>
          <div className='bg-white rounded-lg border border-purple-100 overflow-hidden h-full flex flex-col'>

            <StepProgress progress = {progress} />
            <div className='flex-1 overflow-y-auto'>
              {renderForm()}
            </div>
            <div className='mx-5 border-t border-gray-100 pt-3'>
              {errorMsg && (
                <div className='flex items-center gap-2 text-[11px] font-medium text-amber-600 bg-amber-100 px-2 py-0.5 my-5 rounded'>
                  <LuCircleAlert className='text-md' />{errorMsg}
                </div>
              )}

              <div className='flex items-end justify-end gap-2 mt-3 mb-5'>
                <button className='flex items-center gap-1.5 px-3 py-1.5 text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-md transition-all duration-300 font-medium border border-gray-200 hover:border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm'
                onClick={goBack}
                disabled={isLoading}>
                  <LuArrowLeft className='w-3.5 h-3.5' />
                  Back
                </button>
                <button className='flex items-center gap-1.5 px-3 py-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded-md transition-all duration-300 font-medium border border-green-200 hover:border-green-300 disabled:opacity-50 disabled:cursor-not-allowed text-sm'
                onClick={uploadResumeImages}
                disabled={isLoading}>
                  <LuSave className='w-3.5 h-3.5' />
                  {isLoading ? 'Updating...' : 'Save & Exit'}
                </button>
                <button className='flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-md hover:from-purple-700 hover:to-blue-700 transition-all duration-300 font-medium shadow-sm hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed text-sm'
                onClick={validateAndNext}
                disabled={isLoading}>
                  {currentPage === 'additional-info' ? 'Preview & Download' : 'Next'}
                  {currentPage !== 'additional-info' && (
                    <LuArrowLeft className='w-3.5 h-3.5 rotate-180' />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div ref={resumeRef} className='h-full bg-white rounded-lg border border-purple-100 overflow-y-auto shadow-sm'>
            <div className='p-4'>
              <RenderResume 
                templateId={resumeData?.template?.theme || ''}
                resumeData={resumeData}
                colorPallette={resumeData?.template?.colorPallette || ''}
                containerWidth={baseWidth}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Theme Selector Modal */}
      <ThemeSelector
        isOpen={openThemeSelector}
        onClose={() => setOpenThemeSelector(false)}
        currentTheme={resumeData?.template?.theme || '01'}
        currentColorPalette={resumeData?.template?.colorPallette || 'aqua'}
        onApply={handleThemeChange}
      />

      {/* Preview Modal */}
      <PreviewModal
        isOpen={openPreviewModal}
        onClose={() => setOpenPreviewModal(false)}
        resumeData={resumeData}
        onDownloadPDF={handleDownloadPDF}
        onDownloadPrint={handleDownloadPrint}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={openDeleteDialog}
        onClose={() => setOpenDeleteDialog(false)}
        onConfirm={handleDeleteResume}
        title="Delete Resume"
        message="Are you sure you want to delete this resume? This action cannot be undone and all your work will be permanently lost."
        confirmText="Delete Resume"
        cancelText="Cancel"
        type="danger"
      />

      {/* Hidden element for PDF generation */}
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        <div ref={resumeDownloadRef}>
          <RenderResume 
            templateId={resumeData?.template?.theme || '01'}
            resumeData={resumeData}
            colorPallette={resumeData?.template?.colorPallette || 'aqua'}
            containerWidth={800}
          />
        </div>
      </div>
    </ResumeDashboardLayout>
  )
}

export default EditResume