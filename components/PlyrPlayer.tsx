"use client";

import { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Plyr to avoid SSR issues
const PlyrImport = dynamic(() => import('plyr'), { ssr: false });

interface VideoSource {
  quality: string;
  url: string;
  type: string;
}

interface PlyrPlayerProps {
  sources: VideoSource[];
  poster?: string;
  title?: string;
  onReady?: (player: Plyr) => void;
  onError?: (error: any) => void;
}

export default function PlyrPlayer({
  sources,
  poster,
  title,
  onReady,
  onError
}: PlyrPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<any>(null);

  useEffect(() => {
    if (!videoRef.current || sources.length === 0) return;

    // Dynamically import and initialize Plyr
    const initPlyr = async () => {
      const Plyr = (await import('plyr')).default;

      const player = new Plyr(videoRef.current!, {
      controls: [
        'play-large',
        'play',
        'progress',
        'current-time',
        'duration',
        'mute',
        'volume',
        'settings',
        'fullscreen'
      ],
      settings: ['quality', 'speed'],
      quality: {
        default: 'auto',
        options: sources.map(source => source.quality).filter((quality, index, self) => 
          self.indexOf(quality) === index
        )
      },
      speed: {
        selected: 1,
        options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]
      },
      keyboard: {
        focused: true,
        global: true
      },
      tooltips: {
        controls: true,
        seek: true
      },
      captions: {
        active: false,
        language: 'auto',
        update: false
      }
    });

    playerRef.current = player;

    // Set up event listeners
    player.on('ready', () => {
      console.log('Plyr player is ready');
      if (onReady) onReady(player);
    });

    player.on('error', (event) => {
      console.error('Plyr error:', event);
      if (onError) onError(event);
    });

    player.on('qualitychange', (event) => {
      console.log('Quality changed to:', event.detail.quality);
    });

    player.on('play', () => {
      console.log('Video started playing');
    });

    player.on('pause', () => {
      console.log('Video paused');
    });

    player.on('ended', () => {
      console.log('Video ended');
    });

      // Cleanup function
      return () => {
        if (playerRef.current) {
          playerRef.current.destroy();
          playerRef.current = null;
        }
      };
    };

    initPlyr();
  }, [sources, onReady, onError]);

  // Update sources when they change
  useEffect(() => {
    if (playerRef.current && sources.length > 0) {
      const player = playerRef.current;
      
      // Update the source
      const primarySource = sources.find(s => s.type === 'video/mp4') || sources[0];
      if (primarySource) {
        player.source = {
          type: 'video',
          sources: sources.map(source => ({
            src: source.url,
            type: source.type,
            size: source.quality === 'auto' ? undefined : parseInt(source.quality.replace('p', ''))
          })),
          poster: poster
        };
      }
    }
  }, [sources, poster]);

  if (sources.length === 0) {
    return (
      <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-white text-center">
          <div className="text-xl mb-2">No video sources available</div>
          <div className="text-sm opacity-75">Please try selecting a different server</div>
        </div>
      </div>
    );
  }

  return (
    <div className="plyr-container">
      <video
        ref={videoRef}
        className="plyr-video"
        poster={poster}
        crossOrigin="anonymous"
        playsInline
        controls
      >
        {sources.map((source, index) => (
          <source
            key={index}
            src={source.url}
            type={source.type}
            data-quality={source.quality}
          />
        ))}
        <p>
          Your browser doesn't support HTML5 video. 
          <a href={sources[0]?.url} target="_blank" rel="noopener noreferrer">
            Download the video
          </a> instead.
        </p>
      </video>
    </div>
  );
}
