'use client';

import React, { useRef, useMemo, useEffect, useState, useCallback } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, Text } from '@react-three/drei';
import * as THREE from 'three';
import { SignSequence, AvatarGender, HandPose } from '@/types';

interface AvatarProps {
  sequences: SignSequence[];
  gender: AvatarGender;
  isPlaying: boolean;
  onSequenceChange?: (index: number) => void;
  speed?: number;
}

// Humanoid avatar built from primitives
function HumanoidAvatar({ gender, sequences, isPlaying, onSequenceChange, speed = 1 }: AvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftHandRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timeRef = useRef(0);
  const transitionRef = useRef(0);

  const skinColor = gender === 'female' ? '#E8B89D' : '#D4956B';
  const shirtColor = gender === 'female' ? '#7C3AED' : '#2563EB';
  const hairColor = gender === 'female' ? '#4A2C2A' : '#2D1B14';

  // Target hand poses for smooth interpolation
  const targetPosesRef = useRef<{ left: HandPose; right: HandPose } | null>(null);
  const currentPosesRef = useRef<{ left: HandPose; right: HandPose }>({
    left: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0, 0, 0] },
    right: { fingers: [0, 0, 0, 0, 0], rotation: [0, 0, 0], position: [0, 0, 0] },
  });

  const currentSequence = sequences[currentIndex];

  useEffect(() => {
    if (currentSequence) {
      targetPosesRef.current = currentSequence.handShape;
      transitionRef.current = 0;
    }
  }, [currentIndex, currentSequence]);

  const lerpPose = useCallback((current: HandPose, target: HandPose, t: number): HandPose => {
    return {
      fingers: current.fingers.map((v, i) => v + (target.fingers[i] - v) * t) as [number, number, number, number, number],
      rotation: current.rotation.map((v, i) => v + (target.rotation[i] - v) * t) as [number, number, number],
      position: current.position.map((v, i) => v + (target.position[i] - v) * t) as [number, number, number],
      spread: (current.spread || 0) + ((target.spread || 0) - (current.spread || 0)) * t,
    };
  }, []);

  useFrame((_, delta) => {
    if (!isPlaying || sequences.length === 0) {
      // Idle breathing animation
      if (groupRef.current) {
        groupRef.current.position.y = Math.sin(Date.now() * 0.002) * 0.02;
      }
      return;
    }

    const seq = sequences[currentIndex];
    if (!seq) return;

    timeRef.current += delta * speed;
    transitionRef.current = Math.min(transitionRef.current + delta * 4, 1);

    // Smooth interpolation
    if (targetPosesRef.current) {
      currentPosesRef.current.left = lerpPose(currentPosesRef.current.left, targetPosesRef.current.left, transitionRef.current);
      currentPosesRef.current.right = lerpPose(currentPosesRef.current.right, targetPosesRef.current.right, transitionRef.current);
    }

    // Apply hand positions
    if (rightArmRef.current && rightHandRef.current) {
      const rp = currentPosesRef.current.right;
      rightArmRef.current.rotation.x = -0.3 + rp.position[1] * 2;
      rightArmRef.current.rotation.z = -0.2 - rp.position[0] * 1.5;
      rightHandRef.current.rotation.set(rp.rotation[0], rp.rotation[1], rp.rotation[2]);

      // Movement animation
      const movement = seq.movement;
      const t = timeRef.current * movement.speed;
      let dx = 0, dy = 0, dz = 0;

      switch (movement.type) {
        case 'circular':
          dx = Math.cos(t * Math.PI * 2) * movement.amplitude;
          dy = Math.sin(t * Math.PI * 2) * movement.amplitude;
          break;
        case 'linear':
          const dir = movement.direction || [0, 0, 0];
          const bounce = Math.sin(t * Math.PI * 2) * 0.5 + 0.5;
          dx = dir[0] * bounce * movement.amplitude;
          dy = dir[1] * bounce * movement.amplitude;
          dz = dir[2] * bounce * movement.amplitude;
          break;
        case 'arc':
          dx = Math.sin(t * Math.PI) * movement.amplitude;
          dy = Math.cos(t * Math.PI) * movement.amplitude * 0.5;
          break;
        case 'wave':
          dy = Math.sin(t * Math.PI * 4) * movement.amplitude;
          break;
        case 'shake':
          dx = Math.sin(t * Math.PI * 8) * movement.amplitude;
          break;
      }

      rightArmRef.current.position.x = 0.55 + dx;
      rightArmRef.current.position.y = -0.1 + dy;
      rightArmRef.current.position.z = dz;
    }

    if (leftArmRef.current) {
      const lp = currentPosesRef.current.left;
      leftArmRef.current.rotation.x = -0.1 + lp.position[1] * 1.5;
      leftArmRef.current.rotation.z = 0.2 + lp.position[0] * 1.5;
    }

    // Head slight movement toward sign location
    if (headRef.current) {
      const targetTilt = seq.location === 'forehead' ? 0.1 : seq.location === 'chin' ? -0.05 : 0;
      headRef.current.rotation.x += (targetTilt - headRef.current.rotation.x) * 0.05;
    }

    // Advance to next sequence
    if (timeRef.current >= seq.duration) {
      timeRef.current = 0;
      const nextIdx = (currentIndex + 1) % sequences.length;
      setCurrentIndex(nextIdx);
      onSequenceChange?.(nextIdx);

      // Stop at end if not looping
      if (nextIdx === 0 && sequences.length > 1) {
        setCurrentIndex(0);
      }
    }
  });

  // Finger geometry generator
  const FingerSet = ({ pose, side }: { pose: HandPose; side: 'left' | 'right' }) => {
    const fingerOffsets = [-0.04, -0.02, 0, 0.02, 0.04];
    const mirror = side === 'left' ? -1 : 1;

    return (
      <group>
        {pose.fingers.map((openness, i) => (
          <group key={i} position={[fingerOffsets[i] * mirror, 0, 0]}>
            {/* Finger base */}
            <mesh position={[0, -0.06, 0]} rotation={[openness * -1.2, 0, 0]}>
              <capsuleGeometry args={[0.008, 0.04, 4, 8]} />
              <meshStandardMaterial color={skinColor} />
              {/* Finger tip */}
              <mesh position={[0, -0.04, 0]} rotation={[openness * -0.8, 0, 0]}>
                <capsuleGeometry args={[0.007, 0.03, 4, 8]} />
                <meshStandardMaterial color={skinColor} />
              </mesh>
            </mesh>
          </group>
        ))}
        {/* Palm */}
        <mesh>
          <boxGeometry args={[0.1, 0.06, 0.03]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>
    );
  };

  return (
    <group ref={groupRef}>
      {/* Body - Torso */}
      <mesh position={[0, -0.2, 0]}>
        <capsuleGeometry args={[gender === 'female' ? 0.22 : 0.25, 0.4, 8, 16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.7} />
      </mesh>

      {/* Neck */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.1, 12]} />
        <meshStandardMaterial color={skinColor} />
      </mesh>

      {/* Head */}
      <group ref={headRef} position={[0, 0.5, 0]}>
        <mesh>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>

        {/* Hair */}
        {gender === 'female' ? (
          <>
            <mesh position={[0, 0.06, -0.02]}>
              <sphereGeometry args={[0.19, 16, 16]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
            {/* Side hair */}
            <mesh position={[-0.14, -0.08, 0]}>
              <capsuleGeometry args={[0.04, 0.15, 4, 8]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
            <mesh position={[0.14, -0.08, 0]}>
              <capsuleGeometry args={[0.04, 0.15, 4, 8]} />
              <meshStandardMaterial color={hairColor} roughness={0.9} />
            </mesh>
          </>
        ) : (
          <mesh position={[0, 0.06, -0.01]}>
            <sphereGeometry args={[0.185, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6]} />
            <meshStandardMaterial color={hairColor} roughness={0.9} />
          </mesh>
        )}

        {/* Eyes */}
        <mesh position={[-0.06, 0.03, 0.15]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[-0.06, 0.03, 0.17]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#3B2F2F" />
        </mesh>
        <mesh position={[0.06, 0.03, 0.15]}>
          <sphereGeometry args={[0.025, 8, 8]} />
          <meshStandardMaterial color="white" />
        </mesh>
        <mesh position={[0.06, 0.03, 0.17]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#3B2F2F" />
        </mesh>

        {/* Mouth */}
        <mesh position={[0, -0.06, 0.16]}>
          <capsuleGeometry args={[0.015, 0.04, 4, 8]} />
          <meshStandardMaterial color="#C77D6D" />
        </mesh>

        {/* Nose */}
        <mesh position={[0, -0.01, 0.17]}>
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color={skinColor} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.55, -0.1, 0]}>
        {/* Upper arm */}
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.05, 0.2, 6, 12]} />
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </mesh>
        {/* Forearm */}
        <group position={[0, -0.35, 0.05]}>
          <mesh>
            <capsuleGeometry args={[0.04, 0.2, 6, 12]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
          {/* Hand */}
          <group ref={rightHandRef} position={[0, -0.15, 0]}>
            <FingerSet pose={currentPosesRef.current.right} side="right" />
          </group>
        </group>
      </group>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.55, -0.1, 0]}>
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.05, 0.2, 6, 12]} />
          <meshStandardMaterial color={shirtColor} roughness={0.7} />
        </mesh>
        <group position={[0, -0.35, 0.05]}>
          <mesh>
            <capsuleGeometry args={[0.04, 0.2, 6, 12]} />
            <meshStandardMaterial color={skinColor} />
          </mesh>
          <group ref={leftHandRef} position={[0, -0.15, 0]}>
            <FingerSet pose={currentPosesRef.current.left} side="left" />
          </group>
        </group>
      </group>

      {/* Lower body */}
      <mesh position={[0, -0.7, 0]}>
        <capsuleGeometry args={[0.2, 0.3, 8, 12]} />
        <meshStandardMaterial color="#374151" roughness={0.8} />
      </mesh>
    </group>
  );
}

