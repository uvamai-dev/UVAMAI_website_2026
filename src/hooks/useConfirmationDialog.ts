"use client";

import { useState, useCallback } from "react"

interface UseConfirmationDialogProps {
  onConfirm: () => Promise<void> | void
  title: string
  description: string
  confirmLabel?: string
  cancelLabel?: string
}

export function useConfirmationDialog({
  onConfirm,
  title,
  description,
  confirmLabel,
  cancelLabel,
}: UseConfirmationDialogProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleOpen = useCallback(() => {
    setIsOpen(true)
  }, [])

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleConfirm = useCallback(async () => {
    setIsLoading(true)
    try {
      await onConfirm()
      handleClose()
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }, [onConfirm, handleClose])

  return {
    isOpen,
    isLoading,
    handleOpen,
    handleClose,
    handleConfirm,
    dialogProps: {
      isOpen,
      onClose: handleClose,
      onConfirm: handleConfirm,
      title,
      description,
      confirmLabel,
      cancelLabel,
      isLoading,
    },
  }
}
