import { useState } from 'react'

export default function InteractiveCube({ position }) {
  const [color, setColor] = useState('#ff2f6d')

  const handleClick = () => {
    setColor(color === '#ff2f6d' ? '#34d3ff' : '#ff2f6d')
  }

  return (
    <mesh position={position} onClick={handleClick} castShadow>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}
