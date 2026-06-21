"use client";

import { toast } from "react-hot-toast"
import { useState, useCallback } from "react"

interface UseFormNotificationProps<T> {
  onSubmit: (values: T) => Promise<void>
  successMessage?: string
  errorMessage?: string
}

export function useFormNotification<T>({
  onSubmit,
  successMessage = "Successfully saved!",
  errorMessage = "An error occurred while saving. Please try again.",
}: UseFormNotificationProps<T>) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (values: T) => {
    setIsSubmitting(true)
    try {
      await onSubmit(values)
      toast.success(successMessage)
    } catch (error) {
      console.error(error)
      toast.error(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return {
    isSubmitting,
    handleSubmit,
  }
}
