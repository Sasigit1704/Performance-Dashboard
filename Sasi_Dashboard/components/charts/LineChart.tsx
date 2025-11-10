'use client';
import { useRef, useEffect } from 'react';
import { DataPoint } from '../../lib/types';

export default function LineChart({ data }: { data: DataPoint[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext('2d')!;
    const w = c.width = c.clientWidth;
    const h = c.height = c.clientHeight;
    const draw = () => {
      ctx.clearRect(0,0,w,h);
      ctx.beginPath();
      ctx.strokeStyle = '#007bff';
      data.forEach((p,i)=>{
        const x = (i/data.length)*w;
        const y = h - (p.value/100)*h;
        i===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      });
      ctx.stroke();
      requestAnimationFrame(draw);
    };
    draw();
  }, [data]);
  return <canvas ref={ref} style={{width:'100%',height:'300px'}} />;
}
