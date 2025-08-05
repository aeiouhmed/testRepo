import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';
import { Routes, Route } from 'react-router-dom';
import './startPage.css';


function StartPage() {
    const navigate = useNavigate();
    const containerRef = useRef(null);
    const andromedaRef = useRef(null);
    const ursaMajorRef = useRef(null);
    const cannisMajorRef = useRef(null);
    const orionRef = useRef(null);
    const cassiopeiaRef = useRef(null);
    const titleRef = useRef(null);
    const startButtonRef = useRef(null);
    const bgWheelRef = useRef(null);
    
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to(bgWheelRef.current, { opacity: 1, duration: 1 }, 0)
              .to(andromedaRef.current, { opacity: 1, duration: 1 }, 1)
              .to(cannisMajorRef.current, { opacity: 1, duration: 1 }, 1.5)
              .to(ursaMajorRef.current, { opacity: 1, duration: 1 }, 2)
              .to(cassiopeiaRef.current, { opacity: 1, duration: 1 }, 2.5)
              .to(orionRef.current, { opacity: 1, duration: 1 }, 3)
              .to([titleRef.current, startButtonRef.current], { opacity: 1, duration: 1 }, 4);
        }, containerRef);
    
        return () => ctx.revert();
    }, []);
    
    const handleStartClick = () => {
        const tlOut = gsap.timeline({
            onComplete: () => navigate('/home')
        });

        tlOut.to(startButtonRef.current, { opacity: 0, duration: 1 })
             .to(titleRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(orionRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(cassiopeiaRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(ursaMajorRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(cannisMajorRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(andromedaRef.current, { opacity: 0, duration: 1 }, "-=0.5")
             .to(bgWheelRef.current, { opacity: 0, duration: 1 }, "-=0.5");
    };
    
    return (
        <>
            <img src="/startPage/const-andromeda.svg" className='andromeda' alt="Andromeda" ref={andromedaRef} />
            <img src="/startPage/const-ursa-major.svg" className='ursa-major' alt="Ursa Major" ref={ursaMajorRef} />
            <img src="/startPage/const-cannis-major.svg" className='cannis-major' alt="Cannis Major" ref={cannisMajorRef} />
            <img src="/startPage/const-orion.svg" className='orion' alt="Orion" ref={orionRef} />
            <img src="/startPage/const-cassiopeia.svg" className='cassiopeia' alt="Cassiopeia" ref={cassiopeiaRef} />
        <div className="start-page" ref={containerRef}>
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
            <h1 className="start-title" ref={titleRef}>Stellar Mind</h1>
            <button className="start-button" onClick={handleStartClick} ref={startButtonRef}>
                START
            </button>
            <img src="/startPage/bg-wheel.svg" className='bg-wheel' alt="Background Wheel" ref={bgWheelRef} />
        </div>
        </>
        
    );
    }

export default StartPage;
