import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Photocard } from './Gallery' // Re-use the type from Gallery.tsx

// Props for our component: it accepts an array of photocards
type CarouselProps = {
  cards: Photocard[];
}

export function PhotocardCarousel({ cards }: CarouselProps) {
  // The main hook from Embla Carousel that gives us functionality
  const [emblaRef] = useEmblaCarousel({
    align: 'start', // Aligns slides to the start
    containScroll: 'trimSnaps' // Stops scrolling past the last slide
  });

  return (
    // This is the main viewport of the carousel
    <div className="embla" ref={emblaRef}>
      {/* This container holds all the individual slides */}
      <div className="embla__container">
        {cards.map((card) => (
          // Each slide
          <div className="embla__slide" key={card.id}>
            <img 
              src={card.imageUrl} 
              alt={`${card.member} - ${card.album}`} 
              className="w-full h-full object-cover rounded-lg border-2"
            />
          </div>
        ))}
      </div>
    </div>
  )
}