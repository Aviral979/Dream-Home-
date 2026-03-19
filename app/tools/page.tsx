'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layers, Palette, Wand2, Download, Save } from 'lucide-react'

export default function ToolsPage() {
  const [activeTab, setActiveTab] = useState<'customizer' | 'builder' | 'ai'>('customizer')

  // Live Interior Customizer State
  const [wallColor, setWallColor] = useState('#e5e0d8')
  const [floorType, setFloorType] = useState('Wood')
  const [sofaType, setSofaType] = useState('Minimalist')

  return (
    <div className="min-h-screen pt-24 pb-12 bg-zinc-950 text-white px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Tools Menu */}
        <div className="w-full md:w-64 flex flex-col gap-4">
          <h1 className="text-2xl font-light tracking-widest uppercase mb-4">Design Lab</h1>
          
          <div className="flex flex-col gap-2">
            <TabButton 
              active={activeTab === 'customizer'} 
              onClick={() => setActiveTab('customizer')}
              icon={<Palette size={18} />}
              label="Live Customizer"
            />
            <TabButton 
              active={activeTab === 'builder'} 
              onClick={() => setActiveTab('builder')}
              icon={<Layers size={18} />}
              label="Room Builder"
            />
            <TabButton 
              active={activeTab === 'ai'} 
              onClick={() => setActiveTab('ai')}
              icon={<Wand2 size={18} />}
              label="AI Generator"
            />
          </div>

          <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-white/50">Moodboard</h3>
            <button className="w-full flex items-center justify-between text-left text-sm p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <span className="flex items-center gap-2"><Save size={16} /> Save Active State</span>
            </button>
            <button className="w-full flex items-center justify-between text-left text-sm p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
              <span className="flex items-center gap-2"><Download size={16} /> Export Board</span>
            </button>
          </div>
        </div>

        {/* Main Work Area */}
        <div className="flex-1 bg-black border border-white/10 rounded-2xl relative overflow-hidden min-h-[600px] flex items-center justify-center">
          {/* Background pattern */}
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10 pointer-events-none" />

          {activeTab === 'customizer' && (
            <div className="relative z-10 w-full h-full flex flex-col">
              <div 
                className="flex-1 transition-colors duration-500 ease-in-out relative flex items-center justify-center m-6 rounded-xl overflow-hidden"
                style={{ backgroundColor: wallColor }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <div className="relative z-10 text-center drop-shadow-lg">
                  <div className="text-2xl font-light mb-2 text-white mix-blend-difference">{sofaType} Sofa</div>
                  <div className="text-sm tracking-widest uppercase text-white/80 mix-blend-difference">{floorType} Flooring</div>
                </div>
              </div>

              <div className="p-6 bg-zinc-900 border-t border-white/10 flex gap-8 justify-between">
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/50 block mb-3">Wall Color</label>
                  <div className="flex gap-2">
                    {['#e5e0d8', '#ffffff', '#2c3e50', '#8b7355', '#1a1a1a'].map(color => (
                      <button 
                        key={color}
                        onClick={() => setWallColor(color)}
                        className={`w-8 h-8 rounded-full border-2 ${wallColor === color ? 'border-white' : 'border-transparent'}`}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/50 block mb-3">Floor</label>
                  <select 
                    value={floorType}
                    onChange={(e) => setFloorType(e.target.value)}
                    className="bg-black border border-white/20 text-white text-sm rounded-lg p-2 outline-none"
                  >
                    <option>Wood</option>
                    <option>Concrete</option>
                    <option>Marble</option>
                    <option>Tile</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-white/50 block mb-3">Sofa</label>
                  <select 
                    value={sofaType}
                    onChange={(e) => setSofaType(e.target.value)}
                    className="bg-black border border-white/20 text-white text-sm rounded-lg p-2 outline-none"
                  >
                    <option>Minimalist</option>
                    <option>Chesterfield</option>
                    <option>Sectional</option>
                    <option>Mid-Century</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'builder' && (
            <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center">
              <Layers size={48} className="text-white/20 mb-6" />
              <h2 className="text-3xl font-light tracking-widest uppercase mb-4">Drag & Drop Room Builder</h2>
              <p className="text-white/60 max-w-md mx-auto text-sm">
                Interactive top-down 2D grids for floor planning are active here. Select furniture from the catalog and snap to grid.
              </p>
              <div className="mt-12 w-full max-w-2xl border-2 border-dashed border-white/20 rounded-xl h-64 flex items-center justify-center">
                <span className="text-white/30 text-xs uppercase tracking-widest">Drop Canvas</span>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center">
              <Wand2 size={48} className="text-white/20 mb-6" />
              <h2 className="text-3xl font-light tracking-widest uppercase mb-4">AI Room Generator</h2>
              <p className="text-white/60 max-w-md mx-auto text-sm mb-8">
                Upload a photo of your empty room and let AI design the perfect interior based on your style preferences.
              </p>
              <button className="bg-white text-black px-8 py-3 rounded-full text-xs font-medium uppercase tracking-widest hover:scale-105 transition-transform">
                Upload Room Photo
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

function TabButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left text-sm ${active ? 'bg-white text-black font-medium' : 'bg-transparent text-white/70 hover:bg-white/5'}`}
    >
      {icon}
      {label}
    </button>
  )
}
