import { useState, useEffect } from 'react';

/**
 * Custom hook for calculating dynamic viewport height for components
 * @param {number} offsetTop - Approximate offset from top of viewport (default: 200px)
 * @param {number} offsetBottom - Approximate offset from bottom of viewport (default: 40px)
 * @returns {string} - CSS height value (e.g., "calc(100vh - 240px)")
 */
export function useViewportHeight(offsetTop = 200, offsetBottom = 40) {
  const [viewportHeight, setViewportHeight] = useState('100vh');

  useEffect(() => {
    const calculateHeight = () => {
      if (typeof window !== 'undefined') {
        const totalOffset = offsetTop + offsetBottom;
        const minHeight = 400; // Minimum height for usability
        const maxHeight = window.innerHeight - totalOffset;
        
        // Ensure we don't go below minimum height
        const finalHeight = Math.max(minHeight, maxHeight);
        
        setViewportHeight(`${finalHeight}px`);
      }
    };

    // Calculate initially
    calculateHeight();

    // Recalculate on window resize
    window.addEventListener('resize', calculateHeight);
    
    // Cleanup
    return () => {
      window.removeEventListener('resize', calculateHeight);
    };
  }, [offsetTop, offsetBottom]);

  return viewportHeight;
}

/**
 * Hook specifically for messages container height
 * Takes into account header, title, and padding
 */
export function useMessagesHeight() {
  return useViewportHeight(155, 35); // Optimized for messages layout - +50px more space
}

/**
 * Hook specifically for announcements container height
 * Takes into account the "Announcements" title and page layout
 */
export function useAnnouncementsHeight() {
  return useViewportHeight(180, 35); // Optimized for announcements layout
}