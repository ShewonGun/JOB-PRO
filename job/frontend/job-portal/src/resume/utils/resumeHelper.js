import html2canvas from 'html2canvas';

// get lightest average color
export const getLightColorFromImage =  (imgUrl) => {
    return new Promise((resolve, reject) => {
        if (!imgUrl || typeof imgUrl !== 'string') {
            return reject(new Error('Invalid image URL'));
        }

        const img = new Image();

        if( !imgUrl.startsWith('data:')) {
            img.crossOrigin = 'Anonymous'; // Handle CORS for external images
        }

        img.src = imgUrl;

        img.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let r = 0, g = 0, b = 0, count = 0;

            for (let i = 0; i < imageData.length; i += 4) {
                const red = imageData[i];
                const green = imageData[i + 1];
                const blue = imageData[i + 2];
                const brightness = (red + green + blue) / 3;

                if (brightness > 180) { // Adjust threshold for light colors
                    r += red;
                    g += green;
                    b += blue;
                    count++;
                }
            }

            if (count === 0) {
                resolve('#ffffff'); // Default to white if no light colors found
            } else {
                resolve(`rgb(${Math.floor(r / count)}, ${Math.floor(g / count)}, ${Math.floor(b / count)})`);
            }
        };

        img.onerror = (e) => {
            console.error('Error loading image:', e);
            reject(new Error('Failed to load image'));
        };
    });
};


export const fixTailwindColors = (element) => {
    if (!element || !element.querySelectorAll) {
        console.warn('Invalid element passed to fixTailwindColors');
        return;
    }

    // Store original styles to restore later
    const originalStyles = new Map();
    const originalClassNames = new Map();
    
    // First, get all elements including the root element
    const allElements = [element, ...element.querySelectorAll('*')];
    
    allElements.forEach((el) => {
        // Check if el is a proper DOM element
        if (!el || typeof el.getAttribute !== 'function') {
            return; // Skip non-DOM elements
        }

        try {
            // Store original state
            const originalStyleAttr = el.getAttribute('style') || '';
            let originalClassName;
            
            // Handle different types of className properties
            if (typeof el.className === 'string' || el.className === '') {
                originalClassName = el.className;
            } else if (el.className && el.className.baseVal !== undefined) {
                // SVG elements have className.baseVal
                originalClassName = { baseVal: el.className.baseVal };
            } else {
                originalClassName = '';
            }
            
            originalStyles.set(el, originalStyleAttr);
            originalClassNames.set(el, originalClassName);

            // Remove all Tailwind classes that might contain oklch colors
            if (typeof el.className === 'string') {
                el.className = el.className
                    .split(' ')
                    .filter(cls => !cls.startsWith('bg-') && 
                                  !cls.startsWith('text-') && 
                                  !cls.startsWith('border-') &&
                                  !cls.startsWith('ring-') &&
                                  !cls.startsWith('shadow-') &&
                                  !cls.startsWith('from-') &&
                                  !cls.startsWith('to-') &&
                                  !cls.startsWith('via-'))
                    .join(' ');
            } else if (el.className && el.className.baseVal !== undefined) {
                // Handle SVG elements which have className.baseVal
                try {
                    const classList = el.className.baseVal || '';
                    el.className.baseVal = classList
                        .split(' ')
                        .filter(cls => !cls.startsWith('bg-') && 
                                      !cls.startsWith('text-') && 
                                      !cls.startsWith('border-') &&
                                      !cls.startsWith('ring-') &&
                                      !cls.startsWith('shadow-') &&
                                      !cls.startsWith('from-') &&
                                      !cls.startsWith('to-') &&
                                      !cls.startsWith('via-'))
                        .join(' ');
                } catch (e) {
                    // If we can't modify SVG className, just skip it
                    console.warn('Could not modify SVG className:', e);
                }
            }

            // Apply safe inline styles
            const style = window.getComputedStyle(el);
            
            // Force safe colors for all color properties
            el.style.setProperty('color', '#374151', 'important');
            el.style.setProperty('background-color', '#ffffff', 'important');
            el.style.setProperty('border-color', '#d1d5db', 'important');
            el.style.setProperty('outline-color', '#d1d5db', 'important');
            el.style.setProperty('text-decoration-color', '#374151', 'important');
            el.style.setProperty('caret-color', '#374151', 'important');
            el.style.setProperty('box-shadow', 'none', 'important');
            el.style.setProperty('text-shadow', 'none', 'important');

            // Handle specific element types
            if (el.tagName === 'svg' || el.tagName === 'SVG') {
                el.style.setProperty('fill', '#374151', 'important');
                el.style.setProperty('stroke', '#374151', 'important');
            }

            // Override any CSS custom properties
            const computedStyles = window.getComputedStyle(el);
            for (let i = 0; i < computedStyles.length; i++) {
                const property = computedStyles[i];
                if (property.startsWith('--')) {
                    el.style.setProperty(property, '#374151', 'important');
                }
            }

            // Clean any remaining style attributes
            const allStyles = el.getAttribute('style') || '';
            if (allStyles.includes('oklch') || allStyles.includes('oklab') || allStyles.includes('lch') || allStyles.includes('lab')) {
                const cleanStyles = allStyles
                    .replace(/oklch\([^)]*\)/g, '#374151')
                    .replace(/oklab\([^)]*\)/g, '#374151')
                    .replace(/lch\([^)]*\)/g, '#374151')
                    .replace(/lab\([^)]*\)/g, '#374151');
                el.setAttribute('style', cleanStyles);
            }
        } catch (error) {
            console.warn('Error processing element in fixTailwindColors:', error);
        }
    });

    // Return a cleanup function to restore original styles
    return {
        element: element,
        cleanup: () => {
            allElements.forEach((el) => {
                const originalStyle = originalStyles.get(el);
                const originalClassName = originalClassNames.get(el);
                
                if (originalStyle !== undefined) {
                    el.setAttribute('style', originalStyle);
                }
                if (originalClassName !== undefined) {
                    try {
                        if (typeof el.className === 'string' || el.className === '') {
                            el.className = originalClassName;
                        } else if (el.className && el.className.baseVal !== undefined) {
                            // Handle SVG elements
                            el.className.baseVal = originalClassName.baseVal || originalClassName || '';
                        }
                    } catch (e) {
                        // If we can't restore SVG className, just skip it
                        console.warn('Could not restore SVG className:', e);
                    }
                }
            });
        }
    };
}


