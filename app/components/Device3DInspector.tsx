import { useState } from "react";
import type { Product, ProductHotspot } from "../types/mobile";

interface Device3DInspectorProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export function Device3DInspector({
  products,
  onSelectProduct,
}: Device3DInspectorProps) {
  const flagships = products.filter((p) => p.hotspots && p.hotspots.length > 0);
  const [selectedDeviceIndex, setSelectedDeviceIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<ProductHotspot | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isExplodedView, setIsExplodedView] = useState(false);

  const device = flagships[selectedDeviceIndex] || flagships[0];

  const handleRotateLeft = () => {
    setRotationAngle((prev) => (prev - 45 + 360) % 360);
  };

  const handleRotateRight = () => {
    setRotationAngle((prev) => (prev + 45) % 360);
  };

  return (
    <section
      id="3d-inspector"
      className="bg-[#f6f3f2] py-20 px-5 md:px-12 my-16 border-y border-[#c4c7c8]/30 relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        
        {/* Left Column: Narrative & Blueprint Information */}
        <div className="lg:col-span-5 z-10 space-y-6">
          <span className="font-label-caps text-[#7e5714] text-xs font-semibold">
            IMMERSIVE 3D INSPECTOR
          </span>

          <h2 className="font-serif text-3xl md:text-5xl font-normal text-[#1c1b1b] leading-tight">
            Interact with the blueprint.
          </h2>

          <p className="font-sans text-base text-[#444748] font-light leading-relaxed">
            Experience our flagship devices in virtual 3D space. Rotate 360-degrees, inspect tactile hotspot components, and analyze the thermal and optical precision before acquisition.
          </p>

          {/* Model Selector Tabs */}
          <div className="flex flex-wrap gap-2 pt-2">
            {flagships.map((prod, idx) => (
              <button
                key={prod.id}
                onClick={() => {
                  setSelectedDeviceIndex(idx);
                  setActiveHotspot(null);
                }}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-all ${
                  selectedDeviceIndex === idx
                    ? "bg-[#1c1b1b] text-white shadow"
                    : "bg-white text-[#444748] border border-[#c4c7c8]/40 hover:bg-[#ebe7e7]"
                }`}
              >
                {prod.name}
              </button>
            ))}
          </div>

          {/* Dynamic Spec Highlight Cards */}
          <div className="space-y-4 pt-4">
            <div className="glass-panel p-5 rounded-xl border-l-4 border-[#7e5714] flex items-center gap-4 shadow-sm">
              <span className="material-symbols-outlined text-[#7e5714] text-2xl">
                3d_rotation
              </span>
              <div>
                <h4 className="font-bold text-sm text-[#1c1b1b]">
                  360° Orbital Inspector
                </h4>
                <p className="text-xs text-[#444748]">
                  Current Angle: {rotationAngle}° | Frame: {device.specs.materials.split(",")[0]}
                </p>
              </div>
            </div>

            <div className="glass-panel p-5 rounded-xl border-l-4 border-[#747878] flex items-center gap-4 shadow-sm">
              <span className="material-symbols-outlined text-[#747878] text-2xl">
                tune
              </span>
              <div>
                <h4 className="font-bold text-sm text-[#1c1b1b]">
                  Optical & Neural Telemetry
                </h4>
                <p className="text-xs text-[#444748]">
                  {device.specs.mainCamera}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelectProduct(device)}
            className="mt-4 bg-[#1c1b1b] text-white text-xs font-semibold px-6 py-3.5 rounded hover:bg-[#7e5714] transition-all inline-flex items-center gap-2"
          >
            <span>Inspect Full Specification Sheet</span>
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </button>
        </div>

        {/* Right Column: Interactive 3D Canvas */}
        <div className="lg:col-span-7 relative h-[520px] md:h-[600px] rounded-2xl glass-panel border border-white/80 p-6 flex items-center justify-center overflow-hidden shadow-2xl">
          
          {/* Ambient Glow Disk */}
          <div
            className={`w-[320px] h-[320px] rounded-full bg-[#7e5714]/15 blur-3xl transition-all duration-700 ${
              isExplodedView ? "scale-125 bg-[#7e5714]/30" : "scale-100"
            }`}
          />

          {/* Rotatable Device Canvas */}
          <div
            className="relative transition-all duration-500 flex items-center justify-center max-w-sm w-full h-[400px]"
            style={{
              transform: `scale(${zoomLevel}) rotateY(${rotationAngle}deg)`,
              transformStyle: "preserve-3d",
            }}
          >
            <img
              src={device.heroImage}
              alt={device.name}
              className={`w-full h-full object-contain filter drop-shadow-2xl transition-all duration-500 ${
                isExplodedView ? "opacity-75 blur-[0.5px] scale-110" : ""
              }`}
            />

            {/* Interactive Hotspots */}
            {device.hotspots?.map((hotspot) => (
              <button
                key={hotspot.id}
                onClick={() => setActiveHotspot(hotspot)}
                className="absolute z-30 w-7 h-7 rounded-full bg-[#7e5714] text-white flex items-center justify-center font-bold text-xs shadow-lg animate-pulse hover:scale-125 transition-transform"
                style={{
                  top: `${hotspot.yPercent}%`,
                  left: `${hotspot.xPercent}%`,
                }}
                title={hotspot.title}
              >
                <span className="material-symbols-outlined text-sm">center_focus_strong</span>
              </button>
            ))}
          </div>

          {/* Active Hotspot Overlay Card */}
          {activeHotspot && (
            <div className="absolute top-6 left-6 right-6 md:right-auto md:max-w-xs glass-panel-dark text-white p-5 rounded-xl z-40 border border-white/20 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-start">
                <span className="font-label-caps text-[#ffddb1] text-[10px]">
                  COMPONENT INSPECT
                </span>
                <button
                  onClick={() => setActiveHotspot(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>
              <h4 className="font-serif text-lg font-bold mt-1 text-white">
                {activeHotspot.title}
              </h4>
              <p className="text-xs text-gray-300 mt-1">
                {activeHotspot.description}
              </p>
              <div className="mt-3 pt-2 border-t border-white/20 flex justify-between text-xs">
                <span className="text-gray-400">Spec:</span>
                <span className="font-bold text-[#ffddb1]">
                  {activeHotspot.specValue}
                </span>
              </div>
            </div>
          )}

          {/* Top Right Floating Specs Telemetry Panel */}
          <div className="absolute top-6 right-6 glass-panel p-4 rounded-xl text-xs space-y-2 max-w-[210px] hidden sm:block border border-white/60">
            <p className="font-label-caps text-[#7e5714] text-[10px] border-b border-[#c4c7c8]/30 pb-1">
              TELEMETRY DATA
            </p>
            <div className="flex justify-between">
              <span className="text-[#444748]">Silicon:</span>
              <span className="font-semibold text-[#1c1b1b]">
                {device.specs.chipset.split(" ")[0]}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#444748]">Weight:</span>
              <span className="font-semibold text-[#1c1b1b]">
                {device.specs.weight}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#444748]">Battery:</span>
              <span className="font-semibold text-[#7e5714]">
                {device.specs.battery.split(" ")[0]}
              </span>
            </div>
          </div>

          {/* Bottom Floating Control Bar */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 glass-panel px-6 py-2.5 rounded-full border border-white/80 shadow-lg z-30">
            <button
              onClick={handleRotateLeft}
              className="p-1 text-[#1c1b1b] hover:text-[#7e5714] transition-colors"
              title="Rotate Left"
            >
              <span className="material-symbols-outlined text-xl">rotate_left</span>
            </button>

            <button
              onClick={handleRotateRight}
              className="p-1 text-[#1c1b1b] hover:text-[#7e5714] transition-colors"
              title="Rotate Right"
            >
              <span className="material-symbols-outlined text-xl">rotate_right</span>
            </button>

            <div className="w-[1px] h-5 bg-[#c4c7c8]/50" />

            <button
              onClick={() => setZoomLevel((prev) => Math.min(prev + 0.15, 1.4))}
              className="p-1 text-[#1c1b1b] hover:text-[#7e5714] transition-colors"
              title="Zoom In"
            >
              <span className="material-symbols-outlined text-xl">zoom_in</span>
            </button>

            <button
              onClick={() => setZoomLevel((prev) => Math.max(prev - 0.15, 0.8))}
              className="p-1 text-[#1c1b1b] hover:text-[#7e5714] transition-colors"
              title="Zoom Out"
            >
              <span className="material-symbols-outlined text-xl">zoom_out</span>
            </button>

            <div className="w-[1px] h-5 bg-[#c4c7c8]/50" />

            <button
              onClick={() => setIsExplodedView(!isExplodedView)}
              className={`p-1.5 rounded-full text-xs font-semibold transition-all ${
                isExplodedView ? "bg-[#7e5714] text-white" : "text-[#1c1b1b] hover:text-[#7e5714]"
              }`}
              title="Toggle Internal Blueprint Hotspots"
            >
              <span className="material-symbols-outlined text-xl">view_in_ar</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
