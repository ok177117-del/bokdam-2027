import Lunar from "korean-lunar-calendar";
import {calculateFourPillars as pillars} from "manseryeok";
import confetti from "canvas-confetti";
import capture from "html2canvas";
import {tsParticles} from "@tsparticles/engine";
import {loadSnowPreset} from "@tsparticles/preset-snow";
export {Lunar,pillars,confetti,capture};
export async function snow(){
  await loadSnowPreset(tsParticles);
  return tsParticles.load({id:"snow",options:{preset:"snow",fullScreen:{enable:false},background:{color:{value:"transparent"},opacity:0},fpsLimit:35,particles:{color:{value:"#ffffff"},move:{speed:{min:0.5,max:1.6}},size:{value:{min:1,max:3.8}},number:{value:75},opacity:{value:{min:0.4,max:0.95}}}}})
}
