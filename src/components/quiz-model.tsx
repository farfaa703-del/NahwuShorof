"use client";
import { useEffect, useRef } from 'react';
import { drawQuizModel, type ModelKind, type ModelState } from '@/lib/quiz-3d';

// Canvas is part of the actual answer button; keyboard and touch use the same controls.
export function QuizModel({kind,index=0,state='idle'}:{kind:ModelKind;index?:number;state?:ModelState}){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{
  const canvas=ref.current;if(!canvas)return;const ctx=canvas.getContext('2d');if(!ctx)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf=0;const start=performance.now();
  function render(now:number){const p=state==='idle'||reduced?1:Math.min(1,(now-start)/650);if(ctx&&canvas)drawQuizModel(ctx,kind,index,state,p,canvas.width,canvas.height);if(p<1)raf=requestAnimationFrame(render);}
  render(start);return ()=>cancelAnimationFrame(raf);
 },[kind,index,state]);
 return <canvas ref={ref} className="arc-model" width={320} height={226} aria-hidden="true"/>;
}
