// Stub implementations for missing dependencies

import React from 'react'

// react-hook-form
interface UseFormOptions {
  defaultValues?: Record<string, unknown>
}

export const useForm = (_options?: UseFormOptions) => ({
  control: {},
  handleSubmit: (fn: (data: Record<string, unknown>) => void) => (e: React.FormEvent) => {
    e.preventDefault()
    fn({})
  },
  watch: (callback?: (values: Record<string, unknown>) => void) => {
    if (typeof callback === 'function') {
      return { unsubscribe: () => {} }
    }
    return () => ({})
  },
  getValues: () => ({}),
  setValue: () => {},
  reset: () => {}
})

// class-variance-authority
export const cva = (base: string, _options?: Record<string, unknown>) => (_props?: Record<string, unknown>) => base

// clsx
export const clsx = (...args: (string | undefined | null | boolean)[]) => args.filter(Boolean).join(' ')

// tailwind-merge
export const twMerge = (classes: string) => classes

// Radix UI stubs
interface SlotProps {
  children: React.ReactNode
  [key: string]: unknown
}

export const Slot = ({ children, ...props }: SlotProps) => React.createElement('div', props, children)