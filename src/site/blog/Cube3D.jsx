import { forwardRef } from "react";

const FACES = ["front", "back", "right", "left", "top", "bottom"];

/**
 * Small glass cube built with CSS 3D transforms (no WebGL).
 * `glyph` is printed on the front/back faces, `label` on the sides.
 * Pass `spin="scroll"` and set the --ry / --rx CSS variables from outside to drive it manually.
 */
const Cube3D = forwardRef(function Cube3D({ size = 56, glyph = "◆", label = "", hue = "mint", spin = "auto", className = "" }, ref) {
  return (
    <div className={`cube cube--${hue} cube--${spin} ${className}`} style={{ "--s": `${size}px` }} aria-hidden="true">
      <div className="cube__inner" ref={ref}>
        {FACES.map((f) => (
          <span key={f} className={`cube__face cube__face--${f}`}>
            {f === "front" || f === "back" ? glyph : f === "top" || f === "bottom" ? "" : label}
          </span>
        ))}
      </div>
    </div>
  );
});

export default Cube3D;
