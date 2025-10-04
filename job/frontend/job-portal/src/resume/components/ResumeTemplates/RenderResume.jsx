import React from 'react'
import TemplateOne from './TemplateOne'
import TemplateTwo from './TemplateTwo'
import TemplateThree from './TemplateThree'

const RenderResume = ({
    templateId,
    resumeData,
    colorPallette,
    containerWidth 
}) => {
    switch (templateId) {
        case '01':
            return (
                <TemplateOne
                    resumeData={resumeData}
                    colorPalette={colorPallette}
                    containerWidth={containerWidth}
                />
            )
        case '02':
            return (
                <TemplateTwo
                    resumeData={resumeData}
                    colorPalette={colorPallette}
                    containerWidth={containerWidth}
                />
            )
        case '03':
            return (
                <TemplateThree
                    resumeData={resumeData}
                    colorPalette={colorPallette}
                    containerWidth={containerWidth}
                />
            )
        default:
            return (
                <TemplateOne
                    resumeData={resumeData}
                    colorPalette={colorPallette}
                    containerWidth={containerWidth}
                />
            )
    }
}

export default RenderResume