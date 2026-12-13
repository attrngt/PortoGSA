import CurvedLoop from "./CurvedLoop";

/*
  React Bits CurvedLoop with "code ✦ solve ✦ build", used as the divider in
  the Projects section and between projects on a category page. It can be dragged; it stops for reduced motion.
*/
const LoopBand = ({ curve = 120, size = 64, className = "" }) => (
  <div className={`loop-band font-display ${className}`}>
    <CurvedLoop
      marqueeText="code ✦ solve ✦ build"
      separator="✦"
      speed={1}
      curveAmount={curve}
      fontSize={size}
      fontWeight={700}
      edgeFade={0.15}
    />
  </div>
);

export default LoopBand;
