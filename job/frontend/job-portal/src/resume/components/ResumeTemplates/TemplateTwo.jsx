import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Rss,
  Github,
  User,
  Linkedin,
  ExternalLink,
  Calendar
} from 'lucide-react';

const DEFAULT_THEME = {
  background: "#EBFDFF",
  light: "#A1F4FD", 
  medium: "#CEFAFE",
  accent: "#00B8DB",
  text: "#4A5565"
};

// Predefined color palettes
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
  if (typeof colorPalette === 'string') {
    colorPalette = COLOR_PALETTES[colorPalette] || COLOR_PALETTES['aqua'];
  }
  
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

// Section Header Component
const SectionHeader = ({ title, accentColor }) => (
  <div className="flex items-center mb-6">
    <h2 className="text-xl font-bold text-gray-800 mr-4">{title}</h2>
    <div 
      className="flex-1 h-0.5"
      style={{ backgroundColor: accentColor }}
    />
  </div>
);

// Contact Item Component for header
const ContactItem = ({ icon: Icon, text, accentColor }) => (
  <div className="flex items-center gap-2 text-sm text-gray-600">
    <Icon className="w-4 h-4" style={{ color: accentColor }} />
    <span className="break-all">{text}</span>
  </div>
);

// Experience Item Component
const ExperienceItem = ({ title, company, dateStart, dateEnd, description, accentColor, isLast }) => {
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

  return (
    <div className={`relative ${!isLast ? 'mb-8' : ''}`}>
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800">{title}</h3>
          <p className="text-base font-medium" style={{ color: accentColor }}>
            {company}
          </p>
        </div>
        <div 
          className="px-3 py-1 rounded-full text-sm font-medium text-white"
          style={{ backgroundColor: accentColor }}
        >
          {formatDate(dateStart)} - {formatDate(dateEnd)}
        </div>
      </div>
      {description && (
        <p className="text-sm text-gray-700 leading-relaxed mb-4">
          {description}
        </p>
      )}
      {!isLast && (
        <div 
          className="absolute left-0 bottom-0 w-full h-px"
          style={{ backgroundColor: `${accentColor}20` }}
        />
      )}
    </div>
  );
};

// Skill Item Component
const SkillItem = ({ name, progress = 3, accentColor }) => {
  const percentage = Math.min(Math.max(progress * 20, 0), 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">{name}</span>
        <span className="text-xs font-bold" style={{ color: accentColor }}>
          {percentage}%
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="h-2 rounded-full transition-all duration-500"
          style={{ 
            backgroundColor: accentColor,
            width: `${percentage}%`
          }}
        />
      </div>
    </div>
  );
};

// Project Card Component
const ProjectCard = ({ title, description, github, liveLink, accentColor }) => (
  <div className="mb-6 p-4 rounded-lg border" style={{ borderColor: `${accentColor}30` }}>
    <h3 className="text-base font-bold text-gray-800 mb-2">{title}</h3>
    {description && (
      <p className="text-sm text-gray-600 mb-3 leading-relaxed">{description}</p>
    )}
    <div className="flex gap-4">
      {github && (
        <a 
          href={github}
          className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
          style={{ color: accentColor }}
        >
          <Github className="w-3 h-3" />
          GitHub
        </a>
      )}
      {liveLink && (
        <a 
          href={liveLink}
          className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
          style={{ color: accentColor }}
        >
          <ExternalLink className="w-3 h-3" />
          Live Demo
        </a>
      )}
    </div>
  </div>
);

