// Simple icon stubs for lucide-react
import React from 'react'

interface IconProps {
  className?: string
  [key: string]: unknown
}

const createIcon = (name: string) => {
  const Icon = ({ className, ...props }: IconProps) => (
    <span className={`inline-block ${className || ''}`} {...props}>{name}</span>
  )
  Icon.displayName = `Icon-${name}`
  return Icon
}

export const BookOpen = createIcon('📚')
export const Search = createIcon('🔍')
export const TrendingUp = createIcon('📈')
export const Users = createIcon('👥')
export const FileText = createIcon('📄')
export const Database = createIcon('🗄️')
export const Download = createIcon('⬇️')
export const Eye = createIcon('👁️')
export const BarChart3 = createIcon('📊')
export const Globe = createIcon('🌐')
export const Filter = createIcon('🔽')
export const X = createIcon('✕')
export const Calendar = createIcon('📅')
export const SlidersHorizontal = createIcon('⚙️')
export const ArrowUpDown = createIcon('↕️')
export const ChevronDown = createIcon('▼')
export const ChevronUp = createIcon('▲')
export const ChevronLeft = createIcon('◀')
export const ChevronRight = createIcon('▶')
export const Check = createIcon('✓')
export const Upload = createIcon('⬆️')
export const Settings = createIcon('⚙️')
export const Send = createIcon('📤')
export const Plus = createIcon('+')
export const Trash2 = createIcon('🗑️')
export const User = createIcon('👤')
export const UserCheck = createIcon('👤✓')
export const ExternalLink = createIcon('🔗')
export const Shield = createIcon('🛡️')
export const File = createIcon('📄')
export const CheckCircle = createIcon('✅')
export const AlertCircle = createIcon('⚠️')
export const LogIn = createIcon('🔑')
export const EyeOff = createIcon('👁️‍🗨️')