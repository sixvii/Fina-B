import { useRef, useState } from "react";
import { Play, Pause, ChevronLeft, ChevronRight } from "lucide-react";

// Sample video URLs (using placeholder videos)
const videos = [
  {
    id: 1,
    thumbnail: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&h=400&fit=crop",
    video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    title: "Bridal Transformation",
  },
  {
    id: 2,
    thumbnail: "https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=600&h=400&fit=crop",
    video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    title: "Glam Makeup Tutorial",
  },
  {
    id: 3,
    thumbnail: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?w=600&h=400&fit=crop",
    video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    title: "Natural Beauty Look",
  },
  {
    id: 4,
    thumbnail: "https://images.unsplash.com/photo-1560577345-4fab2f3c0a60?w=600&h=400&fit=crop",
    video: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    title: "Evening Glam",
  },
];

const VideoCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingId, setPlayingId] = useState<number | null>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const handlePlayPause = (id: number) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (playingId === id) {
      video.pause();
      setPlayingId(null);
    } else {
      // Pause any currently playing video
      if (playingId !== null && videoRefs.current[playingId]) {
        videoRefs.current[playingId]?.pause();
      }
      video.play();
      setPlayingId(id);
    }
  };

  const scrollToIndex = (index: number) => {
    const newIndex = Math.max(0, Math.min(index, videos.length - 1));
    setCurrentIndex(newIndex);
  };

  const handleScroll = (direction: "left" | "right") => {
    if (direction === "left") {
      scrollToIndex(currentIndex - 1);
    } else {
      scrollToIndex(currentIndex + 1);
    }
  };

  // Calculate transform based on screen size
  const getTransform = () => {
    // Mobile: 100% width per item, Desktop: 50% width per item
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      return `translateX(-${currentIndex * 100}%)`;
    }
    return `translateX(-${currentIndex * (50 + 12)}%)`;
  };

  return (
    <section className="py-20 bg-background">
      <div className="container-padded">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Watch the Magic
          </h2>
          <p className="font-sans text-lg text-muted-foreground max-w-2xl mx-auto">
            Every face tells a story — let's create yours.
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={() => handleScroll("left")}
            disabled={currentIndex === 0}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card shadow-lg flex items-center justify-center text-foreground hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Previous videos"
          >
            <ChevronLeft size={20} className="md:w-6 md:h-6" />
          </button>

          <button
            onClick={() => handleScroll("right")}
            disabled={currentIndex >= videos.length - 1}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-10 w-10 h-10 md:w-12 md:h-12 rounded-full bg-card shadow-lg flex items-center justify-center text-foreground hover:bg-accent transition-colors duration-300 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Next videos"
          >
            <ChevronRight size={20} className="md:w-6 md:h-6" />
          </button>

          {/* Video Container */}
          <div className="overflow-hidden rounded-2xl">
            <div
              ref={containerRef}
              className="flex transition-transform duration-500 ease-out gap-0 md:gap-6"
              style={{
                transform: getTransform(),
              }}
            >
              {videos.map((video) => (
                <div
                  key={video.id}
                  className="relative flex-shrink-0 w-full md:w-[calc(50%-12px)] aspect-[3/4] md:aspect-video rounded-xl overflow-hidden group cursor-pointer card-shadow"
                  onClick={() => handlePlayPause(video.id)}
                >
                  {/* Thumbnail */}
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                      playingId === video.id ? "opacity-0" : "opacity-100"
                    }`}
                  />

                  {/* Video */}
                  <video
                    ref={(el) => (videoRefs.current[video.id] = el)}
                    src={video.video}
                    className="absolute inset-0 w-full h-full object-cover"
                    loop
                    playsInline
                    onEnded={() => setPlayingId(null)}
                  />

                  {/* Overlay */}
                  <div
                    className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity duration-300 ${
                      playingId === video.id ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground transform transition-transform duration-300 group-hover:scale-110">
                      {playingId === video.id ? (
                        <Pause size={28} />
                      ) : (
                        <Play size={28} className="ml-1" />
                      )}
                    </div>
                  </div>

                  {/* Title */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
                    <h3 className="font-serif text-lg text-primary-foreground">{video.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollToIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary w-6" : "bg-muted hover:bg-muted-foreground"
                }`}
                aria-label={`Go to video ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCarousel;
