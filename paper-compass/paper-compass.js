// Copyright (c) 2026 Brajesh Kumar. MIT licensed. All illustrations original.
const html="<style>:host{display:block;min-width:0;color:#302e26;font:14px/1.35 system-ui,sans-serif;--ink:#38574f;--rust:#9c4839;--brass:#947347}*{box-sizing:border-box}figure{margin:0;position:relative;overflow:hidden;isolation:isolate;border:1px solid #a8967e;border-radius:12px;background:radial-gradient(ellipse at 54% 45%,#f7eed7,#ede0c8 68%,#d8c7a9)}figcaption{padding:12px 13px 0;color:#5f5143;font:700 11px/1.4 monospace;letter-spacing:.14em;text-transform:uppercase}svg{width:100%;height:auto;max-height:276px;display:block}.inputs{display:grid;gap:8px;padding:0 13px 13px}.row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:7px}button,input,select{font:inherit;min-height:44px;color:inherit}button,select{cursor:pointer;border:1px solid #8a745b;border-radius:7px;background:#f2e6cc;padding:7px 10px}button[aria-pressed=true]{background:#405b51;color:#fff7e4;border-color:#405b51}button:disabled{opacity:.46;cursor:default}button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid #234b42;outline-offset:3px}input[type=range]{width:100%;accent-color:#466c5e;margin:0}output{font:700 13px/1.4 monospace;color:#284a40}.line{fill:none;stroke:#698579;stroke-width:1.4}.light{fill:none;stroke:#f8edd4;stroke-width:1.5}.etch{fill:none;stroke:#625b4e;stroke-width:1.1}.brass{fill:url(#brass);stroke:#85673d;stroke-width:1.8}.sheet{fill:url(#sheet);stroke:#9f8d6c;stroke-width:1.3}.sign{font:700 15px monospace;letter-spacing:2px;fill:#38564c}.micro{font:700 10px monospace;letter-spacing:1.4px;fill:#625846}.shadow{fill:#594a30;opacity:.32;filter:url(#blur)}@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition:none!important;animation:none!important}}</style><style>.needle{transform-origin:271px 126px;transform:rotate(var(--bearing,0deg))}svg{touch-action:none;cursor:grab}svg:active{cursor:grabbing}</style><figure><figcaption>IM / 01 PAPER COMPASS</figcaption><svg viewBox=\"0 0 540 252\" aria-hidden=\"true\"><defs><linearGradient id=\"brass\" x2=\"1\" y2=\"1\"><stop stop-color=\"#f8db9a\"/><stop offset=\".19\" stop-color=\"#b6955d\"/><stop offset=\".39\" stop-color=\"#f3d69a\"/><stop offset=\".63\" stop-color=\"#a58452\"/><stop offset=\"1\" stop-color=\"#785a3e\"/></linearGradient><linearGradient id=\"sheet\" x2=\"1\" y2=\"1\"><stop stop-color=\"#fff1d0\"/><stop offset=\".62\" stop-color=\"#ead9af\"/><stop offset=\"1\" stop-color=\"#d5be95\"/></linearGradient><filter id=\"blur\"><feGaussianBlur stdDeviation=\"6\"/></filter><pattern id=\"speck\" width=\"11\" height=\"9\" patternUnits=\"userSpaceOnUse\"><path d=\"M1 1h1m3 7h1m4-4h1\" stroke=\"#765c3b\" stroke-opacity=\".24\"/></pattern></defs><rect width=\"540\" height=\"252\" fill=\"url(#speck)\" opacity=\".62\"/><path d=\"M20 28h500v194H20zM20 54h500m-500 141h500M49 28v194m442-194v194m-472-51 93-47m372-46 39-22m-50 158 49-26\" fill=\"none\" stroke=\"#8f8064\" stroke-opacity=\".25\"/><path d=\"M31 36h29m-22 12V33m441 175h27m-6-13v16\" fill=\"none\" stroke=\"#8b7a5d\" stroke-opacity=\".68\"/>\n<ellipse class=\"shadow\" cx=\"273\" cy=\"209\" rx=\"146\" ry=\"22\"/><circle class=\"brass\" cx=\"271\" cy=\"126\" r=\"86\"/><circle class=\"sheet\" cx=\"271\" cy=\"126\" r=\"75\"/><circle class=\"etch\" cx=\"271\" cy=\"126\" r=\"64\" stroke-dasharray=\"1 5\"/><circle class=\"line\" cx=\"271\" cy=\"126\" r=\"55\"/>\n<path class=\"etch\" d=\"M271 68v12m0 95v12m-58-61h12m96 0h12m-101-40 7 7m64 66 7 8m0-80-7 7m-65 66-7 7\"/><path d=\"M271 79l8 38 39 9-39 9-8 36-8-36-38-9 38-9Z\" fill=\"#6b8574\" opacity=\".26\"/>\n<text class=\"micro\" x=\"271\" y=\"66\" text-anchor=\"middle\">N</text><text class=\"micro\" x=\"271\" y=\"193\" text-anchor=\"middle\">S</text><text class=\"micro\" x=\"336\" y=\"130\">E</text><text class=\"micro\" x=\"207\" y=\"130\">W</text>\n<g class=\"needle\"><path d=\"M260 127l11-48 11 48-11 47Z\" fill=\"#a24537\" stroke=\"#673b33\"/><path d=\"M260 127l11 47 11-47Z\" fill=\"#597c70\" stroke=\"#344c43\"/><path d=\"M271 82v89\" stroke=\"#fff3d6\" opacity=\".45\"/></g><circle class=\"brass\" cx=\"271\" cy=\"126\" r=\"7\"/><circle cx=\"271\" cy=\"127\" r=\"2.5\" fill=\"#765838\"/>\n<text x=\"91\" y=\"113\" class=\"sign\">BEARING</text><text class=\"micro\" x=\"365\" y=\"156\">HAND / 01</text></svg><div class=\"inputs\"><label class=\"row\" for=\"bearing\">Bearing <output>000°</output></label><input id=\"bearing\" type=\"range\" min=\"0\" max=\"359\" value=\"0\" aria-label=\"Bearing in degrees\"></div></figure>";
export class InkMeridianPaperCompass extends HTMLElement {
  #root;#heading=0;#angle=0;#goal=0;#velocity=0;#frame=0;#last=0;#motion;#life;#drag=null;
  constructor(){
    super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=html;
    const range=this.#root.querySelector('input'),svg=this.#root.querySelector('svg');
    range.oninput=()=>this.heading=range.value;range.onchange=()=>this.#emit({heading:this.heading});
    const dragTo=e=>{
      const b=svg.getBoundingClientRect(),scale=Math.min(b.width/540,b.height/252);
      const x=e.clientX-(b.left+(b.width-540*scale)/2+271*scale),y=e.clientY-(b.top+(b.height-252*scale)/2+126*scale);
      if(Math.hypot(x,y)>5)this.heading=(Math.atan2(x,-y)*180/Math.PI+360)%360;
    };
    svg.addEventListener('pointerdown',e=>{if(e.button!==0||this.#drag)return;this.#drag={id:e.pointerId,start:this.heading};svg.setPointerCapture(e.pointerId);dragTo(e);});
    svg.addEventListener('pointermove',e=>{if(e.pointerId===this.#drag?.id)dragTo(e);});
    svg.addEventListener('pointerup',e=>{if(e.pointerId!==this.#drag?.id)return;dragTo(e);this.#drag=null;this.#emit({heading:this.heading});});
    const cancel=e=>{if(e.pointerId===this.#drag?.id){const start=this.#drag.start;this.#drag=null;this.heading=start;}};
    svg.addEventListener('pointercancel',cancel);svg.addEventListener('lostpointercapture',cancel);
  }
  connectedCallback(){this.#life?.abort();this.#life=new AbortController();this.#motion=matchMedia('(prefers-reduced-motion: reduce)');this.#motion.addEventListener('change',()=>this.#wake(),{signal:this.#life.signal});this.#wake();}
  disconnectedCallback(){this.#life?.abort();cancelAnimationFrame(this.#frame);this.#frame=0;this.#last=0;if(this.#drag){const prev=this.#drag.start;this.#drag=null;this.heading=prev;}}
  get heading(){return this.#heading;}
  set heading(value){
    if(!Number.isFinite(Number(value)))return;
    const n=((Math.round(Number(value))%360)+360)%360;
    const delta=((n-this.#goal+180)%360+360)%360-180;
    this.#goal+=delta;this.#heading=n;
    this.#root.querySelector('input').value=String(n);this.#root.querySelector('output').value=String(n).padStart(3,'0')+'°';this.#wake();
  }
  #draw(){this.#root.querySelector('figure').style.setProperty('--bearing',this.#angle.toFixed(2)+'deg');}
  #wake(){
    if(!this.isConnected||this.#motion?.matches){cancelAnimationFrame(this.#frame);this.#frame=0;this.#last=0;this.#velocity=0;this.#angle=this.#goal;this.#draw();return;}
    if(this.#frame)return;
    const tick=t=>{
      const dt=this.#last?Math.max(.004,Math.min(.03,(t-this.#last)/1000)):.016;this.#last=t;
      this.#velocity+=((this.#goal-this.#angle)*170-this.#velocity*17)*dt;this.#angle+=this.#velocity*dt;
      if(Math.abs(this.#goal-this.#angle)<.05&&Math.abs(this.#velocity)<.1){this.#angle=this.#goal;this.#velocity=0;this.#frame=0;this.#last=0;this.#draw();return;}
      this.#draw();this.#frame=requestAnimationFrame(tick);
    };this.#frame=requestAnimationFrame(tick);
  }
  #emit(detail){this.dispatchEvent(new CustomEvent('meridian-change',{detail,bubbles:true,composed:true}));}
}
if(!customElements.get('ink-meridian-paper-compass'))customElements.define('ink-meridian-paper-compass',InkMeridianPaperCompass);
