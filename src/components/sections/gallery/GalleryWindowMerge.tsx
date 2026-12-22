import { useState, useRef } from "react";
import { Play, X, Maximize, Volume2, VolumeX, Compass, ExternalLink, Video } from "lucide-react";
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

type GalleryWindowMergeProps = {
  videoSrc?: string;
  embedded3dUrl?: string;
};

export default function GalleryWindowMerge({
  videoSrc = "https://videos.pexels.com/video-files/12595926/12595926-hd_1280_720_30fps.mp4",
  embedded3dUrl = "",
}: GalleryWindowMergeProps) {
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [activeRoom, setActiveRoom] = useState<RoomPoint>(CASA_BRISA_ROOMS[0]);
  const [isMuted, setIsMuted] = useState(false);

  // Custom media links state for quick updates/swapping
  const [customVideoUrl, setCustomVideoUrl] = useState<string>(videoSrc);
  const [custom3dUrl, setCustom3dUrl] = useState<string>(embedded3dUrl);
  const [activeTourTab, setActiveTourTab] = useState<"gallery" | "embed">(embedded3dUrl ? "embed" : "gallery");
  const [showEmbedInput, setShowEmbedInput] = useState(false);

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
              Featured Studio Concept
            </span>
            <h2 className="font-[family-name:var(--font-heading)] text-4xl sm:text-6xl font-light tracking-tight text-[#102B24]">
              Casa Brisa
            </h2>
            <p className="text-xs uppercase tracking-[0.15em] text-[#1B1B1B]/70">
              Sample Residence · Demonstration Walkthrough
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
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-90" />
            
            {/* Disclaimer Badge */}
            <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded text-[11px] text-[#C5A572] uppercase tracking-wider font-mono border border-[#C5A572]/30">
              Sample Footage / Demonstration Only
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-medium text-[#C5A572]">
                  01 / CINEMATIC PROPERTY FILM
                </p>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-light">
                  Living Pavilion Walkthrough
                </h3>
              </div>
              <button
                type="button"
                onClick={handleOpenVideo}
                aria-label="Watch the film"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#102B24]/90 text-[#F7F5EF] border border-[#C5A572]/40 text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#C5A572] hover:text-[#102B24] transition-all shadow-lg shrink-0"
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
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572] bg-black/50 px-2 py-1 rounded backdrop-blur-sm border border-white/10">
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
                Test our interactive walkthrough. Switch between key rooms or view an external 3D walkthrough embed.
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
                  <span>Explore 3D walkthrough</span>
                </button>

                <a
                  href="#contact"
                  className="w-full py-3 px-4 rounded-full bg-[#C5A572] text-[#102B24] text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-2 hover:bg-[#102B24] hover:text-[#F7F5EF] transition-all text-center"
                >
                  <span>Request a Free Preview</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-5xl bg-[#102B24] border border-[#C5A572]/30 rounded-lg overflow-hidden shadow-2xl">
            {/* Modal Header Bar */}
            <div className="flex items-center justify-between p-4 bg-[#102B24] border-b border-[#C5A572]/20 text-[#F7F5EF]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572]">
                  High-Definition Cinematic Property Film
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-xl font-light">
                  Casa Brisa · Demonstration Video
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowEmbedInput(!showEmbedInput)}
                  className="text-xs text-[#C5A572] hover:underline flex items-center gap-1 border border-[#C5A572]/40 px-3 py-1 rounded"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Replace Video URL</span>
                </button>
                <button
                  type="button"
                  onClick={handleCloseVideo}
                  aria-label="Close video"
                  className="p-2 text-[#F7F5EF] hover:text-[#C5A572] transition-colors rounded-full border border-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* URL Input Bar for custom uploaded video */}
            {showEmbedInput && (
              <div className="p-3 bg-[#173B32] border-b border-[#C5A572]/20 flex items-center gap-2 text-xs">
                <label htmlFor="custom-video-input" className="text-[#C5A572] whitespace-nowrap">
                  Custom Video URL:
                </label>
                <input
                  id="custom-video-input"
                  type="text"
                  value={customVideoUrl}
                  onChange={(e) => setCustomVideoUrl(e.target.value)}
                  placeholder="Paste direct MP4 video link or uploaded URL"
                  className="flex-1 bg-[#102B24] border border-[#C5A572]/30 px-3 py-1.5 rounded text-[#F7F5EF] focus:outline-none focus:border-[#C5A572]"
                />
              </div>
            )}

            {/* Video Container */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <video
                ref={videoRef}
                src={customVideoUrl}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>

            {/* Video Footer Controls & Disclosure */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-4 bg-[#102B24] text-[#F7F5EF] text-xs gap-3">
              <span className="opacity-80 text-[11px]">
                Casa Brisa / High-Definition Cinematic Property Film · Sample footage for demonstration
              </span>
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

      {/* Interactive Tour & 3D Walkthrough Embed Modal */}
      {tourModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-4xl bg-[#F7F5EF] text-[#1B1B1B] border border-[#C5A572] rounded-lg overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 bg-[#102B24] text-[#F7F5EF]">
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A572]">
                  Interactive 3D Experience
                </span>
                <h3 className="font-[family-name:var(--font-heading)] text-2xl font-light">
                  Casa Brisa Walkthrough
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

            {/* View Mode Tabs */}
            <div className="flex items-center justify-between px-6 py-3 bg-[#EFECE4] border-b border-[#D6D2C4] text-xs">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setActiveTourTab("gallery")}
                  className={`pb-1 border-b-2 font-semibold uppercase tracking-wider transition-colors ${
                    activeTourTab === "gallery"
                      ? "border-[#102B24] text-[#102B24]"
                      : "border-transparent text-[#1B1B1B]/60 hover:text-[#102B24]"
                  }`}
                >
                  Room Explorer
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTourTab("embed")}
                  className={`pb-1 border-b-2 font-semibold uppercase tracking-wider transition-colors ${
                    activeTourTab === "embed"
                      ? "border-[#102B24] text-[#102B24]"
                      : "border-transparent text-[#1B1B1B]/60 hover:text-[#102B24]"
                  }`}
                >
                  External 3D Walkthrough
                </button>
              </div>

              {activeTourTab === "embed" && (
                <button
                  type="button"
                  onClick={() => {
                    const url = prompt("Enter custom external 3D walkthrough URL (Matterport / Sketchfab / WebGL link):", custom3dUrl);
                    if (url !== null) setCustom3dUrl(url);
                  }}
                  className="text-[11px] text-[#102B24] underline hover:text-[#C5A572]"
                >
                  Set Custom 3D Link
                </button>
              )}
            </div>

            {/* Tour Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1">
              {activeTourTab === "embed" ? (
                <div className="space-y-4">
                  {custom3dUrl ? (
                    <div className="relative aspect-[16/9] w-full bg-black rounded overflow-hidden border border-[#D6D2C4]">
                      <iframe
                        src={custom3dUrl}
                        title="Custom 3D Walkthrough"
                        className="w-full h-full border-0"
                        allowFullScreen
                      />
                    </div>
                  ) : (
                    <div className="p-10 text-center bg-[#EFECE4] border border-dashed border-[#102B24]/30 rounded space-y-4">
                      <ExternalLink className="w-10 h-10 text-[#C5A572] mx-auto" />
                      <h4 className="font-[family-name:var(--font-heading)] text-2xl text-[#102B24]">
                        Custom 3D Walkthrough Embed
                      </h4>
                      <p className="text-sm text-[#1B1B1B]/70 max-w-md mx-auto">
                        Replace this gallery with your external 3D walkthrough URL (e.g. Matterport, Sketchfab, or custom WebGL viewer).
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          const url = prompt("Paste your 3D walkthrough URL:");
                          if (url) setCustom3dUrl(url);
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#102B24] text-[#F7F5EF] text-xs font-semibold uppercase tracking-wider hover:bg-[#C5A572] hover:text-[#102B24] transition-colors"
                      >
                        Enter 3D Embed URL
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <>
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
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-[#EFECE4] border-t border-[#D6D2C4] flex justify-between items-center text-xs">
              <span className="text-[#1B1B1B]/70">Sample residence concept · Stock media preview</span>
              <button
                type="button"
                onClick={() => setTourModalOpen(false)}
                className="px-5 py-2 rounded-full bg-[#102B24] text-[#F7F5EF] font-semibold uppercase tracking-wider hover:bg-[#C5A572] hover:text-[#102B24] transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
