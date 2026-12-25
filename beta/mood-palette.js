/* Registro Mental — única fonte das cores das notas de humor (0–10).
   Alterar as onze cores aqui atualiza registro, Histórico e gráficos.
   A nota zero no gráfico de linha tem tratamento visual separado e explícito. */
(() => {
  'use strict';
  const colors = Object.freeze({0:'#2A223A',1:'#FF4B4B',2:'#FF7A1A',3:'#FF9F0A',4:'#FFD60A',5:'#FFE119',6:'#BEEA2E',7:'#57D65A',8:'#31C46C',9:'#20D6A3',10:'#39E6D4'});
  const graphZero = Object.freeze({color:'#FF3B30',border:'#FF766D',glow:'#7657FF'});
  const rgb = hex => {const n=parseInt(hex.slice(1),16);return[(n>>16)&255,(n>>8)&255,n&255]};
  const blendWhite=(hex,t)=>'#'+rgb(hex).map(v=>Math.round(v+(255-v)*t).toString(16).padStart(2,'0')).join('').toUpperCase();
  const contrast=hex=>{const [r,g,b]=rgb(hex).map(v=>{const x=v/255;return x<=.04045?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b>.179?'#15151B':'#FFFFFF'};
  const entries=Object.freeze(Object.fromEntries(Object.entries(colors).map(([score,color])=>[score,Object.freeze({color,border:score==='0'?graphZero.glow:blendWhite(color,.35),text:contrast(color),glow:score==='0'?'rgba(118,87,255,.52)':'rgba('+rgb(color).join(',')+',.38)'})])));
  const get = score => entries[Math.max(0,Math.min(10,Math.round(Number(score)||0)))];
  window.RM_MOOD_PALETTE=Object.freeze({colors,entries,get,graphZero});
  for(const [score,color] of Object.entries(colors))document.documentElement.style.setProperty('--rm-mood-color-'+score,color);

  // Independent semantic palette for 0–4 emotional dimensions.
  const dimensions=Object.freeze({anxiety:'#F07800',happiness:'#46C936',energy:'#00AEEA',irritability:'#F04455',activation:'#E83FC5',sadness:'#5266EE',concentration:'#00A7A5',sleepiness:'#895EEA'});
  const hashHue=text=>{let h=0;for(const ch of String(text||''))h=(h*31+ch.charCodeAt(0))%360;return h};
  const dimensionColor=dimension=>{if(!dimension)return '#7259D6';const id=typeof dimension==='string'?dimension:dimension.id||dimension.label;return dimensions[id]||'hsl('+hashHue(id)+' 76% 52%)'};
  window.RM_DIMENSION_PALETTE=Object.freeze({colors:dimensions,get:dimensionColor});
  for(const [id,color] of Object.entries(dimensions))document.documentElement.style.setProperty('--rm-dimension-color-'+id,color);
})();