// convert component to image
export async function captureElementAsImage(element) {
    if(!element) {
        throw new Error('Element is not defined');
    }

    const canvas = await html2canvas(element, {
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        scale: 1,
        logging: false,
        width: element.offsetWidth,
        height: element.offsetHeight,
        windowWidth: element.offsetWidth,
        windowHeight: element.offsetHeight,
        ignoreElements: (element) => {
            // Skip elements that might cause issues
            return element.tagName === 'SCRIPT' || 
                   element.tagName === 'NOSCRIPT' ||
                   element.tagName === 'STYLE';
        },
        onclone: (clonedDoc, element) => {
            // Additional cleaning in the cloned document
            const clonedElements = clonedDoc.querySelectorAll('*');
            clonedElements.forEach(el => {
                // Remove any remaining problematic styles
                if (el.style) {
                    const styleText = el.style.cssText || '';
                    if (styleText.includes('oklch') || styleText.includes('oklab') || 
                        styleText.includes('lch') || styleText.includes('lab')) {
                        el.style.cssText = styleText
                            .replace(/oklch\([^)]*\)/g, '#374151')
                            .replace(/oklab\([^)]*\)/g, '#374151')
                            .replace(/lch\([^)]*\)/g, '#374151')
                            .replace(/lab\([^)]*\)/g, '#374151');
                    }
                }
            });
        }
    });
    return canvas.toDataURL('image/png');
}

export const dataURLtoFile = (dataUrl, filename) => {
    const arr = dataUrl.split(',');
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
    }
    return new File([u8arr], filename, { type: mime });
}