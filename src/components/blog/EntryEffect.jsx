import React from 'react';

import { entryEffects } from '../../data/entryEffects';

// Draws each scene using simple SVG shapes, so no animation libraries or
// additional image downloads are needed. All coordinates use a pixel grid.
function Scene({ type }) {
  switch (type) {
    case 'code':
      return (
        <>
          <rect x="4" y="4" width="168" height="56" className="scene-frame" />
          <path d="M4 14H172" className="scene-line" />
          {[10, 18, 26].map(x => <rect key={x} x={x} y="8" width="4" height="3" fill="currentColor" />)}
          <g className="scene-code-typing">
            <text x="12" y="26">#include &lt;stdio.h&gt;</text>
            <text x="12" y="38">printf("Hello!");</text>
            <text x="12" y="50" className="scene-accent">&gt; RUN OK</text>
          </g>
          <rect className="scene-cursor scene-accent" x="60" y="44" width="5" height="7" />
          <path d="M192 20L182 30 192 40M224 20L234 30 224 40M216 14L200 46" className="scene-line scene-accent" strokeWidth="2" />
        </>
      );
    case 'editor':
      return (
        <>
          <rect x="4" y="4" width="172" height="56" className="scene-frame" />
          <path d="M22 4V60M4 14H176M152 14V60" className="scene-line" />
          {[20, 30, 40, 50].map(y => <rect key={y} x="10" y={y} width="6" height="5" fill="currentColor" opacity=".6" />)}
          <g transform="translate(38 18)">
            <rect width="98" height="36" fill="currentColor" opacity=".07" />
            <path d="M0 36V26H12V20H24V14H36V20H48V26H60V16H72V10H84V20H98V36Z" className="scene-editor-land scene-accent" />
            <rect x="63" y="4" width="10" height="10" className="scene-editor-sun scene-accent" opacity=".6" />
            <rect className="scene-editor-selection" x="2" y="2" width="94" height="32" fill="none" stroke="currentColor" strokeDasharray="3 3" />
          </g>
          {[20, 30, 40].map((y, i) => <rect key={y} x="158" y={y} width="11" height="6" className={`scene-swatch scene-swatch-${i}`} />)}
          <g className="scene-editor-pointer">
            <path d="M194 24H198V28H202V32H206V36H202V40H198V36H194Z" fill="currentColor" />
            <path d="M194 24V40H198V36H206" fill="none" className="scene-line" />
          </g>
          <path d="M218 14H236V32M236 44V50H218" className="scene-line" strokeDasharray="3 3" />
        </>
      );
    case 'systems':
      return (
        <>
          <path d="M48 32H84V14H110M84 32V50H110M150 14H182V32H208M150 50H182V32" className="scene-line" />
          <path d="M48 32H84V14H110M150 14H182V32H208" className="scene-line scene-map-flow scene-accent" strokeDasharray="5 8" strokeWidth="2" />
          <path d="M48 32H84V50H110M150 50H182V32H208" className="scene-line scene-map-flow scene-map-flow-lower scene-accent" strokeDasharray="5 8" strokeWidth="2" />
          <rect x="4" y="18" width="44" height="28" className="scene-frame" />
          <text x="26" y="35" textAnchor="middle">USER</text>
          <rect x="110" y="4" width="40" height="20" className="scene-frame" />
          <text x="130" y="17" textAnchor="middle">UI</text>
          <rect x="110" y="40" width="40" height="20" className="scene-frame" />
          <text x="130" y="53" textAnchor="middle">VM</text>
          <rect x="208" y="18" width="38" height="28" className="scene-frame" />
          <text x="227" y="35" textAnchor="middle">DB</text>
        </>
      );
    case 'schedule':
      return (
        <>
          <rect x="4" y="4" width="242" height="56" className="scene-frame" />
          <path d="M4 15H246M46 15V60M4 30H246M4 45H246" className="scene-line" />
          {[85, 124, 163, 202].map(x => <path key={x} d={`M${x} 15V60`} className="scene-line" opacity=".45" />)}
          <text x="11" y="25">T01</text><text x="11" y="40">T02</text><text x="11" y="55">T03</text>
          <rect x="51" y="19" width="72" height="7" className="scene-accent scene-task-bar scene-task-one" />
          <rect x="91" y="34" width="91" height="7" className="scene-accent scene-task-bar scene-task-two" />
          <rect x="153" y="49" width="72" height="7" className="scene-accent scene-task-bar scene-task-three" />
          <path d="M128 19V56" className="scene-line scene-schedule-marker scene-accent" strokeDasharray="3 3" />
          <text x="52" y="12">MON</text><text x="131" y="12">WED</text><text x="207" y="12">FRI</text>
        </>
      );
    case 'boot':
      return (
        <>
          <rect x="8" y="6" width="70" height="45" className="scene-frame" />
          <rect x="15" y="12" width="56" height="32" className="scene-boot-screen scene-accent" opacity=".18" />
          <path d="M22 25L32 30 22 35M36 35H49M43 51V56H60M27 56H43" className="scene-line scene-accent" />
          <rect x="88" y="6" width="27" height="52" className="scene-frame" />
          <rect x="94" y="13" width="15" height="3" fill="currentColor" opacity=".55" />
          <rect x="98" y="44" width="7" height="7" className="scene-accent scene-power" />
          <text x="130" y="19">POWER ON</text>
          <text x="130" y="32">SYSTEM CHECK</text>
          {[0,1,2,3,4,5,6,7].map(i => <rect key={i} x={130+i*14} y="41" width="10" height="9" className="scene-accent scene-boot-block" style={{ '--step': i }} />)}
        </>
      );
    case 'database':
      return (
        <>
          <rect x="4" y="7" width="74" height="50" className="scene-frame" />
          {[0,1,2].map(i => <g key={i}><rect x="11" y={13+i*14} width="60" height="9" fill="currentColor" opacity=".12" /><rect x="15" y={15+i*14} width="5" height="5" className="scene-accent" /><path d={`M25 ${17+i*14}H64`} className="scene-line" /></g>)}
          <path d="M78 32H170" className="scene-line" strokeDasharray="3 4" />
          {[0,1,2].map(i => <rect key={i} x={86+i*24} y="28" width="8" height="8" className="scene-accent scene-data-packet" style={{ '--step': i }} />)}
          {[0,1,2].map(i => <g key={i}><rect x="170" y={7+i*18} width="74" height="14" className="scene-frame" /><rect x="177" y={12+i*18} width="8" height="4" className="scene-accent scene-data-row" style={{ '--step': i }} /><path d={`M191 ${14+i*18}H237`} className="scene-line" /></g>)}
        </>
      );
    case 'diagnostic':
      return (
        <>
          <rect x="4" y="4" width="154" height="56" className="scene-frame" />
          <g opacity=".3" className="scene-line"><path d="M12 16H150M12 32H150M12 48H150M32 9V55M64 9V55M96 9V55M128 9V55" /></g>
          <path d="M12 34H33V24H49V44H66V16H81V34H99V27H111V34H150" className="scene-line scene-accent" strokeWidth="2" />
          <rect x="12" y="9" width="6" height="46" className="scene-accent scene-scan" opacity=".45" />
          <path d="M178 12H190V23H178ZM178 28H190V39H178ZM178 44H190V55H178Z" className="scene-line" />
          {[0,1,2].map(i => <path key={i} d={`M180 ${17+i*16}l3 3 5 -6`} className="scene-line scene-accent scene-check" style={{ '--step': i }} strokeWidth="2" />)}
          <text x="198" y="20">HW</text><text x="198" y="36">SW</text><text x="198" y="52">TEST</text>
        </>
      );
    case 'journey':
      return (
        <>
          <path d="M10 49H52V36H96V49H140V25H184V15H238" className="scene-line" strokeDasharray="3 4" />
          <path d="M10 49H52V36H96V49H140V25H184V15H238" className="scene-line scene-accent scene-journey-trail" pathLength="100" strokeDasharray="100" strokeWidth="2" />
          {[[10,49],[52,36],[96,49],[140,25],[184,15]].map(([x,y], i) => <rect key={x} x={x-3} y={y-3} width="6" height="6" className="scene-accent scene-journey-node" style={{ '--step': i }} />)}
          <path className="scene-accent scene-star" d="M231 3H235V9H241V13H235V19H231V13H225V9H231Z" />
          <text x="161" y="55">+ XP / KEEP GOING</text>
        </>
      );
    default:
      return null;
  }
}

// Decorative only: the card link retains its normal accessible text and focus.
export default function EntryEffect({ slug }) {
  const effect = entryEffects[slug];
  if (!effect) return null;

  return (
    <div className={`blog-entry-effect effect-${effect.type}`} aria-hidden="true">
      <div className="blog-effect-label">
        <span>{effect.label}</span>
        <span className="blog-effect-status"><i /> <span className="blog-effect-idle">STANDBY</span><span className="blog-effect-active">ACTIVE</span></span>
      </div>
      <svg viewBox="0 0 250 64" focusable="false" className="blog-effect-scene">
        <Scene type={effect.type} />
      </svg>
    </div>
  );
}
