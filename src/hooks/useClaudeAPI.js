import { useState, useCallback } from 'react'

export function useClaudeAPI() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState(null)

  const generateFlags = useCallback(async (base64Image, isBrutal) => {
    setIsGenerating(true)
    setError(null)

    try {
      // fake delay (AI feel)
      await new Promise(res => setTimeout(res, 1200))

      let flags = []

      // 🔥 SMART RANDOM LOGIC
      const random = Math.random()

      if (isBrutal) {
        if (random > 0.5) {
          flags = [
            "Main character syndrome 💀",
            "Will ghost after 2 weeks",
            "Emotionally unavailable but flirty",
            "Mixed signals expert 🚩",
            "Thinks they're mysterious but just confusing",
            "Overthinks then still messes up"
          ]
        } else {
          flags = [
            "Replies after 6 business days 💀",
            "Says ‘busy’ but always online",
            "Low effort high attitude",
            "Lives in delusion",
            "Situationship specialist",
            "Chaotic energy detected 🚩"
          ]
        }
      } else {
        if (random > 0.5) {
          flags = [
            "Overthinks small things 😅",
            "Needs validation sometimes",
            "Replies dry but cares",
            "Slight drama energy 🎭",
            "Lowkey attention seeker",
            "Too many thoughts at once"
          ]
        } else {
          flags = [
            "Bad texter sometimes 😅",
            "Gets attached quickly",
            "Laughs at their own jokes",
            "Needs constant reassurance",
            "Soft but acts tough",
            "Main character energy 🎬"
          ]
        }
      }

      // 🔥 SHUFFLE (makes it feel dynamic)
      flags = flags.sort(() => 0.5 - Math.random())

      setIsGenerating(false)
      return flags

    } catch (err) {
      setIsGenerating(false)
      setError("Something went wrong")
      return []
    }
  }, [])

  return { generateFlags, isGenerating, error }
}