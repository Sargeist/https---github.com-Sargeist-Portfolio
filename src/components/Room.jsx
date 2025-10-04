import { useMemo } from 'react'

export default function Room() {
  // Создаём пол и стены
  const walls = useMemo(() => {
    const geometry = <boxGeometry args={[10, 5, 10]} />
    const material = <meshStandardMaterial color="#1a1e24" side={2} />
    return { geometry, material }
  }, [])

  return (
    <group>
      {/* Пол */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1c2027" />
      </mesh>

      {/* Стены (куб без верхней части) */}
      <mesh {...walls}>
        {walls.geometry}
        {walls.material}
      </mesh>
    </group>
  )
}
