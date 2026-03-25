"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

const FRAME_COUNT = 120;
// We'll map scroll progress 0 -> 1 to frame index 1 -> 120
// The images are named frame_001_delay-0.066s.png to frame_120_delay-0.066s.png

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Track images so we only load them once
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Framer motion scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Transform scroll progress (0 to 1) into a frame index (1 to 120)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, FRAME_COUNT]);

  useEffect(() => {
    // Preload images
    const loadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= FRAME_COUNT; i++) {
        const img = new Image();
        const frameNum = i.toString().padStart(3, "0");
        img.src = `/sequence/frame_${frameNum}_delay-0.066s.png`;
        
        await new Promise((resolve) => {
          img.onload = () => {
            loadedCount++;
            resolve(null);
          };
          img.onerror = () => {
            // Still resolve to not block, but might want to handle error
            loadedCount++;
            resolve(null);
          };
        });
        
        loadedImages.push(img);
      }
      setImages(loadedImages);
      setIsLoading(false);
    };

    loadImages();
  }, []);

  // Set up resize handler and initial draw
  useEffect(() => {
    if (isLoading || images.length === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resizing to maintain aspect ratio and cover
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawFrame(frameIndex.get());
    };

    const drawFrame = (index: number) => {
      // Ensure index is within bounds
      const safeIndex = Math.min(Math.max(Math.floor(index), 1), FRAME_COUNT) - 1;
      const img = images[safeIndex];
      
      if (!img || !img.complete) return;

      // Calculate object-fit: cover logic
      const hRatio = canvas.width / img.width;
      const vRatio = canvas.height / img.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (canvas.width - img.width * ratio) / 2;
      const centerShift_y = (canvas.height - img.height * ratio) / 2;  

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(
        img, 
        0, 0, img.width, img.height,
        centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
      );
    };

    // Initial setup
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      requestAnimationFrame(() => drawFrame(latest));
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
    };
  }, [images, isLoading, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      {/* Sticky container that stays in view while parent scrolls */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#121212] z-50 text-white flex-col gap-4">
            <div className="w-8 h-8 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            <p className="text-sm tracking-widest uppercase text-white/60">Loading Narrative</p>
          </div>
        )}
        <canvas 
          ref={canvasRef} 
          className="w-full h-full opacity-70" // Slight opacity so it blends nicely with background
        />
      </div>
    </div>
  );
}
