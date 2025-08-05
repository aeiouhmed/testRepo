import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import './constellationPage.css';
import OrionSVG from '../../assets/constellations/orion.svg?react';
import AndromedaSVG from '../../assets/constellations/andromeda.svg?react';
import CassiopeiaSVG from '../../assets/constellations/cassiopeia.svg?react';
import CanisMajorSVG from '../../assets/constellations/canis-major.svg?react';
import UrsaMajorSVG from '../../assets/constellations/ursa-major.svg?react';

import OrionMythology from '../../assets/mythologies/orion-mythology.svg';
import AndromedaMythology from '../../assets/mythologies/andromeda-mythology.svg';
import CassiopeiaMythology from '../../assets/mythologies/cassiopeia-mythology.svg';
import CanisMajorMythology from '../../assets/mythologies/canis-mythology.svg';
import UrsaMajorMythology from '../../assets/mythologies/ursa-mythology.svg';
import closeMythology from '../../assets/mythologies/close-mythology.svg';

const mythologySVGs = {
  orion: OrionMythology,
  andromeda: AndromedaMythology,
  cassiopeia: CassiopeiaMythology,
  canisMajor: CanisMajorMythology,
  ursaMajor: UrsaMajorMythology,
};

const constellations = {
  orion: { name: "Orion" },
  andromeda: { name: "Andromeda" },
  cassiopeia: { name: "Cassiopeia" },
  canisMajor: { name: "Canis Major" },
  ursaMajor: { name: "Ursa Major" },
};

const constellationSVGs = {
  orion: OrionSVG,
  andromeda: AndromedaSVG,
  cassiopeia: CassiopeiaSVG,
  canisMajor: CanisMajorSVG,
  ursaMajor: UrsaMajorSVG,
};

