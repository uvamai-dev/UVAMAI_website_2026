import { useFormNotification } from "@/hooks/useFormNotification"
import { useConfirmationDialog } from "@/hooks/useConfirmationDialog"
import { useFormValidation } from "@/hooks/useFormValidation"
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog"

interface ServiceRequestFormData {
  title: string
  description: string
  priority: string
  category: string
}

const initialValues: ServiceRequestFormData = {
  title: "",
  description: "",
  priority: "",
  category: "",
}

const validate = (values: ServiceRequestFormData) => {
  const errors: Partial<Record<keyof ServiceRequestFormData, string>> = {}
  
  if (!values.title) {
    errors.title = "Title is required"
  } else if (values.title.length < 3) {
    errors.title = "Title must be at least 3 characters"
  }

  if (!values.description) {
    errors.description = "Description is required"
  }

  if (!values.priority) {
    errors.priority = "Priority is required"
  }

  if (!values.category) {
    errors.category = "Category is required"
  }

  return errors
}

export function ServiceRequestForm() {
  const {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    validateForm,
    reset,
  } = useFormValidation({
    initialValues,
    validate,
  })

  const submitForm = async (data: ServiceRequestFormData) => {
    // API call to submit service request
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log("Service request submitted:", JSON.stringify({
      title: data.title?.replace(/[\r\n]/g, ' '),
      priority: data.priority,
      category: data.category
    }))
    reset()
  }

  const { isSubmitting, handleSubmit } = useFormNotification({
    onSubmit: submitForm,
    successMessage: "Service request submitted successfully!",
    errorMessage: "Failed to submit service request. Please try again.",
  })

  const { dialogProps, handleOpen } = useConfirmationDialog({
    onConfirm: () => {
      if (validateForm()) {
        handleSubmit(values)
      }
    },
    title: "Submit Service Request",
    description: "Are you sure you want to submit this service request?",
    confirmLabel: "Submit",
    cancelLabel: "Cancel",
  })

  return (
    <div className="space-y-8 px-4 py-6">
      <form className="space-y-6">
        <div>
          <label htmlFor="title" className="block text-sm font-medium leading-6 text-gray-900">
            Title
          </label>
          <div className="mt-2">
            <input
              type="text"
              name="title"
              id="title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ${
                touched.title && errors.title ? "ring-red-500" : "ring-gray-300"
              } placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
              placeholder="Enter request title"
            />
            {touched.title && errors.title && (
              <p className="mt-1 text-sm text-red-600">{errors.title}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">
            Description
          </label>
          <div className="mt-2">
            <textarea
              name="description"
              id="description"
              rows={4}
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ${
                touched.description && errors.description ? "ring-red-500" : "ring-gray-300"
              } placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
              placeholder="Enter request description"
            />
            {touched.description && errors.description && (
              <p className="mt-1 text-sm text-red-600">{errors.description}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="priority" className="block text-sm font-medium leading-6 text-gray-900">
            Priority
          </label>
          <div className="mt-2">
            <select
              name="priority"
              id="priority"
              value={values.priority}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ${
                touched.priority && errors.priority ? "ring-red-500" : "ring-gray-300"
              } focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
            >
              <option value="">Select priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
            {touched.priority && errors.priority && (
              <p className="mt-1 text-sm text-red-600">{errors.priority}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium leading-6 text-gray-900">
            Category
          </label>
          <div className="mt-2">
            <select
              name="category"
              id="category"
              value={values.category}
              onChange={handleChange}
              onBlur={handleBlur}
              className={`block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ${
                touched.category && errors.category ? "ring-red-500" : "ring-gray-300"
              } focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6`}
            >
              <option value="">Select category</option>
              <option value="Support">Support</option>
              <option value="Hardware">Hardware</option>
              <option value="Software">Software</option>
              <option value="Network">Network</option>
              <option value="Security">Security</option>
            </select>
            {touched.category && errors.category && (
              <p className="mt-1 text-sm text-red-600">{errors.category}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isSubmitting}
            className="inline-flex justify-center rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Submitting..." : "Submit Request"}
          </button>
        </div>
      </form>

      <ConfirmationDialog {...dialogProps} />
    </div>
  )
}
