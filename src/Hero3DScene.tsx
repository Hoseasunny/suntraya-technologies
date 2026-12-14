import React, { useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer, Float, Edges } from '@react-three/drei'
import * as THREE from 'three'

function CrystalCore({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null)
  const inner = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: '#c5edff', metalness: 0.02, roughness: 0.07, transmission: 0.96,
    thickness: 1.3, ior: 1.24, clearcoat: 1, clearcoatRoughness: 0.08,
    attenuationColor: new THREE.Color('#67c9ff'), attenuationDistance: 2.8,
  }), [])
  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.12, 2.2, delta)
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.2 + Math.sin(state.clock.elapsedTime * 0.22) * 0.08, 2.2, delta)
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.48) * 0.09
    if (inner.current) inner.current.rotation.y += delta * 0.16
  })
  return <group ref={group} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
    <Float speed={reducedMotion ? 0 : 0.8} rotationIntensity={0.025} floatIntensity={0.16}>
      <mesh scale={[1.08, 1.34, 0.82]}>
        <dodecahedronGeometry args={[1.42, 0]}/>
        <meshPhysicalMaterial {...glass} transmission={hovered ? 0.9 : 0.96}/>
        <Edges scale={1.006} threshold={12} color="#b8eaff" transparent opacity={0.58}/>
      </mesh>
      <mesh position={[0, 0, 0.69]} scale={0.88} ref={inner}>
        <octahedronGeometry args={[0.9, 1]}/>
        <meshPhysicalMaterial color="#e6f7ff" emissive="#1c8bc7" emissiveIntensity={0.34} metalness={0.18} roughness={0.16} clearcoat={1}/>
      </mesh>
      <mesh position={[0, 0, 0.78]}><torusGeometry args={[0.69, 0.012, 12, 100]}/><meshBasicMaterial color="#9de5ff"/></mesh>
      <mesh position={[0, 0, 0.8]}><torusGeometry args={[0.94, 0.006, 8, 100]}/><meshBasicMaterial color="#e87524" transparent opacity={0.85}/></mesh>
    </Float>
    <mesh position={[0, -1.75, 0]} rotation={[-Math.PI/2, 0, 0]}><cylinderGeometry args={[1.72, 1.94, 0.16, 96]}/><meshPhysicalMaterial color="#142e48" metalness={0.62} roughness={0.23} clearcoat={1}/></mesh>
    <mesh position={[0, -1.65, 0]}><torusGeometry args={[1.75, 0.025, 10, 120]}/><meshBasicMaterial color="#55c5ff"/></mesh>
  </group>
}
function OrbitSystem({ reducedMotion }: { reducedMotion: boolean }) {
  const a=useRef<THREE.Group>(null), b=useRef<THREE.Group>(null)
  useFrame((_,delta)=>{if(reducedMotion)return;if(a.current)a.current.rotation.z+=delta*.075;if(b.current)b.current.rotation.x-=delta*.055})
  return <group>
    <group ref={a} rotation={[.92,.25,-.34]}><mesh><torusGeometry args={[2.42,.009,8,180]}/><meshBasicMaterial color="#53bfff" transparent opacity={.66}/></mesh><mesh position={[2.42,0,0]}><sphereGeometry args={[.075,24,24]}/><meshBasicMaterial color="#e87524"/></mesh></group>
    <group ref={b} rotation={[1.25,-.38,.6]}><mesh><torusGeometry args={[2.72,.006,8,180]}/><meshBasicMaterial color="#8edcff" transparent opacity={.38}/></mesh><mesh position={[-2.72,0,0]}><sphereGeometry args={[.055,20,20]}/><meshBasicMaterial color="#9de5ff"/></mesh></group>
    <mesh position={[-2.05,1.45,-.2]}><icosahedronGeometry args={[.19,0]}/><meshPhysicalMaterial color="#d5f3ff" metalness={.22} roughness={.14} clearcoat={1}/></mesh>
    <mesh position={[2.1,-.9,.35]}><octahedronGeometry args={[.13,0]}/><meshBasicMaterial color="#e87524"/></mesh>
    <mesh position={[1.8,1.9,-.3]}><sphereGeometry args={[.045,16,16]}/><meshBasicMaterial color="#b8eaff"/></mesh>
  </group>
}
function Scene({ reducedMotion }: { reducedMotion: boolean }) {
  return <>
    <color attach="background" args={['#071522']}/><fog attach="fog" args={['#071522',8,17]}/>
    <ambientLight intensity={.58}/><directionalLight position={[4,5,6]} intensity={2.2} color="#bceaff"/>
    <pointLight position={[-4,1,3]} intensity={38} distance={9} color="#168ed2"/><pointLight position={[3,-2,2]} intensity={25} distance={7} color="#e87524"/>
    <Environment resolution={128}>
      <Lightformer form="rect" intensity={3.2} color="#bdeaff" position={[-4,2,3]} scale={[4,5,1]}/>
      <Lightformer form="rect" intensity={2.5} color="#ffffff" position={[4,3,1]} scale={[3,5,1]}/>
      <Lightformer form="ring" intensity={1.8} color="#258ac1" position={[0,-3,2]} scale={3}/>
      <Lightformer form="rect" intensity={1.2} color="#e87524" position={[1,1,-4]} scale={[3,2,1]}/>
    </Environment>
    <group position={[0,.05,0]}><OrbitSystem reducedMotion={reducedMotion}/><CrystalCore reducedMotion={reducedMotion}/></group>
    <ContactShadows position={[0,-1.95,0]} opacity={.42} scale={7} blur={2.8} far={4.5} color="#06101c"/>
  </>
}
class SceneBoundary extends React.Component<{children:ReactNode},{failed:boolean}> {
  state={failed:false}
  static getDerivedStateFromError(){return {failed:true}}
  render(){return this.state.failed?<div className="hero-scene-fallback" aria-label="Decorative 3D scene unavailable"><div className="fallback-crystal"/><span>SOFTWARE × DATA</span></div>:this.props.children}
}
export default function Hero3DScene(){
  const [reducedMotion]=useState(()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  return <div className="hero-3d-stage" role="img" aria-label="A real-time three-dimensional translucent glass core representing connected software and data systems">
    <SceneBoundary><Canvas frameloop={reducedMotion ? "demand" : "always"} dpr={[1,1.35]} camera={{position:[0,0,8.6],fov:34}} gl={{alpha:true,antialias:true,powerPreference:'high-performance'}} fallback={<div className="hero-scene-fallback"><div className="fallback-crystal"/><span>SOFTWARE × DATA</span></div>}><Scene reducedMotion={reducedMotion}/></Canvas></SceneBoundary>
    <div className="scene-annotation annotation-left"><b>01</b><span>SOFTWARE<br/>SYSTEMS</span></div><div className="scene-annotation annotation-right"><b>02</b><span>DATA<br/>INTELLIGENCE</span></div>
  </div>
}
