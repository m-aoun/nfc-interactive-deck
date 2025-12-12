'use client';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cardContent, Card } from '../data/card-content';

export default function CardDeck() {
  // Type-safe state management
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  // ✅ Guard against empty cardContent (prevents undefined errors)
  const hasCards = cardContent.length > 0;
  const currentCard: Card | null = hasCards ? cardContent[currentCardIndex] : null;

  // Navigation logic (fixed swipe direction + edge case guards)
  const nextCard = (): void => {
    if (!hasCards || isAnimating || currentCardIndex >= cardContent.length - 1) return;
    setIsAnimating(true);
    setCurrentCardIndex((prev) => prev + 1);
  };

  // Reset animation state after transition
  const handleAnimationComplete = (): void => {
    setIsAnimating(false);
  };

  // ✅ Fixed swipe logic (only trigger nextCard on LEFT swipes)
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>): void => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>): void => {
    if (!touchStartX.current || !hasCards) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const swipeDistance = touchEndX - touchStartX.current;

    // Trigger next card ONLY if swiped LEFT (negative distance)
    if (swipeDistance < -50) { // < 0 = left swipe, >50px threshold
      nextCard();
    }
    touchStartX.current = null;
  };

  // ✅ Add keyboard navigation (accessibility requirement)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {
    if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'Enter') {
      e.preventDefault(); // Prevent page scroll
      nextCard();
    }
  };

  const handleClick = (): void => {
    nextCard();
  };

  // ✅ Improved image preloading (with error handling)
  useEffect(() => {
    // Check if we're in a browser environment
    if (typeof window !== 'undefined') {
      // Try multiple possible background images
      const backgroundPaths = ['/background.jpg', '/background.png', '/branded-background.png'];
      
      const tryLoadBackground = (index: number) => {
        if (index >= backgroundPaths.length) {
          console.warn('No background image found');
          return;
        }
        
        const preloadImage = new Image();
        preloadImage.src = backgroundPaths[index];
        
        preloadImage.onload = () => {
          console.log(`Background loaded: ${backgroundPaths[index]}`);
          // Update CSS variable with the working background
          document.body.style.setProperty('--bg-image', `url(${backgroundPaths[index]})`);
        };
        
        preloadImage.onerror = () => {
          console.log(`Failed to load: ${backgroundPaths[index]}`);
          tryLoadBackground(index + 1);
        };
      };
      
      tryLoadBackground(0);
    }
  }, []);

  // ✅ Early return if no cards (avoids rendering empty UI)
  if (!hasCards) {
    return (
      <div className="card-container flex items-center justify-center">
        <div className="text-white text-xl font-bold">No cards available</div>
      </div>
    );
  }

  return (
    <div
      className="card-container"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Swipe left, click, or press right arrow/space to navigate through cards"
      aria-disabled={isAnimating}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentCardIndex}
          className="card"
          initial={{ opacity: 0, x: 300, rotateY: -45 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          exit={{ opacity: 0, x: -300, rotateY: 45 }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
            duration: 0.4,
          }}
          onAnimationComplete={handleAnimationComplete}
          aria-roledescription="card"
          aria-current={currentCardIndex === currentCardIndex ? 'true' : 'false'}
        >
          <div className="z-10 relative">
            {currentCard}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}