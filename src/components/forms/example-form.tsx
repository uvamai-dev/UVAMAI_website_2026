import { useFormNotification } from "@/hooks/useFormNotification"
import { useConfirmationDialog } from "@/hooks/useConfirmationDialog"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"
import { Button } from "@/components/ui/button"

interface ExampleFormData {
  title: string
  description: string
}

export function ExampleForm() {
  const submitForm = async (data: ExampleFormData) => {
    // API call to submit form data
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Form submitted:", data)
  }

  const { isSubmitting, handleSubmit } = useFormNotification({
    onSubmit: submitForm,
    successMessage: "Form submitted successfully!",
    errorMessage: "Failed to submit form. Please try again.",
  })

  const { dialogProps, handleOpen } = useConfirmationDialog({
    onConfirm: () => handleSubmit({ title: "Test", description: "Test description" }),
    title: "Submit Form",
    description: "Are you sure you want to submit this form?",
    confirmLabel: "Submit",
    cancelLabel: "Cancel",
  })

  return (
    <div>
      <Button onClick={handleOpen} disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </Button>
      <ConfirmationDialog {...dialogProps} />
    </div>
  )
}
