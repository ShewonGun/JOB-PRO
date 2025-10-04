import React, { useRef } from 'react';
import { X, Download, Printer, FileImage } from 'lucide-react';
import Modal from './Modal';
import RenderResume from './ResumeTemplates/RenderResume';
import { useReactToPrint } from 'react-to-print';
import toast from 'react-hot-toast';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const PreviewModal = ({ 
  isOpen, 
  onClose, 
  resumeData, 
  onDownloadPDF, 
  onDownloadPrint 
}) => {
  const previewRef = useRef(null);

  const handleDownloadPDF = async () => {
    try {
      if (!previewRef.current) {
        toast.error('Preview not ready for download');
        return;
      }

      toast.loading('Generating PDF...', { id: 'pdf-download' });

      const canvas = await html2canvas(previewRef.current, {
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

      const imgData = canvas.toDataURL('image/png');
      
      // Create PDF
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [800, 1056]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 800, 1056);
      pdf.save(`${resumeData?.title || 'resume'}.pdf`);
      
      toast.success('PDF downloaded successfully!', { id: 'pdf-download' });

    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF', { id: 'pdf-download' });
    }
  };

  const handleDownloadImage = async () => {
    try {
      if (!previewRef.current) {
        toast.error('Preview not ready for download');
        return;
      }

      toast.loading('Preparing image download...', { id: 'image-download' });

      const canvas = await html2canvas(previewRef.current, {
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

      canvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${resumeData?.title || 'resume'}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        toast.success('Resume image downloaded successfully!', { id: 'image-download' });
      }, 'image/png');

    } catch (error) {
      console.error('Error downloading resume image:', error);
      toast.error('Failed to download resume image', { id: 'image-download' });
    }
  };

  const reactToPrintFn = useReactToPrint({
    contentRef: previewRef,
    documentTitle: resumeData?.title || 'resume'
  });

  const handlePrint = () => {
    reactToPrintFn();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} hideHeader={true}>
      <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-6xl w-full max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">Resume Preview</h3>
            <p className="text-sm text-gray-600 mt-1 font-medium">
              {resumeData?.title || 'Untitled Resume'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="group p-3 hover:bg-red-100 rounded-full transition-all duration-300 border border-transparent hover:border-red-200 focus:outline-none focus:ring-4 focus:ring-red-100"
          >
            <X className="w-5 h-5 text-gray-500 group-hover:text-red-600 transition-colors duration-300" />
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
          <button
            onClick={handleDownloadImage}
            className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-300 font-medium"
          >
            <FileImage className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xs font-semibold">Download Image</span>
          </button>
          
          <button
            onClick={handlePrint}
            className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-green-300 font-medium"
          >
            <Printer className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xs font-semibold">Print</span>
          </button>
          
          <button
            onClick={handleDownloadPDF}
            className="group flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 transition-all duration-300 transform hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-purple-300 font-medium"
          >
            <Download className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xs font-semibold">Download PDF</span>
          </button>
        </div>

        {/* Preview Content */}
        <div className="p-6 overflow-auto max-h-[calc(90vh-200px)]">
          <div className="flex justify-center">
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div ref={previewRef}>
                <RenderResume
                  templateId={resumeData?.template?.theme || '01'}
                  resumeData={resumeData}
                  colorPallette={resumeData?.template?.colorPallette || 'aqua'}
                  containerWidth={800}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200">
          <p className="text-sm text-gray-600 font-medium bg-gray-100 px-3 py-1 rounded-full">
            <span className="text-gray-800 font-semibold">Template:</span> {resumeData?.template?.theme || '01'} | 
            <span className="text-gray-800 font-semibold ml-2">Theme:</span> {resumeData?.template?.colorPallette || 'aqua'}
          </p>
          <button
            onClick={onClose}
            className="px-6 py-2 text-gray-600 hover:text-white hover:bg-gray-700 transition-all duration-300 rounded-lg border border-gray-300 hover:border-gray-700 font-medium focus:outline-none focus:ring-4 focus:ring-gray-200"
          >
            Close Preview
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default PreviewModal;
