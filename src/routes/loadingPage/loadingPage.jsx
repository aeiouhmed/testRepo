import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import './loadingPage.css';


function LoadingPage() {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const orionRef = useRef(null);
    const cassiopeiaRef = useRef(null);
    const ursaMajorRef = useRef(null);
    const cannisMajorRef = useRef(null);
    const andromedaRef = useRef(null);
    const loadingTitleRef = useRef(null); // Ref for the loading title

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                navigate('/start');
            }
        });

        const constellations = [
            orionRef.current,
            cassiopeiaRef.current,
            ursaMajorRef.current,
            cannisMajorRef.current,
            andromedaRef.current
        ];

        const duration = 1.5; // 2 seconds for fade in, 2 seconds for fade out

        const backgroundStars = document.querySelectorAll('.loading-stars-glow');

        constellations.forEach(constellationRef => {
            tl.fromTo(constellationRef, { opacity: 0 }, { opacity: 1, duration: duration })
              .to(constellationRef, { opacity: 0, duration: duration });
        });

        // Fade out loading title after all constellation animations are complete
        tl.to(loadingTitleRef.current, { opacity: 0, duration: 1.5 }, "+=0"); // "+=0" means immediately after previous animation

        return () => tl.revert();
    }, [navigate]);
    
    return (
        <>
            <svg
            className="loading-stars"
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
                <circle className="loading-stars-glow" cx="305.5" cy="420.5" r="6.5" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="62" cy="61.5" rx="3" ry="3.5" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1053" cy="160" r="3" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1416.5" cy="746.5" r="3.5" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1413.5" cy="33.5" r="3.5" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1289" cy="418" r="3" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="215" cy="3" r="3" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1167" cy="111" r="3" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="517" cy="27" r="3" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="13" cy="305" r="3" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="1338.5" cy="71" rx="6.5" ry="6" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="919.5" cy="30" rx="6.5" ry="6" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="6.5" cy="557" rx="6.5" ry="6" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="247" cy="191.5" rx="6" ry="6.5" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 1023 315)" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 465 58)" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="3.5" cy="3.5" r="3.5" transform="matrix(1 0 0 -1 102 577)" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="3" cy="3.5" rx="3" ry="3.5" transform="matrix(-0.965926 0.258819 0.258819 0.965926 1422.8 211)" fill="#D9D9D9"/>
                <ellipse className="loading-stars-glow" cx="6.5" cy="6" rx="6.5" ry="6" transform="matrix(-0.965926 0.258819 0.258819 0.965926 1179.56 163)" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="6" cy="6" r="6" transform="matrix(1 0 0 -1 16 246)" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1399" cy="433" r="6" fill="#D9D9D9"/>
                <circle className="loading-stars-glow" cx="1211" cy="618" r="6" fill="#D9D9D9"/>
            </svg>

            <img ref={andromedaRef} src="/loadingPage/const-andromeda.svg" className='loading-andromeda' alt="Andromeda" />
            <img ref={ursaMajorRef} src="/loadingPage/const-ursa-major.svg" className='loading-ursa-major' alt="Ursa Major" />
            <img ref={cannisMajorRef} src="/loadingPage/const-cannis-major.svg" className='loading-cannis-major' alt="Cannis Major" />
            <img ref={orionRef} src="/loadingPage/const-orion.svg" className='loading-orion' alt="Orion" />
            <img ref={cassiopeiaRef} src="/loadingPage/const-cassiopeia.svg" className='loading-cassiopeia' alt="Cassiopeia" />      

            <h1 className="loading-title" ref={loadingTitleRef}>Loading</h1>
        </>
        
    );
    }

export default LoadingPage;
