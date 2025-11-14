'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/animations/gsap-config';
import { prefersReducedMotion } from '@/lib/animations/gsap-config';

export const AnimatedCar: React.FC = () => {
  const carRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update container height function
  const updateContainerHeight = () => {
    if (typeof window !== 'undefined' && containerRef.current) {
      containerRef.current.style.height = `${document.documentElement.scrollHeight}px`;
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion() || !carRef.current) return;

    // Check for duplicate containers and remove them
    const existingContainers = document.querySelectorAll('[data-animated-car="true"]');
    if (existingContainers.length > 1 && containerRef.current) {
      // Remove all except the current one
      existingContainers.forEach((container) => {
        if (container !== containerRef.current) {
          container.remove();
        }
      });
    }

    const planeElement = carRef.current;
    let scrollTrigger: ScrollTrigger | null = null;
    let isInitialized = false; // Prevent duplicate initialization
    let rafId: number | null = null; // Store rafId for cleanup

    // Calculate zig-zag path points based on sections (in document coordinates)
    const calculatePathPoints = () => {
      const sections = document.querySelectorAll('section');
      const points: { x: number; y: number }[] = [];
      const viewportWidth = window.innerWidth;
      const planeSize = 100; // Plane is 100x100
      const planeHalfSize = planeSize / 2; // 50px
      const margin = 50; // Distance from edges
      // For left edge: margin is enough (plane center will be at margin)
      // For right edge: need margin + half plane size to keep plane fully visible
      const leftX = margin; // Plane center position on left
      const rightX = viewportWidth - margin - planeHalfSize; // Plane center position on right

      sections.forEach((section, index) => {
        // Get section position in document coordinates
        // Use getBoundingClientRect to get actual visible bounds
        const rect = section.getBoundingClientRect();
        const scrollY = window.scrollY;
        // Get the actual top and bottom of the section in document coordinates
        const sectionTop = Math.max(0, rect.top + scrollY);
        const sectionBottom = rect.bottom + scrollY;

        // Skip sections that are not visible or have invalid dimensions
        if (sectionBottom <= sectionTop || rect.height <= 0) {
          return;
        }

        // Zig-zag pattern: alternate between left and right edges along borders
        if (index === 0) {
          // First section: start at top-left, go down left edge
          points.push({ x: leftX, y: sectionTop });
          points.push({ x: leftX, y: sectionBottom });
        } else if (index % 2 === 0) {
          // Even sections (2, 4, 6...): left edge
          // Connect from previous section (right edge) to this section (left edge)
          const prevPoint = points[points.length - 1];
          // Horizontal transition: move from right to left at same Y level
          if (prevPoint.x !== rightX) {
            // If we're not already on the right edge, go there first
            points.push({ x: rightX, y: prevPoint.y });
          }
          points.push({ x: leftX, y: prevPoint.y }); // Move to left edge (horizontal)
          points.push({ x: leftX, y: sectionTop }); // Start of this section
          points.push({ x: leftX, y: sectionBottom }); // End of this section
        } else {
          // Odd sections (1, 3, 5...): right edge
          // Connect from previous section (left edge) to this section (right edge)
          const prevPoint = points[points.length - 1];
          // Horizontal transition: move from left to right at same Y level
          if (prevPoint.x !== leftX) {
            // If we're not already on the left edge, go there first
            points.push({ x: leftX, y: prevPoint.y });
          }
          points.push({ x: rightX, y: prevPoint.y }); // Move to right edge (horizontal)
          points.push({ x: rightX, y: sectionTop }); // Start of this section
          points.push({ x: rightX, y: sectionBottom }); // End of this section
        }
      });

      return points;
    };

    // Get plane position based on scroll progress
    // Returns position in viewport coordinates (since container is fixed)
    const getCarPosition = (progress: number) => {
      const points = calculatePathPoints();
      if (points.length === 0) return { x: 0, y: 0, angle: 0 };

      // Calculate total path length
      const totalLength = points.reduce((sum, point, index) => {
        if (index === 0) return 0;
        const prev = points[index - 1];
        return sum + Math.sqrt(
          Math.pow(point.x - prev.x, 2) + Math.pow(point.y - prev.y, 2)
        );
      }, 0);

      if (totalLength === 0) return { x: points[0]?.x || 0, y: points[0]?.y || 0, angle: 0 };

      let currentLength = totalLength * progress;
      let segmentIndex = 0;
      let segmentProgress = 0;

      // Find which segment we're in
      for (let i = 1; i < points.length; i++) {
        const segmentLength = Math.sqrt(
          Math.pow(points[i].x - points[i - 1].x, 2) +
          Math.pow(points[i].y - points[i - 1].y, 2)
        );

        if (currentLength <= segmentLength || i === points.length - 1) {
          segmentIndex = i - 1;
          segmentProgress = segmentLength > 0 ? currentLength / segmentLength : 0;
          // Clamp progress to [0, 1]
          segmentProgress = Math.max(0, Math.min(1, segmentProgress));
          break;
        }
        currentLength -= segmentLength;
      }

      // Interpolate position in document coordinates
      const startPoint = points[segmentIndex];
      const endPoint = points[Math.min(segmentIndex + 1, points.length - 1)];
      const docX = startPoint.x + (endPoint.x - startPoint.x) * segmentProgress;
      const docY = startPoint.y + (endPoint.y - startPoint.y) * segmentProgress;
      
      // Convert to viewport coordinates (since container is fixed)
      // GSAP x/y positions the top-left corner, so we need to offset by half plane size for centering
      // Clamp X to ensure plane stays within viewport bounds (accounting for plane width)
      const planeHalfSize = 50;
      const minX = planeHalfSize; // Left edge: plane center at 50px
      const maxX = window.innerWidth - planeHalfSize; // Right edge: plane center at width - 50px
      const viewportX = Math.max(minX, Math.min(docX, maxX));
      const viewportY = docY - window.scrollY;

      // Calculate angle for plane - use direction of movement
      const deltaY = endPoint.y - startPoint.y;
      const deltaX = endPoint.x - startPoint.x;
      
      // Calculate angle in degrees
      let angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
      
      // Rotate 90 degrees anticlockwise (counterclockwise) for proper plane orientation
      angle = angle - 90;
      
      // Normalize to -180 to 180 range
      while (angle > 180) angle -= 360;
      while (angle < -180) angle += 360;

      return { x: viewportX, y: viewportY, angle };
    };

    // Initialize animation
    const initAnimation = () => {
      // Set initial position for plane
      const initialPosition = getCarPosition(0);
      
      // Fallback position if calculation fails
      const fallbackX = initialPosition.x > 0 ? initialPosition.x : 50;
      const fallbackY = initialPosition.y > 0 ? initialPosition.y : 100;
      
      gsap.set(planeElement, {
        x: fallbackX,
        y: fallbackY,
        rotation: initialPosition.angle,
        transformOrigin: '50% 50%', // Center of the element
        opacity: 1,
        visibility: 'visible',
        display: 'block',
      });

      scrollTrigger = ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true, // Smooth scrubbing (1 second lag)
        onUpdate: (self) => {
          const progress = self.progress;
          
          // Cancel any pending animation frame
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
          }
          
          // Use requestAnimationFrame for smoother updates
          rafId = requestAnimationFrame(() => {
            const position = getCarPosition(progress);
            
            // Use gsap.set for immediate updates (better for scroll-linked animations)
            // x/y position the center of the element (due to transformOrigin: 50% 50%)
            gsap.set(planeElement, {
              x: position.x,
              y: position.y,
              rotation: position.angle,
              transformOrigin: '50% 50%', // Center of the element
              force3D: true,
            });
            
            rafId = null;
          });
        },
      });

    };

    // Wait for DOM to be ready
    const timer = setTimeout(() => {
      if (isInitialized) return; // Prevent duplicate initialization
      isInitialized = true;
      
      // Ensure container and plane are visible
      if (containerRef.current) {
        containerRef.current.style.display = 'block';
        containerRef.current.style.visibility = 'visible';
        containerRef.current.style.opacity = '1';
      }
      
      if (planeElement) {
        gsap.set(planeElement, { 
          opacity: 1, 
          visibility: 'visible',
          display: 'block',
          ease: 'power1.inOut',
        });
      }
      
      initAnimation();
      ScrollTrigger.refresh();
    }, 500);

        // Update on resize and document height changes
        let resizeTimer: NodeJS.Timeout;
        const handleResize = () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(() => {
            updateContainerHeight();
            // Update plane position based on current scroll
            if (scrollTrigger) {
              const currentProgress = scrollTrigger.progress;
              const position = getCarPosition(currentProgress);
              gsap.set(planeElement, {
                x: position.x,
                y: position.y,
                rotation: position.angle,
              });
              scrollTrigger.refresh();
            }
          }, 250);
        };

        // Set initial height after mount
        updateContainerHeight();

    // Also listen for content changes that might affect document height
    // Throttle to prevent excessive updates
    let mutationTimer: NodeJS.Timeout;
    const observer = new MutationObserver(() => {
      clearTimeout(mutationTimer);
      mutationTimer = setTimeout(() => {
        handleResize();
      }, 500); // Throttle mutation observer updates
    });

    if (document.body) {
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class'],
      });
    }

    window.addEventListener('resize', handleResize);

    return () => {
      isInitialized = false; // Reset flag on cleanup
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      clearTimeout(mutationTimer);
      observer.disconnect();
      // Cancel any pending animation frame
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (scrollTrigger) {
        scrollTrigger.kill();
        scrollTrigger = null;
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
      <div
        ref={containerRef}
        className="fixed top-0 left-0 w-full pointer-events-none animated-car-container"
        data-animated-car="true"
        style={{ 
          height: '100%', // Will be updated on client side
          overflow: 'visible',
          zIndex: 999, // Below header (1000) but above most content
        }}
      >
      {/* Plane SVG - Top View - Realistic Design */}
      <div
        ref={carRef}
        className="absolute"
        style={{
          opacity: 1, // Start visible
          visibility: 'visible', // Start visible
          display: 'block', // Ensure it's displayed
          zIndex: 1000, // Ensure plane is on top
          width: '100px',
          height: '100px',
        }}
      >
        <svg
          width="100"
          height="100"
          viewBox="0 0 100 100"
          style={{ filter: 'drop-shadow(0 3px 6px rgba(0,0,0,0.4))' }}
        >
          {/* Main wings - larger and more realistic */}
          <ellipse cx="50" cy="50" rx="42" ry="8" fill="#E8E8E8" />
          <ellipse cx="50" cy="50" rx="40" ry="6" fill="#D0D0D0" />
          
          {/* Wing details/shading */}
          <ellipse cx="50" cy="48" rx="38" ry="4" fill="#B8B8B8" opacity="0.3" />
          
          {/* Plane body (fuselage) - more elongated */}
          <ellipse cx="50" cy="50" rx="6" ry="32" fill="#C0C0C0" />
          <ellipse cx="50" cy="50" rx="5" ry="30" fill="#A8A8A8" />
          
          {/* Nose cone */}
          <ellipse cx="50" cy="82" rx="4" ry="8" fill="#FF6B35" />
          <ellipse cx="50" cy="82" rx="3" ry="6" fill="#FF8C5A" />
          
          {/* Tail section */}
          <ellipse cx="50" cy="18" rx="8" ry="12" fill="#B0B0B0" />
          
          {/* Tail wings (horizontal stabilizers) */}
          <ellipse cx="50" cy="18" rx="20" ry="4" fill="#D8D8D8" />
          <ellipse cx="50" cy="18" rx="18" ry="3" fill="#C8C8C8" />
          
          {/* Vertical tail fin */}
          <ellipse cx="50" cy="12" rx="3" ry="8" fill="#A0A0A0" />
          
          {/* Cockpit/windows */}
          <ellipse cx="50" cy="50" rx="3" ry="4" fill="#2C5F8F" />
          <ellipse cx="50" cy="50" rx="2" ry="3" fill="#4A90E2" />
          
          {/* Engine details on wings */}
          <ellipse cx="25" cy="50" rx="3" ry="5" fill="#2C2C2C" />
          <ellipse cx="75" cy="50" rx="3" ry="5" fill="#2C2C2C" />
          <ellipse cx="25" cy="50" rx="2" ry="4" fill="#4A4A4A" />
          <ellipse cx="75" cy="50" rx="2" ry="4" fill="#4A4A4A" />
          
          {/* Wing tips */}
          <circle cx="8" cy="50" r="2" fill="#FF6B35" />
          <circle cx="92" cy="50" r="2" fill="#FF6B35" />
        </svg>
      </div>
    </div>
  );
};

