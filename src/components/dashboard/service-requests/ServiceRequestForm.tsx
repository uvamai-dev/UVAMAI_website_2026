"use client";

import { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { ServiceRequestFormData } from '@/types/service-request';
import { Dialog } from '@headlessui/react';
import {
  Button,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from '@/components/ui';

interface ServiceRequestFormProps {
  initialData?: Partial<ServiceRequestFormData>;
  onSubmit: (values: ServiceRequestFormData) => Promise<void>;
  onClose: () => void;
  isOpen: boolean;
}

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  priority: Yup.string()
    .oneOf(['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'])
    .required('Priority is required'),
  serviceId: Yup.number().required('Service is required'),
  clientId: Yup.number().required('Client is required'),
});

export default function ServiceRequestForm({
  initialData,
  onSubmit,
  onClose,
  isOpen,
}: ServiceRequestFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: ServiceRequestFormData = {
    title: initialData?.title || '',
    description: initialData?.description || '',
    priority: initialData?.priority || 'MEDIUM',
    serviceId: initialData?.serviceId || 0,
    clientId: initialData?.clientId || 0,
  };

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="relative z-50"
    >
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="mx-auto max-w-lg rounded-lg bg-white p-6">
          <Dialog.Title className="text-lg font-medium leading-6 text-gray-900 mb-4">
            {initialData ? 'Edit Service Request' : 'Create Service Request'}
          </Dialog.Title>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              setIsSubmitting(true);
              try {
                await onSubmit(values);
                onClose();
              } catch (error) {
                console.error('Error submitting form:', error);
              } finally {
                setIsSubmitting(false);
                setSubmitting(false);
              }
            }}
          >
            {({ errors, touched }) => (
              <Form className="space-y-4">
                <FormField name="title">
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter request title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="description">
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the service request"
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="priority">
                  <FormItem>
                    <FormLabel>Priority</FormLabel>
                    <Select
                      name="priority"
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="MEDIUM">Medium</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                        <SelectItem value="CRITICAL">Critical</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <div className="mt-6 flex justify-end gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              </Form>
            )}
          </Formik>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
