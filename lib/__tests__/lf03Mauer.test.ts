import {expect, it} from "vitest";
import { BETT, BREITE, FUGE, RASTER, lotpendel, moertelfeld, schichtlage, steinreihe, streichen } from "../lf03Mauer";

it("hält beide Wandenden und die Fugenbreite bei jeder einstellbaren Verschiebung",()=>{
  for(let p=0;p<=50;p+=5){
    const reihe=steinreihe(p);
    expect(reihe[0].x-reihe[0].breite/2).toBeCloseTo(-BREITE/2);
    expect(reihe.at(-1)!.x+reihe.at(-1)!.breite/2).toBeCloseTo(BREITE/2);
    for(const [i,stein] of reihe.entries()){
      expect(stein.breite).toBeGreaterThan(0);
      if(i)expect(stein.x-stein.breite/2-reihe[i-1].x-reihe[i-1].breite/2).toBeCloseTo(FUGE);
    }
  }
  expect(steinreihe(0)).toHaveLength(5);
  const halb=steinreihe(50);
  expect(halb).toHaveLength(6);
  expect(halb[0].breite).toBeCloseTo(RASTER/2-FUGE);
  expect(halb.at(-1)!.breite).toBeCloseTo(halb[0].breite);
});
it("lässt das Lot unabhängig ausschwingen und hält die Fußschicht fest",()=>{
  for(let grad=-8;grad<=8;grad++){
    expect(Math.abs(schichtlage(0,grad))).toBe(0);
    expect(schichtlage(4,grad)).toBeCloseTo(-schichtlage(4,-grad));
    expect(Math.abs(schichtlage(4,grad))).toBeLessThan(.34);
  }
  expect(lotpendel(.5)).toBeLessThan(lotpendel(0));
  expect(lotpendel(1)).toBeCloseTo(0);
});
it("füllt oder entfernt alle neun Felder, auch bei schnellen Strichen",()=>{
  let maske=0;
  BETT.forEach(([x,,z],i)=>expect(moertelfeld({x,z})).toBe(i));
  for(const z of [-.85,0,.85])maske=streichen(maske,{x:-2,z},{x:2,z},false);
  expect(maske).toBe(511);
  expect(streichen(maske,{x:0,z:1},{x:0,z:-1},true)).toBe(511-2-16-128);
  expect(streichen(0,{x:3,z:-1},{x:3,z:1},false)).toBe(0);
  expect(streichen(0,{x:-1.7,z:-.85},{x:1.7,z:.85},false)).toBe(273);
  for(let m=0;m<512;m++)for(let i=0;i<9;i++){
    const [x,,z]=BETT[i];
    const a=streichen(m,{x,z},{x,z},false);
    if(a!==(m | (1<<i)))throw Error("Auftrag "+m);
    if(streichen(a,{x,z},{x,z},true)!==(m & ~(1<<i)))throw Error("Abtrag "+m);
  }
});
