'use client';

import { useGSAPAnimations } from '../hooks/useGSAPAnimations';

export default function AnimationProvider({ children }: { children: React.ReactNode }) {
  useGSAPAnimations();
  
  return <>{children}</>;
}
