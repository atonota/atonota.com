// Only background layers move. Keep controls, text and the selected product stationary.
const preference = matchMedia('(prefers-reduced-motion: reduce)');
type Layer = {layer: SVGElement | HTMLImageElement | HTMLCanvasElement; amount:number; unit:'px'|'%'};
const scenes = new Map<Element, Layer[]>();
// Browsers without view timelines use the same clipped photographs and scroll range.
if (!CSS.supports('animation-timeline: view()')) {
  for (const layer of document.querySelectorAll<HTMLImageElement>('main :is(.hero-media,.page-head-media,.split-media) img.photo')) {
    if(layer.parentElement) scenes.set(layer.parentElement,[{layer,amount:-4,unit:'%'}]);
  }
}
for (const layer of document.querySelectorAll<SVGElement | HTMLCanvasElement>('main [data-depth]')) {
  const parent = (layer instanceof SVGElement && layer.ownerSVGElement) || layer.parentElement;
  const amount = Number(layer.dataset.depth);
  if (!parent || !Number.isFinite(amount)) continue;
  if (!scenes.has(parent)) scenes.set(parent, []);
  scenes.get(parent)!.push({layer,amount,unit:'px'});
}

if (scenes.size && 'IntersectionObserver' in window) {
  const active = new Set<Element>();
  let frame = 0;
  function paint() {
    frame = 0;
    const viewport = window.innerHeight;
    const offsets = Array.from(active, scene => {
      const {top,height} = scene.getBoundingClientRect();
      return {scene, progress:Math.max(-1,Math.min(1,(viewport-2*top-height)/(viewport+height)))};
    });
    for (const {scene,progress} of offsets) {
      for (const {layer,amount,unit} of scenes.get(scene)!) {
        layer.style.setProperty('--depth-y', (progress*amount).toFixed(2)+unit);
      }
    }
  }
  function schedule() {
    if (!frame && active.size && !preference.matches) frame=requestAnimationFrame(paint);
  }
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) {
      if(entry.isIntersecting) active.add(entry.target);
      else active.delete(entry.target);
    }
    schedule();
  },{rootMargin:'100px'});
  function configure() {
    if (preference.matches || document.documentElement.hasAttribute('data-still')) {
      observer.disconnect();
      active.clear();
      cancelAnimationFrame(frame);
      frame=0;
      removeEventListener('scroll',schedule);
      removeEventListener('resize',schedule);
      scenes.forEach(layers=>layers.forEach(({layer})=>layer.style.removeProperty('--depth-y')));
    } else {
      scenes.forEach((_,scene)=>observer.observe(scene));
      addEventListener('scroll',schedule,{passive:true});
      addEventListener('resize',schedule);
    }
  }
  preference.addEventListener('change',configure);
  new MutationObserver(configure).observe(document.documentElement,{attributeFilter:['data-still']});
  configure();
}
