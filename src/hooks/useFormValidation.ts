"use client";

import { useState, useCallback } from "react"

type ValidationErrors<T> = Partial<Record<keyof T, string>>

interface UseFormValidationProps<T> {
  validate: (values: T) => ValidationErrors<T>
  initialValues: T
}

export function useFormValidation<T extends Record<string, any>>({
  validate,
  initialValues,
}: UseFormValidationProps<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<ValidationErrors<T>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})

  const handleChange = useCallback((event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target
    setValues(prev => ({ ...prev, [name]: value }))
    
    if (touched[name as keyof T]) {
      const validationErrors = validate({ ...values, [name]: value })
      setErrors(prev => ({ ...prev, [name]: validationErrors[name as keyof T] }))
    }
  }, [values, touched, validate])

  const handleBlur = useCallback((event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name } = event.target
    setTouched(prev => ({ ...prev, [name]: true }))
    
    const validationErrors = validate(values)
    setErrors(prev => ({ ...prev, [name]: validationErrors[name as keyof T] }))
  }, [values, validate])

  const validateForm = useCallback(() => {
    const validationErrors = validate(values)
    setErrors(validationErrors)
    return Object.keys(validationErrors).length === 0
  }, [values, validate])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    reset,
  }
}