const ConstellationPage = () => {
  const { constellationKey } = useParams();
  const navigate = useNavigate();
  const [hoveredConstellation, setHoveredConstellation] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [previousConstellation, setPreviousConstellation] = useState(null);
  const constellationRef = useRef(null);
  const modalRef = useRef(null);
  const overlayRef = useRef(null);
  const mythologyButtonRef = useRef(null);

  const constellationKeys = Object.keys(constellations);
  const selectedConstellation = constellationKey || constellationKeys[0];
  const SelectedSVG = constellationSVGs[selectedConstellation];
  const MythologySVG = mythologySVGs[selectedConstellation];

  // Mythology modal
  const openModal = () => {
    gsap.to(overlayRef.current, {
      opacity: 1,
      duration: 0.3,
      pointerEvents: 'auto',
    });
    gsap.fromTo(
      modalRef.current,
      { y: '100vh', opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: 'power2.out', pointerEvents: 'auto' }
    );
  };

  const closeModal = () => {
    gsap.to(modalRef.current, {
      y: '100vh',
      opacity: 0,
      duration: 0.5,
      ease: 'power2.in',
      pointerEvents: 'none',
    });
    gsap.to(overlayRef.current, {
      opacity: 0,
      duration: 0.3,
      delay: 0.2,
      pointerEvents: 'none',
    });
  };

  // Handle constellation transitions
  useEffect(() => {
    // Skip transition on initial load
    if (previousConstellation === null) {
      setPreviousConstellation(selectedConstellation);
      return;
    }
    
    // Skip if same constellation or already transitioning
    if (selectedConstellation === previousConstellation || isTransitioning) {
      return;
    }
    
    if (constellationRef.current) {
      setIsTransitioning(true);
      
      // Determine navigation direction
      const currentIndex = constellationKeys.indexOf(selectedConstellation);
      const previousIndex = constellationKeys.indexOf(previousConstellation);
      
      // Calculate if we're going left or right (accounting for wrapping)
      let isGoingRight;
      if (Math.abs(currentIndex - previousIndex) === 1) {
        // Simple adjacent move
        isGoingRight = currentIndex > previousIndex;
      } else {
        // Wrapping case (e.g., from last to first or first to last)
        if (currentIndex === 0 && previousIndex === constellationKeys.length - 1) {
          isGoingRight = true; // Wrapped from last to first
        } else if (currentIndex === constellationKeys.length - 1 && previousIndex === 0) {
          isGoingRight = false; // Wrapped from first to last
        } else {
          isGoingRight = currentIndex > previousIndex;
        }
      }
      
      // Set rotation directions based on navigation
      const outRotation = isGoingRight ? 90 : -90;  // If going right, rotate right (90°)
      const inRotation = isGoingRight ? -90 : 90;   // If going right, come in from left (-90°)
      
      // Rotate out current constellation
      gsap.to(mythologyButtonRef.current, {
        opacity: 0,
        duration: 0.2,
      });
     gsap.to(constellationRef.current, {
      rotation: outRotation,
      opacity: 0.3,
      duration: 0.5,
      ease: "power2.in",
      onComplete: () => {
        // Fade in new one
        gsap.fromTo(constellationRef.current, 
          {
            rotation: inRotation,
            opacity: 0.3
          },
          {
            rotation: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            onComplete: () => {
              setIsTransitioning(false);
              setPreviousConstellation(selectedConstellation);
              if (!isTransitioning) {
                gsap.to(mythologyButtonRef.current, {
                  opacity: 1,
                  duration: 1,
                });
              }
            }
          }
        );
      }
    });

    }
  }, [selectedConstellation, constellationKeys, previousConstellation, isTransitioning]);

  // Initial animation on mount
  useEffect(() => {
  if (constellationRef.current) {
    gsap.fromTo(constellationRef.current, 
      {
        rotation: 45,
        opacity: 0
      },
      {
        rotation: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out"
      }
    );
  }
}, []);

  // Handle title click to navigate home
  const handleTitleClick = () => {
    navigate('/home');
  };

  return (
    <div className="constellation-bg">
      <h1 className="constellation-title" onClick={handleTitleClick}>Stellar Mind</h1>

      <nav className="nav-bg">
        <div className="nav">
          {Object.entries(constellations).map(([key, constellation]) => (
            <button
              key={key}
              className={
                selectedConstellation === key
                  ? 'active nav-glow'
                  : hoveredConstellation === key
                  ? 'nav-glow'
                  : ''
              }
              onMouseEnter={() => setHoveredConstellation(key)}
              onMouseLeave={() => setHoveredConstellation(null)}
              onClick={() => navigate(`/home/constellationPage/${key}`)}
            >
              {constellation.name}
            </button>
          ))}
        </div>
      </nav>

      <button ref={mythologyButtonRef} className="mythology-button" onClick={openModal}>Mythology</button>
      <div ref={overlayRef} className="overlay" onClick={closeModal}></div>
      <div ref={modalRef} className="modal">
        <div className="modal-content">
          <img src={MythologySVG} alt={`${constellations[selectedConstellation].name} Mythology`} style={{ width: '100%', height: '100%' }} />
          <img src={closeMythology} alt="Close Mythology" className="close-modal" onClick={closeModal} />
        </div>
      </div>

      <div className="constellation-content">
        <div className="constellation-display">
          <div 
            ref={constellationRef}
            className="constellation-svg active"
          >
            <SelectedSVG />
          </div>
        </div>
      </div>

      <svg
      className="background-stars"
      width="1425"
      height="750"
      viewBox="0 0 1425 750"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        zIndex: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <circle className="background-stars-glow" cx="305.5" cy="420.5" r="6.5" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="62" cy="61.5" rx="3" ry="3.5" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1053" cy="160" r="3" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1416.5" cy="746.5" r="3.5" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1413.5" cy="33.5" r="3.5" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1289" cy="418" r="3" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="215" cy="3" r="3" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1167" cy="111" r="3" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="517" cy="27" r="3" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="13" cy="305" r="3" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="1338.5" cy="71" rx="6.5" ry="6" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="919.5" cy="30" rx="6.5" ry="6" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="6.5" cy="557" rx="6.5" ry="6" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="247" cy="191.5" rx="6" ry="6.5" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 746 427)" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 1023 315)" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 465 58)" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 102 577)" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="3" cy="3.5" rx="3" ry="3.5" transform="matrix(-0.965926 0.258819 0.258819 0.965926 1422.8 211)" fill="#D9D9D9"/>
      <ellipse className="background-stars-glow" cx="6.5" cy="6" rx="6.5" ry="6" transform="matrix(-0.965926 0.258819 0.258819 0.965926 1179.56 163)" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="6" cy="6" r="6" transform="matrix(1 0 0 -1 16 246)" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1399" cy="433" r="6" fill="#D9D9D9"/>
      <circle className="background-stars-glow" cx="1211" cy="618" r="6" fill="#D9D9D9"/>
    </svg>
    </div>
  );
};

export default ConstellationPage;
