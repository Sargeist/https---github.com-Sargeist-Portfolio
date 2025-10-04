import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import Room from './components/Room'
import InteractiveCube from './components/InteractiveCube'

export default function App() {
  return (
    <div className="App" style={{ width: '100vw', height: '100vh', background: '#0b0f14' }}>
      <Canvas camera={{ position: [3, 2, 5], fov: 50 }}>
        {/* Освещение */}
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        {/* Комната и куб */}
        <Room />
        <InteractiveCube position={[0, 1, 0]} />

        {/* Управление камерой */}
        <OrbitControls />
      </Canvas>
    </div>
  )
}
