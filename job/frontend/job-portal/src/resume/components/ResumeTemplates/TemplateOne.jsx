import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Rss,
  Github,
  User,
  Linkedin,
  ExternalLink
} from 'lucide-react';

const DEFAULT_THEME = {
  background: "#EBFDFF",
  light: "#A1F4FD", 
  medium: "#CEFAFE",
  accent: "#00B8DB",
  text: "#4A5565"
};

// Predefined color palettes - matches ThemeSelector
const COLOR_PALETTES = {
  'aqua': ["#EBFDFF", "#A1F4FD", "#CEFAFE", "#00B8DB", "#4A5565"],
  'emerald': ["#ECFDF5", "#A7F3D0", "#6EE7B7", "#10B981", "#374151"],
  'purple': ["#F3E8FF", "#C4B5FD", "#A78BFA", "#8B5CF6", "#374151"],
  'orange': ["#FFF7ED", "#FED7AA", "#FB923C", "#EA580C", "#374151"],
  'rose': ["#FFF1F2", "#FECACA", "#F87171", "#EF4444", "#374151"],
  'blue': ["#EFF6FF", "#BFDBFE", "#93C5FD", "#3B82F6", "#374151"],
  'indigo': ["#EEF2FF", "#C7D2FE", "#A5B4FC", "#6366F1", "#374151"],
  'teal': ["#F0FDFA", "#99F6E4", "#5EEAD4", "#14B8A6", "#374151"],
  'amber': ["#FFFBEB", "#FDE68A", "#F59E0B", "#D97706", "#374151"],
  'slate': ["#F8FAFC", "#E2E8F0", "#94A3B8", "#475569", "#1E293B"]
};

// Utility function for safe color access
const getThemeColor = (colorPalette, key) => {
  // If colorPalette is a string (palette ID), get the colors array
  if (typeof colorPalette === 'string') {
    colorPalette = COLOR_PALETTES[colorPalette] || COLOR_PALETTES['aqua'];
  }
  
  // If colorPalette is an array and has enough colors
  if (Array.isArray(colorPalette) && colorPalette.length >= 5) {
    const colorMap = {
      background: colorPalette[0],
      light: colorPalette[1],
      medium: colorPalette[2],
      accent: colorPalette[3],
      text: colorPalette[4]
    };
    return colorMap[key];
  }
  
  return DEFAULT_THEME[key];
};

// Section Title Component
const SectionTitle = ({ text, accentColor }) => (
  <div className="relative w-fit mb-4">
    <div 
      className="absolute bottom-0 left-0 w-full h-2 rounded-sm"
      style={{ backgroundColor: accentColor }}
    />
    <h2 className="relative font-bold text-sm tracking-wider uppercase text-gray-800">
      {text}
    </h2>
  </div>
);

// Contact Item Component
const ContactItem = ({ icon: Icon, text, accentColor }) => (
  <div className="flex items-start gap-3 mb-3 group">
    <div className="flex-shrink-0 mt-0.5">
      <Icon 
        className="w-4 h-4 transition-colors duration-200" 
        style={{ color: accentColor }} 
      />
    </div>
    <span className="text-sm break-all leading-relaxed text-gray-700 min-w-0 flex-1">
      {text}
    </span>
  </div>
);

// Progress Bar Component
const SkillBar = ({ label, progress = 3, accentColor }) => {
  const percentage = Math.min(Math.max(progress * 20, 0), 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">
          {label}
        </span>
        <span className="text-xs font-semibold" style={{ color: accentColor }}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-white rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-500 ease-out"
          style={{ 
            backgroundColor: accentColor,
            width: `${percentage}%`
          }}
        />
      </div>
    </div>
  );
};

