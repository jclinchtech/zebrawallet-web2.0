// Local-only visual harness: exact production HTML/CSS and the actual compiled controller.
// No browser control happens here; screenshots/interactions are performed through Codex's browser.
import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import ts from "typescript";

const origin = "http://127.0.0.1:3100";
const directory = ".impeccable/review/hero-motion";
const response = await fetch(origin);
if (!response.ok) throw new Error(`Local preview unavailable: ${response.status}`);
let html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
if (!html.includes("hero-payment-scene")) throw new Error("Restart the preview with the new motion build first.");
html = html.replaceAll("/_next/", `${origin}/_next/`);
const preference = ts.transpileModule(await readFile("lib/motion-preference.ts", "utf8"), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const controller = ts.transpileModule((await readFile("lib/hero-motion.ts", "utf8")).replace(/^import[^\n]+\n/m, ""), {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
}).outputText;
const toolbar = `<aside class="review-tools" aria-label="Local motion review controls">
<strong>Local motion review</strong>
<label>Review frame <select id="review-frame"><option value="live">Live motion</option><option value="0">Start</option><option value="1.5">Phone high</option><option value="4.5">Phone low</option><option value="2">Emblem high</option><option value="6">Emblem low</option></select></label>
<label><input id="review-reduce" type="checkbox"> Simulate reduced motion</label>
<label><input id="review-hidden" type="checkbox"> Simulate hidden tab</label>
<label><input id="review-static" type="checkbox"> Static fallback</label>
<button id="review-busy" type="button">Simulate busy main thread</button>
<output id="review-state" aria-live="polite"></output>
</aside>`;
const style = `<style>.review-tools{position:relative;margin:16px;background:#f5f4ec;color:#151b16;border:1px solid #4e574e;border-radius:4px;padding:12px;display:grid;gap:8px;font:12px/1.4 sans-serif;max-width:280px}.review-tools label{display:flex;align-items:center;gap:8px}.review-tools input{width:16px;height:16px}.review-tools select,.review-tools button{background:white;color:#151b16;border:1px solid #4e574e;padding:6px}.review-tools output{font-weight:bold}</style>`;
const script = `<script type="module">
${preference}
${controller}
// The toolbar changes test signals, never OS/browser settings or production behavior.
const art=document.querySelector('.hero-art'), hero=document.querySelector('.home-hero'), phone=document.querySelector('.hero-phone');
const frame=document.querySelector('#review-frame'), reduced=document.querySelector('#review-reduce'), hidden=document.querySelector('#review-hidden'), fallback=document.querySelector('#review-static'), output=document.querySelector('#review-state');
let connection, reduceSignal, visibilitySignal, current=STATIC_HERO_MOTION;
const seek=()=>{for(const animation of art.getAnimations({subtree:true})){if(frame.value==='live'){if(current.mode==='running')animation.play();else animation.pause();}else{animation.pause();animation.currentTime=Number(frame.value)*1000;}}};
const render=snapshot=>{current=snapshot;art.dataset.motion=snapshot.mode;output.value=snapshot.mode;requestAnimationFrame(seek);};
const start=()=>{
 connection?.dispose();render(STATIC_HERO_MOTION);
 if(fallback.checked)return;
 const sources=browserHeroMotionSources(hero,phone);if(!sources)return;
 const originalReduce=sources.watchReducedMotion, originalVisibility=sources.watchVisibility;
 sources.watchReducedMotion=notify=>{reduceSignal=()=>notify(reduced.checked||reducedMotionSnapshot());return originalReduce(reduceSignal);};
 sources.watchVisibility=notify=>{visibilitySignal=()=>notify(!hidden.checked&&document.visibilityState==='visible');return originalVisibility(visibilitySignal);};
 connection=connectHeroMotion(sources,render);
};
reduced.addEventListener('change',()=>reduceSignal?.());hidden.addEventListener('change',()=>visibilitySignal?.());fallback.addEventListener('change',start);
frame.addEventListener('change',seek);
document.querySelector('#review-busy').addEventListener('click',()=>{output.value='Busy thread for 1500ms';const end=performance.now()+1500;while(performance.now()<end){}output.value='Busy-thread test complete';});
start();
</script>`;
html = html.replace("</head>", `${style}</head>`).replace("</body>", `${toolbar}${script}</body>`);
await mkdir(directory, { recursive: true });
await writeFile(`${directory}/review.html`, html);
// The harness serves this one artifact on loopback, with no filesystem or proxy endpoints.
createServer((request, result) => {
  if (request.method !== "GET" || !["/", "/review.html"].includes(request.url)) {
    result.writeHead(404); result.end("Not found"); return;
  }
  result.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
  result.end(html);
}).listen(3102, "127.0.0.1", () => console.log("Motion review harness: http://127.0.0.1:3102"));
