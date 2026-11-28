import React, { useRef, useEffect } from 'react'
import { forwardKinematics } from './kinematics.js'
import 'bootstrap/dist/css/bootstrap.css'

let w = 650
let h = 400
let originx = 300
let originy = 300
function Visualizer({ arm }) {
  const canvasRef = useRef(null)
  let displayed = useRef({ ...arm })
  let id = (useRef(null))
  const draw = () => {
    const d = displayed.current;
    const c2d = canvasRef.current.getContext("2d")
    if (!d) return;
    const r = forwardKinematics(d.L1, d.L2, d.angle1, d.angle2)

    const base = { x: originx, y: originy }
    const joint = { x: originx + r.joint.x, y: originy - r.joint.y }
    const tip = { x: originx + r.tip.x, y: originy - r.tip.y }
    c2d.clearRect(0, 0, w, h)

    c2d.lineWidth = 1;
    c2d.strokeStyle = "#e5edf5";
    for (let x = originx % 50; x < w; x += 50) {
      c2d.beginPath(); c2d.moveTo(x, 0); c2d.lineTo(x, h); c2d.stroke();
    }
    for (let y = originy % 50; y < h; y += 50) {
      c2d.beginPath(); c2d.moveTo(0, y); c2d.lineTo(w, y); c2d.stroke();
    }
    c2d.strokeStyle = "#94a3b8";
    c2d.beginPath(); c2d.moveTo(0, originy); c2d.lineTo(w, originy); c2d.stroke();
    c2d.beginPath(); c2d.moveTo(originx, 0); c2d.lineTo(originx, h); c2d.stroke();
    c2d.lineCap = "round";
    c2d.lineWidth = 8;
    c2d.strokeStyle = "#2563eb";
    c2d.beginPath(); c2d.moveTo(base.x, base.y); c2d.lineTo(joint.x, joint.y); c2d.stroke();
    c2d.strokeStyle = "#2563eb";
    c2d.beginPath(); c2d.moveTo(joint.x, joint.y); c2d.lineTo(tip.x, tip.y); c2d.stroke();

    [[base, "#1f3a4d", 9], [joint, "#1f3a4d", 7], [tip, "#c0392b", 7]].forEach(([p, color, rad]) => {
      c2d.fillStyle = color;
      c2d.beginPath(); c2d.arc(p.x, p.y, rad, 0, 2 * Math.PI); c2d.fill();
    });
  }

  useEffect(() => {
    function step() {
      const d = displayed.current;
      let moving = false;
      ["L1", "L2", "angle1", "angle2"].forEach((key) => {
        const diff = arm[key] - d[key];
        if (Math.abs(diff) > 0.05) {
          d[key] += diff * 0.2;
          moving = true;
        } else {
          d[key] = arm[key];
        }
      });
      draw();
      if (moving) id.current = requestAnimationFrame(step);
    }
    cancelAnimationFrame(id.current);
    step();
    return () => cancelAnimationFrame(id.current);
  }, [arm]);

  return (
    <div className="card">
      <div className='card-header'><h1>Vizualization</h1></div>
      <div className="card-body">
        <canvas ref={canvasRef} width={w} height={h}></canvas>
      </div>
    </div>
  )
}
export default Visualizer;