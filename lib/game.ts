export type Color=0|1|2|3;
export type Mode='classic'|'quick'|'master';
export type Level='easy'|'normal'|'hard';
export type Player={id:Color;name:string;bot:boolean;pieces:number[];captures:number};
export type Game={players:Player[];mode:Mode;team:boolean;turn:number;phase:'roll'|'move'|'end';dice:number;sixes:number;winner:Color|null;message:string;round:number};
export const path: [number,number][]=[[6,1],[6,2],[6,3],[6,4],[6,5],[5,6],[4,6],[3,6],[2,6],[1,6],[0,6],[0,7],[0,8],[1,8],[2,8],[3,8],[4,8],[5,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],[7,14],[8,14],[8,13],[8,12],[8,11],[8,10],[8,9],[9,8],[10,8],[11,8],[12,8],[13,8],[14,8],[14,7],[14,6],[13,6],[12,6],[11,6],[10,6],[9,6],[8,5],[8,4],[8,3],[8,2],[8,1],[8,0],[7,0],[6,0]];
export const safe=new Set([0,8,13,21,26,34,39,47]);
export const homes:[number,number][]=[[0,0],[0,9],[9,9],[9,0]];
export const lanes:[number,number][][]=[Array.from({length:6},(_,i)=>[7,i+1]),Array.from({length:6},(_,i)=>[i+1,7]),Array.from({length:6},(_,i)=>[7,13-i]),Array.from({length:6},(_,i)=>[13-i,7])];
export function global(id:Color,p:number){return p>=0&&p<=50?(id*13+p)%52:-1}
export function coords(id:Color,p:number,t:number):[number,number]{if(p<0){const [r,c]=homes[id];return[r+1.7+Math.floor(t/2)*2,c+1.7+(t%2)*2]}const [r,c]=p<=50?path[global(id,p)]:lanes[id][p-51];return[r+.5,c+.5]}
export function create(count:2|4,bots:boolean,mode:Mode,team:boolean,name='أنت'):Game{const ids:Color[]=count===2?[0,2]:[0,1,2,3];return{players:ids.map((id,i)=>({id,name:i===0?name:bots?'الكمبيوتر '+i:['الأحمر','الأخضر','الأصفر','الأزرق'][id],bot:bots&&i>0,pieces:[-1,-1,-1,-1],captures:0})),mode,team:team&&count===4,turn:0,phase:'roll',dice:0,sixes:0,winner:null,message:'ارمِ النرد',round:1}}
export function active(s:Game){return s.players[s.turn]}
export function ally(s:Game,a:Color,b:Color){return a===b||s.team&&a%2===b%2}
export function done(p:Player,s:Game){return p.pieces.filter(x=>x===56).length>=(s.mode==='quick'?1:4)}
function occupants(s:Game,g:number){return s.players.flatMap(p=>p.pieces.flatMap((v,t)=>global(p.id,v)===g?[{p,t}]:[]))}
function blocked(s:Game,p:Player,g:number){return s.mode==='master'&&!safe.has(g)&&s.players.some(q=>!ally(s,p.id,q.id)&&occupants(s,g).filter(o=>o.p.id===q.id).length>=2)}
export function legal(s:Game,d=s.dice){if(s.phase==='end'||!Number.isInteger(d)||d<1||d>6)return[];const p=active(s);if(done(p,s))return[];return p.pieces.flatMap((x,t)=>{if(x===56||x<0&&d!==6)return[];const n=x<0?0:x+d;if(n>56||s.mode==='master'&&n>=51&&p.captures===0)return[];for(let k=Math.max(0,x+1);k<=Math.min(50,n);k++)if(blocked(s,p,global(p.id,k)))return[];return[t]})}
function advance(s:Game,extra:boolean,msg:string):Game{let turn=s.turn;if(!extra||done(active(s),s)){do{turn=(turn+1)%s.players.length}while(done(s.players[turn],s));}return {...s,turn,sixes:turn!==s.turn||s.dice!==6?0:s.sixes,phase:'roll',dice:0,message:msg,round:s.round+1}}
export function roll(s:Game,d:number):Game{if(s.phase!=='roll'||!Number.isInteger(d)||d<1||d>6)return s;const n:Game={...s,dice:d,sixes:d===6?s.sixes+1:0,phase:'move',message:active(s).name+' رمى '+d};if(n.sixes===3)return advance(n,false,'ثلاث ستات متتالية — انتهى الدور');if(!legal(n).length)return advance(n,d===6,'لا توجد حركة بعد رمي '+d);return n}
export function move(s:Game,t:number):Game{if(s.phase!=='move'||!legal(s).includes(t))return s;const n:Game={...s,players:s.players.map(p=>({...p,pieces:[...p.pieces]}))};const p=active(n),x=p.pieces[t],v=x<0?0:x+n.dice,g=global(p.id,v);p.pieces[t]=v;let hits=0;if(g>=0&&!safe.has(g))for(const o of occupants(n,g))if(!ally(n,p.id,o.p.id)){o.p.pieces[o.t]=-1;hits++;p.captures++}if(done(p,n)&&(!n.team||n.players.filter(q=>ally(n,p.id,q.id)).every(q=>done(q,n))))return{...n,phase:'end',winner:p.id,message:p.name+' فاز!'};return advance(n,n.dice===6||hits>0||v===56,p.name+(hits?' أسر '+hits+' قطعة':v===56?' وصل إلى القصر':' حرّك قطعة'))}
export function choose(s:Game,level:Level,random=Math.random){const l=legal(s);if(!l.length)return -1;if(level==='easy')return l[Math.floor(random()*l.length)];const p=active(s);const score=(t:number)=>{const x=p.pieces[t],n=x<0?0:x+s.dice,g=global(p.id,n);let v=n*.5+(x<0?36:0)+(n===56?130:0)+(n>=51?30:0)+(safe.has(g)?20:0);if(g>=0&&!safe.has(g)){v+=occupants(s,g).filter(o=>!ally(s,p.id,o.p.id)).length*100;for(const q of s.players)if(!ally(s,p.id,q.id))for(const k of q.pieces){const a=global(q.id,k),d=(g-a+52)%52;if(a>=0&&d>=1&&d<=6&&k+d<=50)v-=level==='hard'?23:5}}return v};return l.reduce((b,t)=>score(t)>score(b)?t:b,l[0])}
export function randomDie(){const a=new Uint32Array(1);do{crypto.getRandomValues(a)}while(a[0]>=4294967292);return a[0]%6+1}

/** Visual-only intermediate positions: authoritative move is applied once after the last step. */
export function movementSteps(s:Game,index:number):number[]{if(s.phase!=='move'||!legal(s).includes(index))return [];const old=active(s).pieces[index];return old<0?[0]:Array.from({length:s.dice},(_,i)=>old+i+1)}
/** Every face is shown before the independently drawn result. */
export function diceFrames(final:number):number[]{const first=final%6;const cycle=Array.from({length:6},(_,i)=>(first+i)%6+1);return [...cycle,...cycle,...cycle.slice(0,4),final]}
