import React from "react";
import { PRIZES, SEGMENT_ANGLE } from "../services/game";

const SIZE = 280;
const C = SIZE / 2; // tâm
const R = C - 6; // bán kính (chừa viền)
const LABEL_R = R * 0.64; // bán kính đặt nhãn

// Toạ độ điểm trên đường tròn, 0° = đỉnh (12h), tăng theo chiều kim đồng hồ
function polar(angleDeg: number, radius: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [C + radius * Math.cos(a), C + radius * Math.sin(a)];
}

function segmentPath(start: number, end: number) {
  const [x1, y1] = polar(start, R);
  const [x2, y2] = polar(end, R);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${C} ${C} L ${x1} ${y1} A ${R} ${R} 0 ${largeArc} 1 ${x2} ${y2} Z`;
}

interface Props {
  rotation: number;
  spinning: boolean;
  onSpin: () => void;
  onRest: () => void;
}

const LuckyWheel = ({ rotation, spinning, onSpin, onRest }: Props) => {
  return (
    <div className="wheel">
      {/* Kim chỉ ở đỉnh */}
      <div className="wheel__pointer" />

      <div
        className="wheel__disc"
        style={{ transform: `rotate(${rotation}deg)` }}
        onTransitionEnd={onRest}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} width="100%" height="100%">
          {/* Các lát bánh xe */}
          {PRIZES.map((p, i) => {
            const start = i * SEGMENT_ANGLE;
            const end = start + SEGMENT_ANGLE;
            const mid = start + SEGMENT_ANGLE / 2;
            const [lx, ly] = polar(mid, LABEL_R);
            return (
              <g key={p.id}>
                <path d={segmentPath(start, end)} fill={p.color} stroke="#ffffff" strokeWidth={2} />
                <g transform={`translate(${lx} ${ly}) rotate(${mid})`}>
                  <text
                    textAnchor="middle"
                    fontSize="22"
                    dominantBaseline="central"
                    dy="-14"
                  >
                    {p.emoji}
                  </text>
                  <text
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="800"
                    fill="#ffffff"
                    dominantBaseline="central"
                    dy="8"
                    style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.18)", strokeWidth: 2 }}
                  >
                    {p.short}
                  </text>
                </g>
              </g>
            );
          })}

          {/* Bóng đèn quanh vành */}
          {Array.from({ length: PRIZES.length }).map((_, i) => {
            const [dx, dy] = polar(i * SEGMENT_ANGLE, R - 1);
            return <circle key={i} cx={dx} cy={dy} r={4} fill="#fff7d6" />;
          })}
        </svg>
      </div>

      {/* Nút SPIN ở trung tâm */}
      <button
        className={`wheel__hub ${spinning ? "is-spinning" : ""}`}
        onClick={onSpin}
        disabled={spinning}
      >
        {spinning ? "..." : "QUAY"}
      </button>
    </div>
  );
};

export default LuckyWheel;
