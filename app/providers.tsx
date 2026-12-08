"use client"

import { ReactNode } from 'react'
import { LazyMotion, domAnimation } from 'framer-motion'

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  )
}
