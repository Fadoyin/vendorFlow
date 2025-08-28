'use client'

import { useNavigationHistory } from '@/hooks/useNavigationHistory'

interface BackButtonProps {
  className?: string
  children?: React.ReactNode
  showIcon?: boolean
}

export default function BackButton({ 
  className = "px-3 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors flex items-center space-x-2",
  children = "Back",
  showIcon = true
}: BackButtonProps) {
  const { goBack } = useNavigationHistory()

  return (
    <button
      onClick={goBack}
      className={className}
      type="button"
    >
      {showIcon && (
        <svg 
          className="w-4 h-4" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M15 19l-7-7 7-7" 
          />
        </svg>
      )}
      <span>{children}</span>
    </button>
  )
}
