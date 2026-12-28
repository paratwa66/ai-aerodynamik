// Baut quellen/daten.js aus profile.json (Profilpunkte) und netz.json (Netzgewichte). Aufruf: node werkzeuge/db.js
const fs=require('fs'),vm=require('vm');global.NETZDATEN=JSON.parse(fs.readFileSync(__dirname+'/netz.json'));
vm.runInThisContext(fs.readFileSync(__dirname+'/../quellen/polar.js','utf8').replace(/^const /gm,'var '));
const D=JSON.parse(fs.readFileSync(__dirname+'/profile.json')),N=[],K=[],bad=[],seen=new Set();
for(const f in D){let P=[];for(const l of D[f].split(/\r?\n/)){const m=l.trim().replace(/,/g,'.').split(/[\s;]+/).slice(0,2).map(Number);if(m.length===2&&m.every(isFinite)&&l.trim())P.push(m)}
 try{ if(P.length<12)throw 'kurz'; let mx=Math.max(...P.map(p=>p[0]));if(mx>50){P=P.map(p=>[p[0]/100,p[1]/100]);mx/=100}
  P=P.filter((p,i)=>!i||Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1])>1e-9);
  // zwei Laeufe ab der Nase -> ersten umdrehen
  if(P[0][0]<.1*mx){let s=-1;for(let i=2;i<P.length-2;i++)if(P[i][0]<P[i-1][0]-.5*mx)s=i;if(s>0)P=P.slice(0,s).reverse().concat(P.slice(s));else throw 'laeufe'}
  const k=punkteZuKulfan(P),g=geometrie(k);
  // Anpassungsfehler
  const te=P[0];let e=0;
  if(!(g.d>1.5&&g.d<30)||Math.abs(g.w)>14||k.some(v=>!isFinite(v)||Math.abs(v)>3.9))throw 'form '+g.d.toFixed(1)+' '+g.w.toFixed(1);
  const q=Array.from(k,v=>Math.round(v*8192));const key=q.map(v=>Math.round(v/16)).join();if(seen.has(key))continue;seen.add(key);N.push(f.replace(/\.(dat|cor)$/i,''));K.push(...q)
 }catch(x){bad.push(f+': '+(x.message||x))}}
console.log(N.length,'verworfen',bad.length,bad.slice(0,14));
const b=Buffer.from(new Int16Array(K).buffer).toString('base64');fs.writeFileSync(__dirname+'/../quellen/daten.js','const NETZDATEN = '+fs.readFileSync(__dirname+'/netz.json')+';\nconst DBN = '+JSON.stringify(N.join('|'))+'.split("|"), DBK = "'+b+'";\n');
