'use client';
import { useRef, useEffect } from 'react';
import { DataPoint } from '../../lib/types';
export default function BarChart({ data }: { data: DataPoint[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const w = c.width = c.clientWidth;
    const h = c.height = c.clientHeight;
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      const bars = 50, bw = w/bars, chunk = Math.floor(data.length/bars);
      ctx.fillStyle = '#00b894';
      for(let i=0;i<bars;i++){
        const seg = data.slice(i*chunk,(i+1)*chunk);
        const avg = seg.reduce((s,p)=>s+p.value,0)/Math.max(1,seg.length);
        const bh = (avg/100)*h;
        ctx.fillRect(i*bw,h-bh,bw-2,bh);
      }
      requestAnimationFrame(draw);
    };
    draw();
  }, [data]);
  return <canvas ref={ref} style={{width:'100%',height:'250px'}} />;
}
