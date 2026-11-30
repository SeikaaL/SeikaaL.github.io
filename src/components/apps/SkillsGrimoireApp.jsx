import { useState } from 'react';
import { ArrowRight, Code, Cpu, Gamepad2, Palette, Sparkles } from 'lucide-react';
import { SKILL_BRANCHES } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

const BRANCH_ICONS = {
  godot: Gamepad2,
  programming: Code,
  aseprite: Palette,
  informatics: Cpu,
};

export default function SkillsGrimoireApp() {
  const [activeBranchId, setActiveBranchId] = useState(SKILL_BRANCHES[0].id);
  const activeBranch =
    SKILL_BRANCHES.find((b) => b.id === activeBranchId) || SKILL_BRANCHES[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Skill Branch Tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))',
          gap: '10px',
        }}
      >
        {SKILL_BRANCHES.map((branch) => {
          const Icon = BRANCH_ICONS[branch.id] || Sparkles;
          const isActive = branch.id === activeBranch.id;
          return (
            <button
              key={branch.id}
              type="button"
              onClick={() => {
                soundEngine.click();
                setActiveBranchId(branch.id);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px',
                borderRadius: '12px',
                textAlign: 'left',
                background: isActive ? 'rgba(255, 255, 255, 0.1)' : '#281e36',
                border: `2px solid ${isActive ? branch.color : '#4b3961'}`,
                color: 'inherit',
                boxShadow: isActive ? `0 4px 16px ${branch.color}30` : 'none',
                transition: 'transform 0.12s ease, border-color 0.15s ease',
              }}
            >
              <div
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '9px',
                  background: '#1a1324',
                  border: `1.5px solid ${branch.color}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={18} color={branch.color} />
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: '13.5px', color: '#fff5df' }}>{branch.title}</div>
                <div style={{ fontSize: '11px', color: branch.color, fontWeight: 600 }}>{branch.level}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Branch Mastery Panel */}
      <div
        style={{
          padding: '16px',
          borderRadius: '14px',
          background: '#191224',
          border: `2px solid ${activeBranch.color}`,
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '13px', color: activeBranch.color }}>
              {activeBranch.title.toUpperCase()}
            </div>
            <div style={{ fontSize: '12.5px', color: '#d7c8e6', marginTop: '4px', maxWidth: '680px' }}>
              {activeBranch.description}
            </div>
          </div>
          <span
            className="pixel-tag"
            style={{ borderColor: activeBranch.color, color: activeBranch.color, fontFamily: 'var(--font-pixel)', fontSize: '10px' }}
          >
            {activeBranch.subtitle}
          </span>
        </div>

        {/* RPG Skill Nodes */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '12px',
          }}
        >
          {activeBranch.nodes.map((node, index) => (
            <div
              key={node.name}
              style={{
                padding: '13px',
                borderRadius: '11px',
                background: '#271d35',
                border: '1.5px solid #4c3a63',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontFamily: 'var(--font-pixel)', fontSize: '9.5px', color: '#b7a3cc' }}>
                  NODE 0{index + 1}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11.5px', color: activeBranch.color, fontWeight: 700 }}>
                  {node.level}%
                </span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: '#fff5df' }}>{node.name}</div>
              <div style={{ height: '7px', borderRadius: '99px', background: '#161020', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${node.level}%`,
                    height: '100%',
                    background: activeBranch.color,
                    borderRadius: '99px',
                  }}
                />
              </div>
              <p style={{ margin: 0, fontSize: '12px', lineHeight: 1.5, color: '#cab8da' }}>{node.summary}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Indie Game Dev Workflow Pipeline Visual */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: '12px',
          background: '#281e36',
          border: '1.5px solid #4d3b63',
        }}
      >
        <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '10.5px', color: '#f5b95b', marginBottom: '10px' }}>
          ⚙ ALUR KERJA INDIE GAME DEV SAYA
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {[
            { step: '1. Desain Konsep', sub: 'Game Loop & Mekanik', color: '#58d68d' },
            { step: '2. Aset Aseprite', sub: 'Sprite 16x16 & Tileset', color: '#a78bfa' },
            { step: '3. Rakit di Godot', sub: 'GDScript, Scene & Physics', color: '#58a6df' },
            { step: '4. Fondasi CS', sub: 'OOP Java & Logika Python', color: '#f5c542' },
          ].map((item, idx, arr) => (
            <div key={item.step} style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: '1 1 160px' }}>
              <div
                style={{
                  flex: 1,
                  padding: '9px 11px',
                  borderRadius: '9px',
                  background: '#1b1426',
                  border: `1.5px solid ${item.color}66`,
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '12.5px', color: item.color }}>{item.step}</div>
                <div style={{ fontSize: '11px', color: '#cbbad9', marginTop: '2px' }}>{item.sub}</div>
              </div>
              {idx < arr.length - 1 && <ArrowRight size={15} color="#8b76a1" style={{ flexShrink: 0 }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
