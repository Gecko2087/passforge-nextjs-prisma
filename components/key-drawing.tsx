import type { CSSProperties } from "react";
import { teethFor } from "@/lib/key-shape";

const BLADE_START = 236;
const BLADE_END = 800;
const TOP = 112;
const BOTTOM = 196;

/** Each tooth is a notch painted with the color of what is behind the key, so it can be cut with a transform. */
function Notches({ seed }: { seed: string }) {
    const teeth = teethFor(seed);
    const step = (BLADE_END - BLADE_START) / teeth.length;
    return teeth.map((depth, index) => {
        const x = BLADE_START + step * index;
        const y = TOP + 6 + depth * 7;
        const flat = step * .22;
        return <path key={index} className="notch" style={{ "--n": index / teeth.length } as CSSProperties}
            d={`M${x - .5} ${TOP - 3}H${x + step + .5}L${x + step / 2 + flat} ${y}H${x + step / 2 - flat}Z`} />;
    });
}

export function KeyDrawing({ seed, cap, engraving, className = "" }: { seed: string; cap?: string; engraving?: string | number; className?: string }) {
    return (
        <g className={`key ${className}`}>
            <path className="key-metal" d={`M${BLADE_START - 46} ${TOP - 8}H${BLADE_START - 14}V${TOP}H${BLADE_END}L852 158L${BLADE_END + 14} ${BOTTOM}H${BLADE_START - 14}V${BOTTOM + 8}H${BLADE_START - 46}Z`} />
            <path className="key-groove" d={`M${BLADE_START - 14} 170H812l8 9H${BLADE_START - 14}Z`} />
            <Notches seed={seed} />
            <path className="key-metal" d="M60 76L104 48H168L204 84V224L168 260H104L60 232L40 154Z" />
            {cap ? <path className="key-cap" style={{ fill: cap }} d="M60 76L104 48H168L186 66V242L168 260H104L60 232L40 154Z" /> : null}
            <circle className="key-hole" cx="84" cy="154" r="21" />
            {engraving !== undefined ? <text className="key-engraving" x="146" y="154" textAnchor="middle" dominantBaseline="central">{engraving}</text> : null}
        </g>
    );
}

/** The key in the vise. Remount it (key=) to cut again. */
export function CuttingBench({ seed, cutting }: { seed: string; cutting: boolean }) {
    return (
        <svg className={cutting ? "bench is-cutting" : "bench"} viewBox="20 0 880 300" aria-hidden="true">
            {seed ? <KeyDrawing seed={seed} engraving={seed.length} /> : null}
            <path className="jaw" d="M214 190H846V214H214Z" /><path className="jaw-base" d="M250 214H810L830 300H230Z" />
            <g className="screws"><circle cx="300" cy="252" r="15" /><path d="M290 252h20" /><circle cx="760" cy="252" r="15" /><path d="M752 246l16 12" /></g>
            <g className="cutter">
                <g className="sparks">{[[-60, 20], [-84, -4], [-70, -30], [-48, 44], [-100, 26], [-38, -18]].map(([x, y], index) =>
                    <path key={index} style={{ "--s": index } as CSSProperties} d={`M-6 44L${x} ${44 - y}`} />)}</g>
                <g className="wheel">
                    <path className="wheel-disc" d={Array.from({ length: 32 }, (_, index) => {
                        const angle = index * Math.PI / 16;
                        const radius = index % 2 ? 41 : 49;
                        return `${index ? "L" : "M"}${(Math.cos(angle) * radius).toFixed(1)} ${(Math.sin(angle) * radius).toFixed(1)}`;
                    }).join("") + "Z"} />
                    <circle className="wheel-hub" r="17" /><path className="wheel-mark" d="M-30 0H-20M20 0H30M0-30V-20M0 20V30" />
                </g>
            </g>
        </svg>
    );
}