// Current sign gloss display
function GlossDisplay({ sequences, currentIndex }: { sequences: SignSequence[]; currentIndex: number }) {
  const seq = sequences[currentIndex];
  if (!seq) return null;

  return (
    <Text
      position={[0, -1.4, 0]}
      fontSize={0.15}
      color="#8B5CF6"
      anchorX="center"
      anchorY="middle"
      font="/fonts/Inter-Bold.woff"
      outlineWidth={0.005}
      outlineColor="#1a1a2e"
    >
      {seq.isFingerspell ? `✋ ${seq.letter?.toUpperCase()}` : seq.gloss}
    </Text>
  );
}

export default function SignAvatar({ sequences, gender, isPlaying, onSequenceChange, speed }: AvatarProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSequenceChange = useCallback((index: number) => {
    setCurrentIndex(index);
    onSequenceChange?.(index);
  }, [onSequenceChange]);

  return (
    <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-gradient-to-b from-slate-900 to-slate-950">
      <Canvas
        camera={{ position: [0, 0.2, 2.2], fov: 45 }}
        shadows
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
        <directionalLight position={[-3, 3, 2]} intensity={0.3} color="#8B5CF6" />
        <pointLight position={[0, 2, 3]} intensity={0.5} color="#6366F1" />

        <HumanoidAvatar
          sequences={sequences}
          gender={gender}
          isPlaying={isPlaying}
          onSequenceChange={handleSequenceChange}
          speed={speed}
        />

        <GlossDisplay sequences={sequences} currentIndex={currentIndex} />

        <ContactShadows
          position={[0, -1.3, 0]}
          opacity={0.4}
          scale={3}
          blur={2}
          far={4}
        />

        <Environment preset="city" />
        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={1.5}
          maxDistance={4}
          target={[0, 0, 0]}
          maxPolarAngle={Math.PI / 1.8}
        />

        {/* Ground plane */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.3, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#0F172A" roughness={1} />
        </mesh>
      </Canvas>
    </div>
  );
}
