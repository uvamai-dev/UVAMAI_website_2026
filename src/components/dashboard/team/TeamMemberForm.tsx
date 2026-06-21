"use client";

import { useState } from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import { TeamMemberFormData } from '@/types/team-member';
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
} from '@/components/ui';

interface TeamMemberFormProps {
  initialData?: Partial<TeamMemberFormData>;
  onSubmit: (values: TeamMemberFormData) => Promise<void>;
  onClose: () => void;
  isOpen: boolean;
}

const validationSchema = Yup.object({
  firstName: Yup.string().required('First name is required'),
  lastName: Yup.string().required('Last name is required'),
  email: Yup.string().email('Invalid email').required('Email is required'),
  role: Yup.string()
    .oneOf(['DEVELOPER', 'DESIGNER', 'PROJECT_MANAGER', 'TEAM_LEAD', 'QA'])
    .required('Role is required'),
  department: Yup.string().required('Department is required'),
  skills: Yup.array().of(Yup.string()).required('Skills are required'),
  projectIds: Yup.array().of(Yup.number()),
});

export default function TeamMemberForm({
  initialData,
  onSubmit,
  onClose,
  isOpen,
}: TeamMemberFormProps) {

  const initialValues: TeamMemberFormData = {
    firstName: initialData?.firstName || '',
    lastName: initialData?.lastName || '',
    email: initialData?.email || '',
    role: initialData?.role || 'DEVELOPER',
    department: initialData?.department || '',
    skills: initialData?.skills || [],
    projectIds: initialData?.projectIds || [],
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
            {initialData ? 'Edit Team Member' : 'Add Team Member'}
          </Dialog.Title>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await onSubmit(values);
                onClose();
              } catch (error) {
                console.error('Error submitting form:', error);
              } finally {
                setSubmitting(false);
              }
            }}
          >
            {({ errors, touched, isSubmitting }) => (
              <Form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <FormField name="firstName">
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter first name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>

                  <FormField name="lastName">
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter last name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  </FormField>
                </div>

                <FormField name="email">
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="Enter email address" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="role">
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <Select name="role">
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select role" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="DEVELOPER">Developer</SelectItem>
                        <SelectItem value="DESIGNER">Designer</SelectItem>
                        <SelectItem value="PROJECT_MANAGER">Project Manager</SelectItem>
                        <SelectItem value="TEAM_LEAD">Team Lead</SelectItem>
                        <SelectItem value="QA">QA Engineer</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="department">
                  <FormItem>
                    <FormLabel>Department</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter department" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                </FormField>

                <FormField name="skills">
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter skills (comma-separated)"
                        onChange={(e) => {
                          const skills = e.target.value
                            .split(',')
                            .map((skill) => skill.trim())
                            .filter(Boolean);
                          // You'll need to handle this with Formik's setFieldValue
                        }}
                      />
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
