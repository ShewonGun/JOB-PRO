import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Github,
  User,
  Linkedin,
  ExternalLink,
  Calendar,
  Award,
  Globe,
  Star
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

// Creative Header Component
const CreativeHeader = ({ resumeData, colors }) => (
  <div 
    className="relative px-8 py-12 text-center"
    style={{ backgroundColor: colors.accent }}
  >
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-4 left-4 w-20 h-20 rounded-full border-2 border-white"></div>
      <div className="absolute bottom-4 right-4 w-16 h-16 rounded-full border-2 border-white"></div>
      <div className="absolute top-1/2 left-8 w-8 h-8 rounded-full bg-white"></div>
    </div>
    
    <div className="relative z-10">
      {/* Profile Photo */}
      <div className="mb-6 flex justify-center">
        <div className="w-36 h-36 rounded-full border-4 border-white flex items-center justify-center overflow-hidden bg-white/20">
          {(resumeData?.profileInfo?.profilePreviewUrl || resumeData?.profileInfo?.profileImg) ? (
            <img 
              src={resumeData.profileInfo.profilePreviewUrl || resumeData.profileInfo.profileImg} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-20 h-20 text-white" />
          )}
        </div>
      </div>

      {/* Name and Title */}
      <h1 className="text-5xl font-bold text-white mb-3">
        {resumeData?.profileInfo?.fullName || 'Your Name'}
      </h1>
      <p className="text-xl text-white/90 mb-6 font-light">
        {resumeData?.profileInfo?.designation || 'Your Designation'}
      </p>

      {/* Contact Bar */}
      <div className="flex justify-center items-center gap-8 text-white/90">
        {resumeData?.contactInfo?.email && (
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4" />
            <span className="text-sm">{resumeData.contactInfo.email}</span>
          </div>
        )}
        {resumeData?.contactInfo?.phone && (
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            <span className="text-sm">{resumeData.contactInfo.phone}</span>
          </div>
        )}
        {resumeData?.contactInfo?.location && (
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{resumeData.contactInfo.location}</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

// Creative Section Header
const CreativeSectionHeader = ({ title, icon: Icon, accentColor }) => (
  <div className="flex items-center mb-6">
    <div 
      className="flex items-center justify-center w-10 h-10 rounded-full mr-4"
      style={{ backgroundColor: accentColor }}
    >
      <Icon className="w-5 h-5 text-white" />
    </div>
    <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
    <div className="flex-1 ml-4">
      <div 
        className="h-0.5 w-full"
        style={{ backgroundColor: `${accentColor}30` }}
      />
    </div>
  </div>
);

// Timeline Item Component
const TimelineItem = ({ title, subtitle, date, description, accentColor, isLast }) => {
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
    <div className="relative pl-8 pb-8">
      {/* Timeline dot */}
      <div 
        className="absolute left-0 top-2 w-4 h-4 rounded-full border-4 border-white"
        style={{ backgroundColor: accentColor }}
      />
      
      {/* Timeline line */}
      {!isLast && (
        <div 
          className="absolute left-2 top-6 w-0.5 h-full"
          style={{ backgroundColor: `${accentColor}30` }}
        />
      )}

      <div className="ml-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-gray-800">{title}</h3>
            <p className="text-base font-medium" style={{ color: accentColor }}>
              {subtitle}
            </p>
          </div>
          <span 
            className="px-3 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: accentColor }}
          >
            {formatDate(date)}
          </span>
        </div>
        {description && (
          <p className="text-sm text-gray-700 leading-relaxed mt-2">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};

// Creative Skill Card
const CreativeSkillCard = ({ name, progress = 3, accentColor }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < progress);
  
  return (
    <div 
      className="p-4 rounded-lg text-center"
      style={{ backgroundColor: `${accentColor}10` }}
    >
      <h4 className="text-sm font-bold text-gray-800 mb-2">{name}</h4>
      <div className="flex justify-center gap-1">
        {stars.map((filled, index) => (
          <Star 
            key={index} 
            className={`w-3 h-3 ${filled ? 'fill-current' : ''}`}
            style={{ color: accentColor }}
          />
        ))}
      </div>
    </div>
  );
};

// Creative Project Card
const CreativeProjectCard = ({ title, description, github, liveLink, accentColor }) => (
  <div 
    className="p-6 rounded-xl border-2 relative overflow-hidden"
    style={{ borderColor: `${accentColor}30` }}
  >
    <div 
      className="absolute top-0 right-0 w-20 h-20 rounded-full -translate-y-10 translate-x-10 opacity-20"
      style={{ backgroundColor: accentColor }}
    />
    
    <h3 className="text-lg font-bold text-gray-800 mb-3">{title}</h3>
    {description && (
      <p className="text-sm text-gray-600 mb-4 leading-relaxed">{description}</p>
    )}
    
    <div className="flex gap-4">
      {github && (
        <a 
          href={github}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium text-white hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          <Github className="w-3 h-3" />
          GitHub
        </a>
      )}
      {liveLink && (
        <a 
          href={liveLink}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border hover:opacity-90"
          style={{ 
            borderColor: accentColor,
            color: accentColor
          }}
        >
          <ExternalLink className="w-3 h-3" />
          Live Demo
        </a>
      )}
    </div>
  </div>
);

// Creative Interest Tag
const CreativeInterestTag = ({ interest, accentColor }) => (
  <span 
    className="px-4 py-2 rounded-full text-sm font-medium text-white"
    style={{ backgroundColor: accentColor }}
  >
    {interest}
  </span>
);

// Main Template Component
const TemplateThree = ({ resumeData = {}, colorPalette, containerWidth = 800 }) => {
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
        {/* Creative Header */}
        <CreativeHeader resumeData={resumeData} colors={colors} />

        {/* Main Content */}
        <div className="px-8 py-8">
          {/* Professional Summary */}
          {resumeData?.profileInfo?.summary && (
            <div className="mb-10">
              <CreativeSectionHeader 
                title="About Me" 
                icon={User} 
                accentColor={colors.accent} 
              />
              <div 
                className="p-6 rounded-xl text-center italic"
                style={{ backgroundColor: colors.background }}
              >
                <p className="text-base leading-relaxed text-gray-700">
                  "{resumeData.profileInfo.summary}"
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-3 gap-10">
            {/* Left Column */}
            <div className="col-span-2">
              {/* Work Experience */}
              {hasContent(resumeData?.workExperience) && (
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Experience" 
                    icon={Award} 
                    accentColor={colors.accent} 
                  />
                  <div>
                    {resumeData.workExperience.map((exp, index) => 
                      (exp?.company || exp?.role) && (
                        <TimelineItem
                          key={index}
                          title={exp.role || 'Position'}
                          subtitle={exp.company}
                          date={exp.startDate}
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
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Education" 
                    icon={Calendar} 
                    accentColor={colors.accent} 
                  />
                  <div>
                    {resumeData.education.map((edu, index) => 
                      (edu?.institution || edu?.degree) && (
                        <TimelineItem
                          key={index}
                          title={edu.degree || 'Degree'}
                          subtitle={edu.institution}
                          date={edu.startDate}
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
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Projects" 
                    icon={Globe} 
                    accentColor={colors.accent} 
                  />
                  <div className="grid gap-6">
                    {resumeData.projects.map((project, index) => 
                      project?.title && (
                        <CreativeProjectCard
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
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Skills" 
                    icon={Star} 
                    accentColor={colors.accent} 
                  />
                  <div className="grid gap-3">
                    {resumeData.skills.map((skill, index) => 
                      skill?.name && (
                        <CreativeSkillCard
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
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Languages" 
                    icon={Globe} 
                    accentColor={colors.accent} 
                  />
                  <div className="grid gap-3">
                    {resumeData.languages.map((language, index) => 
                      language?.name && (
                        <CreativeSkillCard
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
                <div className="mb-10">
                  <CreativeSectionHeader 
                    title="Certifications" 
                    icon={Award} 
                    accentColor={colors.accent} 
                  />
                  <div className="space-y-4">
                    {resumeData.certifications.map((cert, index) => 
                      cert?.title && (
                        <div 
                          key={index} 
                          className="p-4 rounded-lg border-l-4"
                          style={{ 
                            backgroundColor: colors.background,
                            borderLeftColor: colors.accent
                          }}
                        >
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
                  <CreativeSectionHeader 
                    title="Interests" 
                    icon={Star} 
                    accentColor={colors.accent} 
                  />
                  <div className="flex flex-wrap gap-3">
                    {resumeData.interests.map((interest, index) => 
                      interest && (
                        <CreativeInterestTag
                          key={index}
                          interest={interest}
                          accentColor={colors.accent}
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
    </div>
  );
};

export default TemplateThree;
