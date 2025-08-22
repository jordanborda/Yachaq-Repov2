import * as React from "react"
import { cn } from "@/lib/utils"

// Simple select components without external dependencies
interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  onValueChange?: (value: string) => void
  value?: string
}

export const Select = ({ children, onValueChange, value, ...props }: SelectProps) => {
  return (
    <div className="relative" {...props}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { onValueChange, value })
      )}
    </div>
  )
}

export const SelectTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, children, ...props }, ref) => (
  <button
    ref={ref}
    className={cn(
      "flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
      className
    )}
    {...props}
  >
    {children}
    <span>▼</span>
  </button>
))
SelectTrigger.displayName = "SelectTrigger"

export const SelectValue = ({ placeholder }: { placeholder?: string }) => (
  <span>{placeholder}</span>
)

export const SelectContent = ({ children }: { children: React.ReactNode }) => (
  <div className="relative z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md">
    {children}
  </div>
)

interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  children: React.ReactNode
}

export const SelectItem = ({ value: _value, children, ...props }: SelectItemProps) => (
  <div
    className="relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none focus:bg-accent focus:text-accent-foreground"
    {...props}
  >
    {children}
  </div>
)

export const SelectGroup = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
)

export const SelectLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="py-1.5 pl-8 pr-2 text-sm font-semibold">{children}</div>
)

export const SelectSeparator = () => (
  <div className="-mx-1 my-1 h-px bg-muted" />
)

export const SelectScrollUpButton = () => null
export const SelectScrollDownButton = () => null