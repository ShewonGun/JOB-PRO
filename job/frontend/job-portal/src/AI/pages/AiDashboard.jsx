import React from 'react'
import { LuPlus } from 'react-icons/lu'
import { Brain } from 'lucide-react'
import { CARD_BG } from "../../utils/data"
import toast from 'react-hot-toast'
import AiDashboardLayout from '../components/AiDashboardLayout'
import AiSummaryCard from '../components/AiSummaryCard'
import CreateSessionModal from '../components/CreateSessionModal'
import EditSessionModal from '../components/EditSessionModal'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useEffect } from 'react'
import axiosInstance from '../../utils/axiosInstance'
import { API_PATHS } from '../../utils/apiPaths'
import moment from 'moment'

const AiDashboard = () => {
  const navigate = useNavigate()

  const [openCreateModal, setOpenCreateModal] = useState(false)
  const [openEditModal, setOpenEditModal] = useState(false)
  const [editSessionData, setEditSessionData] = useState(null)
  const [sessions, setSessions] = useState([])

  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    open: false,
    data: null
  })

  const fetchAllSessions = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.SESSION.GET_ALL)
      console.log("Full Sessions response:", response)
      console.log("Sessions response data:", response.data)
      console.log("Type of response.data:", typeof response.data)
      console.log("Is response.data an array:", Array.isArray(response.data))
      
      // More robust response handling
      let sessionsArray = [];
      
      if (response.data) {
        if (Array.isArray(response.data)) {
          sessionsArray = response.data;
        } else if (response.data.sessions && Array.isArray(response.data.sessions)) {
          sessionsArray = response.data.sessions;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          sessionsArray = response.data.data;
        } else {
          console.warn("Unexpected API response structure:", response.data);
          sessionsArray = [];
        }
      }
      
      console.log("Final sessions array:", sessionsArray);
      setSessions(sessionsArray);
      
    } catch (error) {
      console.error("Error fetching sessions:", error)
      setSessions([]) // Set empty array on error
    }
  }

  const deleteSession = async (sessionData) => {
    try {
      await axiosInstance.delete(API_PATHS.SESSION.DELETE(sessionData._id));
      toast.success('Session deleted successfully!');
      // Refresh the sessions list
      fetchAllSessions();
      // Close the delete alert
      setOpenDeleteAlert({
        open: false,
        data: null
      });
    } catch (error) {
      console.error('Error deleting session:', error);
      toast.error(error.response?.data?.message || 'Failed to delete session');
    }
  }

  const handleSessionCreated = (newSession) => {
    // Refresh the sessions list after creating a new one
    fetchAllSessions();
  }

  const handleSessionUpdated = (updatedSession) => {
    // Refresh the sessions list after updating a session
    fetchAllSessions();
  }

  const handleEditSession = (sessionData) => {
    setEditSessionData(sessionData);
    setOpenEditModal(true);
  }

  useEffect(() => {
    fetchAllSessions()
  }, [])

  
  return (
    <AiDashboardLayout>
      <div className='container mx-auto pt-3 pb-4'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-7 pt-1 pb-6 px-4 md:px-0'>

          {(() => {
            console.log("Render - sessions:", sessions);
            console.log("Render - typeof sessions:", typeof sessions);
            console.log("Render - Array.isArray(sessions):", Array.isArray(sessions));
            
            if (!Array.isArray(sessions)) {
              console.warn("Sessions is not an array, showing empty state");
              return (
                <div className="col-span-full text-center py-12">
                  <div className="text-gray-500 mb-4">
                    <Brain className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-semibold mb-2">No AI Sessions Yet</h3>
                    <p className="text-gray-400">Create your first AI interview session to get started!</p>
                  </div>
                </div>
              );
            }

            if (sessions.length === 0) {
              return (
                <div className="col-span-full text-center py-12">
                  <div className="text-gray-500 mb-4">
                    <Brain className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-semibold mb-2">No AI Sessions Yet</h3>
                    <p className="text-gray-400">Create your first AI interview session to get started!</p>
                  </div>
                </div>
              );
            }

            return sessions.map((data, index) => (
              <AiSummaryCard
                key={data?._id || index}
                colors={CARD_BG[index % CARD_BG.length]}
                role={data?.role || ''}
                topicToFocus={data?.topicToFocus || ''}
                experience= {data?.experience || '-'}
                questions={data?.questions?.length || '-'}
                description={data?.description || ''}
                lastUpdated={data?.updatedAt ? moment(data.updatedAt).format('Do MMM YYYY') : ''}
                onSelect={() => navigate(`/interview-prep/${data?._id}`)}
                onEdit={() => handleEditSession(data)}
                onDelete={() => {
                  setOpenDeleteAlert({
                    open: true,
                    data: data
                  })
                }}
              />
            ));
          })()}
        </div>

        <button 
          className='h-12 w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 to-orange-600 text-sm font-semibold text-white px-6 py-3 rounded-full hover:from-orange-600 hover:to-orange-700 hover:shadow-lg hover:shadow-orange-300/50 transition-all duration-200 fixed bottom-10 md:bottom-20 right-10 md:right-20 z-50'
          onClick={() => {
            setOpenCreateModal(true)
          }}
        >
          <LuPlus className='text-lg' />
          <span className='hidden md:inline'>Add New</span>
        </button>
      </div>

      {/* Create Session Modal */}
      <CreateSessionModal
        isOpen={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        onSuccess={handleSessionCreated}
      />

      {/* Edit Session Modal */}
      <EditSessionModal
        isOpen={openEditModal}
        onClose={() => {
          setOpenEditModal(false);
          setEditSessionData(null);
        }}
        onSuccess={handleSessionUpdated}
        sessionData={editSessionData}
      />

      {/* Delete Confirmation Modal */}
      {openDeleteAlert.open && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 mx-4 max-w-md w-full shadow-2xl">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 18.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Delete Session</h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete the session "{openDeleteAlert.data?.role}"? This action cannot be undone.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setOpenDeleteAlert({ open: false, data: null })}
                  className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteSession(openDeleteAlert.data)}
                  className="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AiDashboardLayout>
  )
}

export default AiDashboard