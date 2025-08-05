import { useEffect, useLayoutEffect } from 'react';
import { gsap } from 'gsap';

// Use useLayoutEffect for GSAP to avoid flicker
const useIsomorphicLayoutEffect = 
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const useGSAP = (callback, dependencies = []) => {
  useIsomorphicLayoutEffect(() => {
    // Create GSAP context for cleanup
    const ctx = gsap.context(callback);
    
    // Cleanup function
    return () => ctx.revert();
  }, dependencies);
};

export default useGSAP;