// Main Template Component
const TemplateTwo = ({ resumeData = {}, colorPalette, containerWidth = 800 }) => {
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
      <div className="min-h-[1056px] bg-white">
        {/* Header Section */}
        <div 
          className="px-8 py-8"
          style={{ backgroundColor: colors.background }}
        >
          <div className="flex items-center gap-8">
            {/* Profile Photo */}
            <div className="flex-shrink-0">
              <div 
                className="w-32 h-32 rounded-full border-4 flex items-center justify-center overflow-hidden"
                style={{ borderColor: colors.accent }}
              >
                {(resumeData?.profileInfo?.profilePreviewUrl || resumeData?.profileInfo?.profileImg) ? (
                  <img 
                    src={resumeData.profileInfo.profilePreviewUrl || resumeData.profileInfo.profileImg} 
                    alt="Profile" 
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <User className="w-16 h-16" style={{ color: colors.accent }} />
                )}
              </div>
            </div>

            {/* Name and Title */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {resumeData?.profileInfo?.fullName || 'Your Name'}
              </h1>
              <p className="text-xl font-medium mb-4" style={{ color: colors.accent }}>
                {resumeData?.profileInfo?.designation || 'Your Designation'}
              </p>
              
              {/* Contact Info */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                {resumeData?.contactInfo?.email && (
                  <ContactItem 
                    icon={Mail} 
                    text={resumeData.contactInfo.email} 
                    accentColor={colors.accent} 
                  />
                )}
                {resumeData?.contactInfo?.phone && (
                  <ContactItem 
                    icon={Phone} 
                    text={resumeData.contactInfo.phone} 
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
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="px-8 py-6">
          {/* Professional Summary */}
          {resumeData?.profileInfo?.summary && (
            <div className="mb-8">
              <SectionHeader text="Professional Summary" accentColor={colors.accent} />
              <p className="text-sm leading-relaxed text-gray-700">
                {resumeData.profileInfo.summary}
              </p>
            </div>
          )}

          <div className="grid grid-cols-3 gap-8">
            {/* Left Column */}
            <div className="col-span-2">
              {/* Work Experience */}
              {hasContent(resumeData?.workExperience) && (
                <div className="mb-8">
                  <SectionHeader text="Work Experience" accentColor={colors.accent} />
                  <div>
                    {resumeData.workExperience.map((exp, index) => 
                      (exp?.company || exp?.role) && (
                        <ExperienceItem
                          key={index}
                          title={exp.role || 'Position'}
                          company={exp.company}
                          dateStart={exp.startDate}
                          dateEnd={exp.endDate}
                          description={exp.description}
                          accentColor={colors.accent}
                          isLast={index === resumeData.workExperience.length - 1}
                        />
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Education */}
              {hasContent(resumeData?.education) && (
                <div className="mb-8">
                  <SectionHeader text="Education" accentColor={colors.accent} />
                  <div>
                    {resumeData.education.map((edu, index) => 
                      (edu?.institution || edu?.degree) && (
                        <ExperienceItem
                          key={index}
                          title={edu.degree || 'Degree'}
                          company={edu.institution}
                          dateStart={edu.startDate}
                          dateEnd={edu.endDate}
                          description={edu.description}
                          accentColor={colors.accent}
                          isLast={index === resumeData.education.length - 1}
                        />
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Projects */}
              {hasContent(resumeData?.projects) && (
                <div className="mb-8">
                  <SectionHeader text="Projects" accentColor={colors.accent} />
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
                        />
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column */}
            <div className="col-span-1">
              {/* Skills */}
              {hasContent(resumeData?.skills) && (
                <div className="mb-8">
                  <SectionHeader text="Skills" accentColor={colors.accent} />
                  <div>
                    {resumeData.skills.map((skill, index) => 
                      skill?.name && (
                        <SkillItem
                          key={index}
                          name={skill.name}
                          progress={skill.progress || 3}
                          accentColor={colors.accent}
                        />
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Languages */}
              {hasContent(resumeData?.languages) && (
                <div className="mb-8">
                  <SectionHeader text="Languages" accentColor={colors.accent} />
                  <div>
                    {resumeData.languages.map((language, index) => 
                      language?.name && (
                        <SkillItem
                          key={index}
                          name={language.name}
                          progress={language.proficiency || 3}
                          accentColor={colors.accent}
                        />
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {hasContent(resumeData?.certifications) && (
                <div className="mb-8">
                  <SectionHeader text="Certifications" accentColor={colors.accent} />
                  <div className="space-y-4">
                    {resumeData.certifications.map((cert, index) => 
                      cert?.title && (
                        <div key={index} className="p-3 rounded-lg" style={{ backgroundColor: colors.background }}>
                          <h4 className="text-sm font-bold text-gray-800">{cert.title}</h4>
                          {cert.issuer && (
                            <p className="text-xs text-gray-600 mt-1">{cert.issuer}</p>
                          )}
                          {cert.year && (
                            <p className="text-xs font-medium mt-1" style={{ color: colors.accent }}>
                              {cert.year}
                            </p>
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Interests */}
              {resumeData?.interests && resumeData.interests.length > 0 && (
                <div>
                  <SectionHeader text="Interests" accentColor={colors.accent} />
                  <div className="flex flex-wrap gap-2">
                    {resumeData.interests.map((interest, index) => 
                      interest && (
                        <span 
                          key={index}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            backgroundColor: colors.medium,
                            color: colors.text
                          }}
                        >
                          {interest}
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateTwo;