// Date formatting utility
const formatDate = (dateString) => {
  if (!dateString) return 'Present';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${year}`;
  } catch {
    return dateString;
  }
};

// Timeline Item Component
const TimelineItem = ({ title, subtitle, dateStart, dateEnd, description, accentColor, lightColor }) => (
  <div className="relative pl-6 pb-8 last:pb-0">
    <div 
      className="absolute left-0 top-1 w-3 h-3 rounded-full border-2 bg-white"
      style={{ borderColor: accentColor }}
    />
    <div 
      className="absolute left-[5px] top-5 w-0.5 bottom-0"
      style={{ backgroundColor: lightColor }}
    />
    
    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
      <div className="flex-1">
        <h3 className="text-base font-bold text-gray-800 leading-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm font-medium mt-1" style={{ color: accentColor }}>
            {subtitle}
          </p>
        )}
      </div>
      <span 
        className="text-xs px-3 py-1 rounded-full font-medium bg-white border mt-2 sm:mt-0"
        style={{ 
          borderColor: lightColor,
          color: accentColor
        }}
      >
        {formatDate(dateStart)} - {formatDate(dateEnd)}
      </span>
    </div>
    
    {description && (
      <p className="text-sm text-gray-600 leading-relaxed">
        {description}
      </p>
    )}
  </div>
);

// Project Card Component
const ProjectCard = ({ title, description, github, liveLink, accentColor, lightColor }) => (
  <div 
    className="border-l-4 pl-4 py-3 mb-6 rounded-r-lg bg-gradient-to-r from-gray-50 to-transparent"
    style={{ borderColor: accentColor }}
  >
    <h3 className="text-base font-bold mb-2 text-gray-800">
      {title}
    </h3>
    
    {description && (
      <p className="text-sm text-gray-600 mb-4 leading-relaxed">
        {description}
      </p>
    )}
    
    <div className="flex gap-4">
      {github && (
        <a 
          href={github}
          className="inline-flex items-center gap-1 text-sm font-medium hover:underline transition-colors duration-200"
          style={{ color: accentColor }}
        >
          <Github className="w-3 h-3" />
          GitHub
        </a>
      )}
      {liveLink && (
        <a 
          href={liveLink}
          className="inline-flex items-center gap-1 text-sm font-medium hover:underline transition-colors duration-200"
          style={{ color: accentColor }}
        >
          <ExternalLink className="w-3 h-3" />
          Live Demo
        </a>
      )}
    </div>
  </div>
);

// Certification Card Component
const CertificationCard = ({ title, issuer, year, backgroundColor, accentColor, lightColor }) => (
  <div 
    className="p-4 rounded-lg border transition-all duration-200"
    style={{ 
      backgroundColor: backgroundColor,
      borderColor: lightColor
    }}
  >
    <div className="flex justify-between items-start">
      <div className="flex-1">
        <h3 className="text-sm font-bold text-gray-800 leading-tight">
          {title}
        </h3>
        {issuer && (
          <p className="text-sm text-gray-600 mt-1">
            {issuer}
          </p>
        )}
      </div>
      {year && (
        <span 
          className="text-xs font-bold px-3 py-1 rounded-full text-white ml-3"
          style={{ backgroundColor: accentColor }}
        >
          {year}
        </span>
      )}
    </div>
  </div>
);

// Interest Tag Component
const InterestTag = ({ interest, backgroundColor, textColor }) => (
  <span 
    className="px-3 py-1.5 rounded-full text-xs font-medium transition-transform duration-200 hover:scale-105"
    style={{ 
      backgroundColor: backgroundColor,
      color: textColor
    }}
  >
    {interest}
  </span>
);

// Main Template Component
const TemplateOne = ({ resumeData = {}, colorPalette, containerWidth = 800 }) => {
  const resumeRef = useRef(null);
  const [scale, setScale] = useState(1);

  const colors = {
    background: getThemeColor(colorPalette, 'background'),
    light: getThemeColor(colorPalette, 'light'),
    medium: getThemeColor(colorPalette, 'medium'),
    accent: getThemeColor(colorPalette, 'accent'),
    text: getThemeColor(colorPalette, 'text')
  };

  useEffect(() => {
    if (resumeRef.current && containerWidth) {
      const baseWidth = 800;
      setScale(containerWidth / baseWidth);
    }
  }, [containerWidth]);

  // Helper function to check if section has content
  const hasContent = (section) => {
    return section && section.length > 0 && section.some(item => 
      Object.values(item || {}).some(value => value && value.toString().trim())
    );
  };

  return (
    <div 
      className="bg-white overflow-hidden"
      ref={resumeRef}
      style={{ 
        transform: `scale(${scale})`, 
        transformOrigin: 'top left'
      }}
    >
      <div className="min-h-[1056px] bg-white relative">
        {/* Decorative Background Elements */}
        <div 
          className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-8"
          style={{ backgroundColor: colors.light }}
        />
        <div 
          className="absolute bottom-0 left-0 w-56 h-56 rounded-full opacity-5"
          style={{ backgroundColor: colors.accent }}
        />
        
        <div className="flex h-full">
          {/* LEFT SIDEBAR */}
          <div 
            className="w-1/3 p-6 overflow-hidden"
            style={{ backgroundColor: colors.background }}
          >
            
            {/* Profile Section */}
            <div className="text-center mb-8">
              {/* Debug: Log profile data */}
              {console.log('Profile Data:', resumeData?.profileInfo)}
              {console.log('Profile Preview URL:', resumeData?.profileInfo?.profilePreviewUrl)}
              {console.log('Profile Img:', resumeData?.profileInfo?.profileImg)}
              
              <div 
                className="w-32 h-32 mx-auto mb-5 rounded-full border-4 flex items-center justify-center overflow-hidden"
                style={{ 
                  backgroundColor: colors.medium, 
                  borderColor: colors.accent 
                }}
              >
                {(resumeData?.profileInfo?.profilePreviewUrl || resumeData?.profileInfo?.profileImg) ? (
                  <img 
                    src={resumeData.profileInfo.profilePreviewUrl || resumeData.profileInfo.profileImg} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                    onError={(e) => {
                      console.log('Image failed to load:', e.target.src);
                      console.log('Full resumeData:', resumeData);
                      e.target.style.display = 'none';
                    }}
                    onLoad={(e) => {
                      console.log('Image loaded successfully:', e.target?.src);
                    }}
                  />
                ) : (
                  <div>
                    <User className="w-14 h-14" style={{ color: colors.accent }} />
                    <div style={{ fontSize: '8px', color: colors.text, marginTop: '4px' }}>
                      No image URL found
                    </div>
                  </div>
                )}
              </div>
              
              <h1 className="text-xl font-bold mb-2 text-gray-800">
                {resumeData?.profileInfo?.fullName || 'Your Name'}
              </h1>
              
              <p className="text-base font-medium mb-4" style={{ color: colors.accent }}>
                {resumeData?.profileInfo?.designation || 'Your Designation'}
              </p>
            </div>

            {/* Contact Information */}
            <div className="mb-8">
              <SectionTitle text="Contact" accentColor={colors.accent} />
              <div className="space-y-1 overflow-hidden">
                {resumeData?.contactInfo?.phone && (
                  <ContactItem 
                    icon={Phone} 
                    text={resumeData.contactInfo.phone} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.email && (
                  <ContactItem 
                    icon={Mail} 
                    text={resumeData.contactInfo.email} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.location && (
                  <ContactItem 
                    icon={MapPin} 
                    text={resumeData.contactInfo.location} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.linkedIn && (
                  <ContactItem 
                    icon={Linkedin} 
                    text={resumeData.contactInfo.linkedIn} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.github && (
                  <ContactItem 
                    icon={Github} 
                    text={resumeData.contactInfo.github} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.website && (
                  <ContactItem 
                    icon={Rss} 
                    text={resumeData.contactInfo.website} 
                    accentColor={colors.accent} 
                  />
                )}
              </div>
            </div>

            {/* Skills Section */}
            {hasContent(resumeData?.skills) && (
              <div className="mb-8">
                <SectionTitle text="Skills" accentColor={colors.accent} />
                <div>
                  {resumeData.skills.map((skill, index) => 
                    skill?.name && (
                      <SkillBar
                        key={index}
                        label={skill.name}
                        progress={skill.progress || 3}
                        accentColor={colors.accent}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            {/* Languages Section */}
            {hasContent(resumeData?.languages) && (
              <div className="mb-8">
                <SectionTitle text="Languages" accentColor={colors.accent} />
                <div>
                  {resumeData.languages.map((language, index) => 
                    language?.name && (
                      <SkillBar
                        key={index}
                        label={language.name}
                        progress={language.proficiency || 3}
                        accentColor={colors.accent}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            {/* Interests Section */}
            {resumeData?.interests && resumeData.interests.length > 0 && (
              <div>
                <SectionTitle text="Interests" accentColor={colors.accent} />
                <div className="flex flex-wrap gap-2">
                  {resumeData.interests.map((interest, index) => 
                    interest && (
                      <InterestTag
                        key={index}
                        interest={interest}
                        backgroundColor={colors.medium}
                        textColor={colors.text}
                      />
                    )
                  )}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT MAIN CONTENT */}
          <div className="w-2/3 p-6">
            
            {/* Professional Summary */}
            {resumeData?.profileInfo?.summary && (
              <div className="mb-8">
                <SectionTitle text="Professional Summary" accentColor={colors.accent} />
                <p className="text-sm leading-relaxed text-gray-700">
                  {resumeData.profileInfo.summary}
                </p>
              </div>
            )}

            {/* Work Experience */}
            {hasContent(resumeData?.workExperience) && (
              <div className="mb-8">
                <SectionTitle text="Work Experience" accentColor={colors.accent} />
                <div>
                  {resumeData.workExperience.map((exp, index) => 
                    (exp?.company || exp?.role) && (
                      <TimelineItem
                        key={index}
                        title={exp.role || 'Position'}
                        subtitle={exp.company}
                        dateStart={exp.startDate}
                        dateEnd={exp.endDate}
                        description={exp.description}
                        accentColor={colors.accent}
                        lightColor={colors.light}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            {/* Education */}
            {hasContent(resumeData?.education) && (
              <div className="mb-8">
                <SectionTitle text="Education" accentColor={colors.accent} />
                <div>
                  {resumeData.education.map((edu, index) => 
                    (edu?.institution || edu?.degree) && (
                      <TimelineItem
                        key={index}
                        title={edu.degree || 'Degree'}
                        subtitle={edu.institution}
                        dateStart={edu.startDate}
                        dateEnd={edu.endDate}
                        description={edu.description}
                        accentColor={colors.accent}
                        lightColor={colors.light}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            {/* Projects */}
            {hasContent(resumeData?.projects) && (
              <div className="mb-8">
                <SectionTitle text="Projects" accentColor={colors.accent} />
                <div>
                  {resumeData.projects.map((project, index) => 
                    project?.title && (
                      <ProjectCard
                        key={index}
                        title={project.title}
                        description={project.description}
                        github={project.github}
                        liveLink={project.liveLink}
                        accentColor={colors.accent}
                        lightColor={colors.light}
                      />
                    )
                  )}
                </div>
              </div>
            )}

            {/* Certifications */}
            {hasContent(resumeData?.certifications) && (
              <div>
                <SectionTitle text="Certifications" accentColor={colors.accent} />
                <div className="grid grid-cols-1 gap-4">
                  {resumeData.certifications.map((cert, index) => 
                    cert?.title && (
                      <CertificationCard
                        key={index}
                        title={cert.title}
                        issuer={cert.issuer}
                        year={cert.year}
                        backgroundColor={colors.background}
                        accentColor={colors.accent}
                        lightColor={colors.medium}
                      />
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateOne;