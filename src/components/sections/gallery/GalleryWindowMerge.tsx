import { useState, useRef } from "react";
import { Play, X, Maximize, Volume2, VolumeX, Compass } from "lucide-react";
import Media from "@/components/kit/Media";

type RoomPoint = {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

const CASA_BRISA_ROOMS: RoomPoint[] = [
  {
    id: "living",
    title: "Living Pavilion",
    description: "Double-height minimalist pavilion with floor-to-ceiling glass looking toward the pool terrace.",
    imageSrc: "https://img.b2bpic.net/free-photo/3d-rendering-loft-scandinavian-living-room-with-working-table-bookshelf_105762-2141.jpg",
    imageAlt: "3d rendering loft scandinavian living room with working table and bookshelf",
  },
  {
    id: "kitchen",
    title: "Kitchen & Dining",
    description: "Custom oak joinery with integrated marble surfaces and recessed architectural lighting.",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-kitchen-interior-design_23-2150976617.jpg",
    imageAlt: "Beautiful kitchen interior design",
  },
  {
    id: "detail",
    title: "Material Detail",
    description: "Raw stone textures paired with warm timber and micro-cement floors.",
    imageSrc: "https://img.b2bpic.net/free-photo/beautiful-macro-wood-concept_23-2148780472.jpg",
    imageAlt: "Beautiful macro wood concept",
  },
  {
    id: "poolside",
    title: "Pool Terrace",
    description: "Seamless indoor-outdoor flow opening directly onto the reflected water pool.",
    imageSrc: "https://img.b2bpic.net/free-photo/modern-villa-with-pool-stunning-architecture_23-2151974384.jpg",
    imageAlt: "Modern villa with a pool and stunning architecture.",
  },
];

export default function GalleryWindowMerge() {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomPoint>(CASA_BRISA_ROOMS[0]);
  const [isMuted, setIsMuted] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpenVideo = () => {
    setVideoModalOpen(true);
  };

  const handleCloseVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setVideoModalOpen(false);
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      } else {
        videoRef.current.requestFullscreen().catch(() => {});
      }
    }
  };

  return (
    <section id="work" className="py-[var(--section-space)] bg-[#F7F5EF] text-[#1B1B1B] border-t border-[#D6D2C4]">
      <div className="w-[var(--container)] mx-auto px-4 sm:px-6">
        {/* Header / Meta */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D6D2C4]">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.2em] text-[#C5A572] font-semibold">
              Featured Work
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-light tracking-tight text-[#102B24]">
              Casa Brisa
            </h2>
            <p className="text-xs uppercase tracking-[0.15em] text-[#1B1B1B]/70">
              Fictional residence / Studio concept
            </p>
          </div>
          <div className="max-w-md">
            <p className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl text-[#102B24] italic">
              &ldquo;Follow the camera through the home, then choose your own route.&rdquo;
            </p>
          </div>
        </div>

        {/* Imagery Section: Wide interior + smaller detail */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Wide Interior Image */}
          <div className="lg:col-span-8 relative group overflow-hidden bg-[#EFECE4]">
            <Media
              src="https://img.b2bpic.net/free-photo/pillow-sofa_1203-3063.jpg"
              alt="Pillow on sofa"
              className="w-full aspect-[16/10] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#C5A572]">
                  01 / INTERIOR FILM
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-light">
                  Living Pavilion Walkthrough
                </h3>
              </div>
              <button
                type="button"
                onClick={handleOpenVideo}
                aria-label="Watch the film"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102B24]/90 text-[#F7F5EF] border border-[#C5A572]/40 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#C5A572] hover:text-[#102B24] transition-all shadow-lg"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch film</span>
              </button>
            </div>
          </div>

          {/* Smaller Detail Image & Interactive Actions */}
          <div className="lg:col-span-4 flex flex-col space-y-6">
            <div className="relative group overflow-hidden bg-[#EFECE4]">
              <Media
                src="https://img.b2bpic.net/free-photo/close-up-minimalist-fireplace-sofa_23-2148238607.jpg"
                alt="Close-up minimalist fireplace and sofa"
                className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572] bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
                  Architectural Detail
                </span>
              </div>
            </div>

            {/* Action Card */}
            <div className="p-6 bg-[#EFECE4] border border-[#D6D2C4] space-y-4">
              <h4 className="font-[family-name:var(--font-heading)] text-2xl text-[#102B24]">
                Explore Casa Brisa
              </h4>
              <p className="text-sm text-[#1B1B1B]/80 leading-relaxed">
                Test our interactive walkthrough. Switch between key rooms, inspect floorplan vistas, and experience cinematic framing.
              </p>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleOpenVideo}
                  className="w-full py-3 px-4 rounded-full bg-[#102B24] text-[#F7F5EF] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-[#C5A572] hover:text-[#102B24] transition-all"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Watch the film</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTourModalOpen(true)}
                  className="w-full py-3 px-4 rounded-full border border-[#102B24] text-[#102B24] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:border-[#C5A572] hover:text-[#C5A572] transition-all"
                >
                  <Compass className="w-4 h-4" />
                  <span>Explore the house</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player with sound & fullscreen controls */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-5xl bg-[#102B24] border border-[#C5A572]/30 rounded-lg overflow-hidden shadow-2xl">
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between p-4 bg-[#102B24] border-b border-[#C5A572]/20 text-[#F7F5EF]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572]">
                  Casa Brisa Walkthrough
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-light">
                  Architectural Film
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseVideo}
                aria-label="Close video"
                className="p-2 text-[#F7F5EF] hover:text-[#C5A572] transition-colors rounded-full border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src="https://videos.pexels.com/video-files/12595926/12595926-hd_1280_720_30fps.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video Footer Controls */}
            <div className="flex items-center justify-between p-4 bg-[#102B24] text-[#F7F5EF] text-xs">
              <span className="opacity-70">Casa Brisa / Cinematic Walkthrough 4K</span>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute" : "Mute"}
                  className="flex items-center space-x-1 hover:text-[#C5A572]"
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  <span>{isMuted ? "Unmute" : "Sound On"}</span>
                </button>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label="Fullscreen"
                  className="flex items-center space-x-1 hover:text-[#C5A572]"
                >
                  <Maximize className="w-4 h-4" />
                  <span>Fullscreen</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Tour Room Route Modal */}
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#F7F5EF] text-[#1B1B1B] border border-[#C5A572] rounded-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 bg-[#102B24] text-[#F7F5EF]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572]">
                  Interactive Sample Tour
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-light">
                  Casa Brisa Room Navigator
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setTourModalOpen(false)}
                aria-label="Close tour modal"
                className="p-2 text-[#F7F5EF] hover:text-[#C5A572] transition-colors rounded-full border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Tour Room Viewport */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="relative aspect-[16/9] w-full bg-[#102B24] rounded overflow-hidden">
                <Media
                  src={activeRoom.imageSrc}
                  alt={activeRoom.imageAlt}
                  className="w-full h-full object-cover transition-opacity duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#102B24]/90 text-[#F7F5EF] px-3 py-1 text-xs uppercase tracking-[0.18em] border border-[#C5A572]/40 rounded">
                  Viewing: {activeRoom.title}
                </div>
              </div>

              {/* Room Selector Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {CASA_BRISA_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveRoom(room)}
                    className={`p-3 text-left border text-xs transition-all ${
                      activeRoom.id === room.id
                        ? "bg-[#102B24] text-[#F7F5EF] border-[#C5A572]"
                        : "bg-[#EFECE4] text-[#1B1B1B] border-[#D6D2C4] hover:border-[#102B24]"
                    }`}
                  >
                    <span className="block font-semibold uppercase tracking-wider text-[10px] opacity-70">
                      Room View
                    </span>
                    <span className="font-medium">{room.title}</span>
                  </button>
                ))}
              </div>

              <div className="p-4 bg-[#EFECE4] border border-[#D6D2C4] rounded text-sm text-[#1B1B1B]/80">
                <p className="font-semibold text-[#102B24] mb-1">{activeRoom.title}</p>
                <p>{activeRoom.description}</p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#EFECE4] border-t border-[#D6D2C4] flex justify-between items-center text-xs">
              <span className="text-[#1B1B1B]/70">Fictional residence / Studio concept</span>
              <button
                type="button"
                onClick={() => setTourModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#102B24] text-[#F7F5EF] font-semibold uppercase tracking-wider hover:bg-[#C5A572] hover:text-[#102B24] transition-colors"
              >
                Done exploring
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
