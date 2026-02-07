"use client"

import React, { useState, useEffect } from "react"
import ReactMarkdown from 'react-markdown'
import { motion } from "framer-motion"

interface TypewriterTextProps {
  text: string
  onComplete?: () => void
  isActive?: boolean
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({ 
  text, 
  onComplete, 
  isActive = true 
}) => {
  const [displayedText, setDisplayedText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (!isActive) {
      setDisplayedText(text)
      return
    }

    if (currentIndex < text.length) {
      const timer = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex])
        setCurrentIndex(prev => prev + 1)
      }, 0.5) // Faster typing - 0.5ms per character

      return () => clearTimeout(timer)
    } else if (onComplete) {
      onComplete()
    }
  }, [currentIndex, text, onComplete, isActive])

  useEffect(() => {
    if (isActive) {
      setDisplayedText("")
      setCurrentIndex(0)
    }
  }, [text, isActive])

  return (
    <div className="whitespace-pre-wrap text-sm leading-relaxed break-words hyphens-auto prose prose-sm max-w-none dark:prose-invert">
      <ReactMarkdown 
        components={{
          strong: ({ children }) => (
            <strong className="font-bold text-primary bg-primary/10 px-1 rounded">{children}</strong>
          ),
          em: ({ children }) => (
            <em className="italic text-amber-600 dark:text-amber-400 not-italic font-medium">{children}</em>
          ),
          p: ({ children }) => <p className="mb-3 text-gray-800 dark:text-gray-200">{children}</p>,
          ul: ({ children }) => (
            <ul className="list-disc ml-5 mb-3 space-y-1 text-gray-700 dark:text-gray-300">{children}</ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal ml-5 mb-3 space-y-1 text-gray-700 dark:text-gray-300">{children}</ol>
          ),
          li: ({ children }) => <li className="mb-1 leading-relaxed">{children}</li>,
          h1: ({ children }) => <h1 className="text-xl font-bold text-primary mb-2 mt-4">{children}</h1>,
          h2: ({ children }) => <h2 className="text-lg font-bold text-primary mb-2 mt-3">{children}</h2>,
          h3: ({ children }) => <h3 className="text-base font-semibold text-primary mb-1 mt-2">{children}</h3>,
          code: ({ children, className }) => {
            const isInline = !className
            return isInline ? (
              <code className="bg-gray-200 dark:bg-gray-700 text-pink-600 dark:text-pink-400 px-1.5 py-0.5 rounded text-xs font-mono">
                {children}
              </code>
            ) : (
              <code className="block bg-gray-900 dark:bg-gray-950 text-green-400 p-3 rounded-lg text-xs font-mono overflow-x-auto my-2">
                {children}
              </code>
            )
          },
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-primary pl-4 italic text-gray-600 dark:text-gray-400 my-2">
              {children}
            </blockquote>
          ),
        }}
      >
        {displayedText}
      </ReactMarkdown>
      {isActive && currentIndex < text.length && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-2 h-4 bg-primary ml-1 rounded-sm"
        />
      )}
    </div>
  )
}
