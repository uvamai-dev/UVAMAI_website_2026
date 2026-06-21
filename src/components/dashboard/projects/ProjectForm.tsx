"use client";

import { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { ProjectFormData } from '@/types/project';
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

interface ProjectFormProps {
  initialData?: Partial<ProjectFormData>;
  onSubmit: (values: ProjectFormData) => Promise<void>;
  onClose: () => void;
  isOpen: boolean;
}

const validationSchema = Yup.object({
  name: Yup.string().required('Project name is required'),
  description: Yup.string().required('Description is required'),
  status: Yup.string()
    .oneOf(['PLANNING', 'IN_PROGRESS', 'ON_HOLD', 'COMPLETED'])
    .required('Status is required'),
  startDate: Yup.date().required('Start date is required'),
  endDate: Yup.date().min(
    Yup.ref('startDate'),
    'End date must be after start date'
  ),
  budget: Yup.number().positive('Budget must be positive'),
});

export default function ProjectForm({
  initialData,
  onSubmit,
  onClose,
  isOpen,
}: ProjectFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const initialValues: ProjectFormData = {
    name: initialData?.name || '',
    description: initialData?.description || '',
    status: initialData?.status || 'PLANNING',
    startDate: initialData?.startDate || new Date().toISOString().split('T')[0],
    endDate: initialData?.endDate || '',

    budget: initialData?.budget || undefined,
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
            {initialData ? 'Edit Project' : 'Create Project'}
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
                console.error('Form submission failed');
              } finally {
                setIsSubmitting(false);
                setSubmitting(false);
              }
            }}
          >
            {() => (
              <Form className="space-y-4">
                <FormField name="name">
                  <FormItem>
                    <FormLabel>Project Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter project name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="description">
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the project"
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="status">
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <Select name="status">
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="PLANNING">Planning</SelectItem>
                        <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                        <SelectItem value="ON_HOLD">On Hold</SelectItem>
                        <SelectItem value="COMPLETED">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <div className="grid grid-cols-2 gap-4">
                  <FormField name="startDate">
                    <FormItem>
                      <FormLabel>Start Date</FormLabel>
                      <FormControl>
                        <Input type="date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>

                  <FormField name="endDate">
                    <FormItem>
                      <FormLabel>End Date</FormLabel>
                      <FormControl>
                        <Input type="date" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>
                </div>

                <FormField name="budget">
                  <FormItem>
                    <FormLabel>Budget</FormLabel>
                    <FormControl>
                      <Input type="number" min="0" step="1000" />
                    </FormControl>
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
