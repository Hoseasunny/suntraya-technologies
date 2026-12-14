export function mountHeroScene(host,canvas){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches,small=matchMedia('(max-width:760px), (pointer:coarse)').matches;
 if(reduced||small||!('IntersectionObserver'in window))return;
 let THREE,renderer,scene,camera,root,resizeObserver,visible=false,lost=false,disposed=false,px=0,py=0,tx=0,ty=0;
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(renderer&&!lost)renderer.setAnimationLoop(visible&&!document.hidden?render:null);if(visible&&!renderer&&!disposed)void init()},{rootMargin:'160px'});
 observer.observe(host);
 const visibility=()=>renderer&&!lost&&renderer.setAnimationLoop(visible&&!document.hidden?render:null);
 const pointer=e=>{const r=host.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*.14;ty=((e.clientY-r.top)/r.height-.5)*.1};
 const lostEvent=e=>{e.preventDefault();lost=true;renderer?.setAnimationLoop(null);host.classList.remove('is-rendered')};
 const restored=()=>{lost=false;if(visible&&!document.hidden)renderer?.setAnimationLoop(render)};
 async function init(){try{
  THREE=await import('three');if(disposed||!visible||!canvas.isConnected)return;
  renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:false});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(34,1,.1,80);camera.position.set(0,.12,8.5);root=new THREE.Group();scene.add(root);
  const glass=new THREE.MeshPhysicalMaterial({color:0x8ccce8,metalness:.16,roughness:.16,transmission:.38,thickness:1.2,ior:1.38,transparent:true,opacity:.78,clearcoat:1,clearcoatRoughness:.12,side:THREE.DoubleSide});
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.42,0),glass);core.rotation.set(.18,.22,.12);root.add(core);
  const inner=new THREE.Mesh(new THREE.OctahedronGeometry(.92,0),new THREE.MeshPhysicalMaterial({color:0x1d6d91,metalness:.38,roughness:.2,transparent:true,opacity:.46,side:THREE.DoubleSide}));inner.rotation.set(.24,.38,.1);root.add(inner);
  const edges=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.44,0)),new THREE.LineBasicMaterial({color:0x9deaff,transparent:true,opacity:.8}));edges.rotation.copy(core.rotation);root.add(edges);
  const spine=new THREE.Mesh(new THREE.BoxGeometry(.05,2.5,.05),new THREE.MeshBasicMaterial({color:0xe87524}));spine.rotation.z=.28;root.add(spine);
  const ringA=new THREE.Mesh(new THREE.TorusGeometry(2.02,.012,6,112),new THREE.MeshBasicMaterial({color:0x53bce7,transparent:true,opacity:.45}));ringA.rotation.set(1.12,.12,.3);root.add(ringA);
  const ringB=new THREE.Mesh(new THREE.TorusGeometry(2.28,.008,6,112),new THREE.MeshBasicMaterial({color:0xe87524,transparent:true,opacity:.4}));ringB.rotation.set(.2,1.06,-.48);root.add(ringB);
  const blue=new THREE.PointLight(0x55c9ff,18,8);blue.position.set(2.8,1.9,3.2);scene.add(blue);
  const orange=new THREE.PointLight(0xe87524,12,7);orange.position.set(-2.5,-1.1,2.2);scene.add(orange);scene.add(new THREE.AmbientLight(0x8ebbd3,1.35));
  resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);resize();host.classList.add('is-rendered');renderer.setAnimationLoop(visible&&!document.hidden?render:null);
 }catch{host.classList.remove('is-rendered')}}
 function resize(){if(!renderer||!camera)return;const {width,height}=host.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix()}
 function render(t){if(!renderer||!scene||!camera||lost||disposed)return;const s=t*.00022;px+=(tx-px)*.025;py+=(ty-py)*.025;root.rotation.y=s+px;root.rotation.x=Math.sin(s*1.3)*.04+py;root.position.y=Math.sin(s*2.1)*.05;renderer.render(scene,camera)}
 function dispose(){disposed=true;observer.disconnect();resizeObserver?.disconnect();renderer?.setAnimationLoop(null);scene?.traverse(o=>{o.geometry?.dispose?.();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose?.()});renderer?.dispose()}
 document.addEventListener('visibilitychange',visibility);host.addEventListener('pointermove',pointer,{passive:true});canvas.addEventListener('webglcontextlost',lostEvent);canvas.addEventListener('webglcontextrestored',restored);window.addEventListener('pagehide',dispose,{once:true});return dispose;
}