import type { Customer } from './checkout.page';

export const validCustomer: Customer = {
  firstName: 'Sample',
  lastName: 'Tester',
  postalCode: '34000',
};

export interface MissingFieldCase {
  title: string;
  customer: Partial<Customer>;
  message: string;
}

/** Each step of the form reports the first field that is still empty. */
export const missingFieldCases: MissingFieldCase[] = [
  { title: 'nothing filled', customer: {}, message: 'Error: First Name is required' },
  {
    title: 'only the first name',
    customer: { firstName: 'Sample' },
    message: 'Error: Last Name is required',
  },
  {
    title: 'first and last name',
    customer: { firstName: 'Sample', lastName: 'Tester' },
    message: 'Error: Postal Code is required',
  },
];
