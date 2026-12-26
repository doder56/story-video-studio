import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const scenes = [
  {title:'МАКСИМ НЕ МОГ ПОДТЯНУТЬСЯ НИ РАЗУ',sub:'Но решил проверить, что изменится за 30 дней.',place:'ШКОЛЬНЫЙ ДВОР',bg:'#152238'},
  {title:'ДЕНЬ 1. ПЕРВАЯ ПОПЫТКА',sub:'Одноклассник Денис усмехнулся: «У тебя всё равно не выйдет».',place:'СПОРТИВНАЯ ПЛОЩАДКА',bg:'#20364b'},
  {title:'МАКСИМ НАЧАЛ С МАЛОГО',sub:'Он тренировался постепенно, не забывая об отдыхе.',place:'ДЕНЬ ЗА ДНЁМ',bg:'#1d3b3a'},
  {title:'АНЯ ЗАМЕТИЛА ЕГО СТАРАНИЯ',sub:'«Ты правда не бросил? Это круто», — сказала она.',place:'ПОСЛЕ УРОКОВ',bg:'#49314c'},
  {title:'ПРОШЛО ДВЕ НЕДЕЛИ',sub:'Результат не появился за ночь. Но Максим стал увереннее.',place:'ДЕНЬ 15',bg:'#34445b'},
  {title:'ДЕНИС ПЕРЕСТАЛ СМЕЯТЬСЯ',sub:'Теперь он сам спросил, как Максиму удаётся не сдаваться.',place:'ДЕНЬ 23',bg:'#3e3b2d'},
  {title:'ДЕНЬ 30. ПРОВЕРКА В ШКОЛЕ',sub:'На школьном спортивном испытании Максим показал свой прогресс.',place:'СПОРТИВНЫЙ ЗАЛ',bg:'#183d40'},
  {title:'ЭТО БЫЛО ТОЛЬКО НАЧАЛО',sub:'Главная победа — он доказал себе, что может идти к цели.',place:'НОВАЯ ЦЕЛЬ',bg:'#252747'}
];

const Person: React.FC<{x:number;y:number;scale?:number;color:string;pose?:number}> = ({x,y,scale=1,color,pose=0}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle cx="0" cy="-112" r="27" fill="#d9a47d"/>
    <path d="M-26 -123 Q-20 -157 13 -145 Q31 -136 25 -111 Q9 -131 -8 -126Z" fill="#25202a"/>
    <path d="M-24 -78 Q0 -91 24 -78 L35 -15 L-34 -15Z" fill={color}/>
    <path d={pose===1?'M-23 -70 L-63 -115 L-55 -123 L-8 -83':'M-23 -70 L-43 -22 L-34 -18 L-8 -63'} stroke="#d9a47d" strokeWidth="13" strokeLinecap="round" fill="none"/>
    <path d={pose===1?'M23 -70 L62 -115 L54 -123 L8 -83':'M23 -70 L43 -22 L34 -18 L8 -63'} stroke="#d9a47d" strokeWidth="13" strokeLinecap="round" fill="none"/>
    <path d="M-18 -15 L-22 52 L-8 52 L2 -15Z M8 -15 L18 52 L32 52 L19 -15Z" fill="#202b3b"/>
    <path d="M-22 52 L-30 59 L-2 59 L-5 52 M18 52 L15 59 L43 59 L32 52" fill="#e9edf4"/>
  </g>
);

export const StoryVideo: React.FC = () => {
  const frame=useCurrentFrame();
  const {fps,durationInFrames}=useVideoConfig();
  const sceneIndex=Math.min(7,Math.floor(frame/450));
  const local=frame%450;
  const scene=scenes[sceneIndex];
  const fade=interpolate(local,[0,18,420,449],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
  const progress=frame/durationInFrames;
  const pulse=1+Math.sin(local/18)*0.018;
  return <AbsoluteFill style={{background:scene.bg,color:'white',fontFamily:'Arial, sans-serif',opacity:fade}}>
    <AbsoluteFill style={{background:'radial-gradient(circle at 75% 30%, #ffffff18, transparent 40%)'}}/>
    <div style={{position:'absolute',top:70,left:110,fontSize:22,letterSpacing:7,color:'#a9c6ff',fontWeight:800}}>ИСТОРИЯ • 30 ДНЕЙ</div>
    <div style={{position:'absolute',left:110,top:220,width:980,zIndex:2}}>
      <div style={{fontSize:64,fontWeight:900,lineHeight:1.08,textShadow:'0 8px 25px #0008'}}>{scene.title}</div>
      <div style={{fontSize:31,lineHeight:1.35,marginTop:32,color:'#e5eaf4',maxWidth:900}}>{scene.sub}</div>
      <div style={{marginTop:42,fontSize:19,letterSpacing:5,color:'#9fb9e8',fontWeight:800}}>{scene.place}</div>
    </div>
    <svg viewBox="0 0 1920 1080" style={{position:'absolute',inset:0,width:'100%',height:'100%'}}>
      <path d="M1120 810 H1810" stroke="#ffffff55" strokeWidth="10" strokeLinecap="round"/>
      <path d="M1220 810 V380 Q1220 345 1255 345 H1690 Q1725 345 1725 380 V810" stroke="#dce8ff" strokeWidth="17" fill="none" strokeLinecap="round"/>
      <path d="M1210 810 H1735" stroke="#ffffff" strokeWidth="18" strokeLinecap="round"/>
      {sceneIndex===0 ? <Person x={1450} y={750} scale={1.35} color="#3778cf"/> : <Person x={1450} y={750} scale={1.35*pulse} color="#3778cf" pose={sceneIndex===6?1:0}/>}
      {sceneIndex===1 || sceneIndex===5 ? <Person x={1690} y={770} scale={1.1} color="#d65b55"/> : null}
      {sceneIndex===3 ? <Person x={1770} y={770} scale={0.95} color="#e7a1c2"/> : null}
      <circle cx="1500" cy="245" r="6" fill="#fff"/>
      <path d="M1490 245 H1510 M1500 235 V255" stroke="#fff" strokeWidth="3"/>
    </svg>
    <div style={{position:'absolute',bottom:78,left:110,right:110,height:7,background:'#ffffff30',borderRadius:10}}>
      <div style={{height:'100%',width:`${progress*100}%`,background:'#8bb8ff',borderRadius:10}}/>
    </div>
    <div style={{position:'absolute',bottom:100,right:110,fontSize:20,color:'#d8e2f5'}}>ДЕНЬ {Math.min(30,Math.floor(frame/(durationInFrames/30))+1)} / 30</div>
    {sceneIndex===7 && local>180 ? <div style={{position:'absolute',bottom:190,left:110,fontSize:26,fontWeight:800,color:'#b8d1ff'}}>ПОДПИШИСЬ, ЕСЛИ ХОЧЕШЬ ЕЩЁ ТАКИЕ ИСТОРИИ</div> : null}
  </AbsoluteFill>;
};