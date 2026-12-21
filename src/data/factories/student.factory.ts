import { faker } from '@faker-js/faker';

export interface NewStudentInput {
  studentNumber: string;
  studentStatus: string;
  studentDepartment: string;
  studentInitial: 'Mr.' | 'Miss.' | 'Mrs.';
  firstName: string;
  middleName: string;
  lastName: string;
  birthDate: string;
  birthMonth: string;
  birthYear: string;
  degreeEnrolled: string;
  entryYear: string;
  entryTerm: string;
  personalEmail: string;
  mobileNumber: string;
  currentStatus: string;
  maritalStatus: 'Single' | 'Married' | 'Divorced' | 'Widowed';
  bloodGroup: string;
  sex: 'M' | 'F';
  citizenship: string;
  mailingAddress: string;
  fatherName: string;
  motherName: string;
  parentPhone: string;
  parentEmail: string;
  parentAddress: string;
}

/**
 * Generates dynamic, non-colliding test student data for the Add New Student form.
 */
export function buildNewStudentData(): NewStudentInput {
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const studentNumber = `10${faker.string.numeric(5)}`;
  const mobileNumber = `017${faker.string.numeric(8)}`;
  const parentPhone = `018${faker.string.numeric(8)}`;

  return {
    studentNumber,
    studentStatus: '0',
    studentDepartment: '10',
    studentInitial: 'Mr.',
    firstName,
    middleName: faker.person.middleName(),
    lastName,
    birthDate: '15',
    birthMonth: '05',
    birthYear: '2004',
    degreeEnrolled: '1',
    entryYear: '2026',
    entryTerm: '1',
    personalEmail: faker.internet.email({ firstName, lastName }).toLowerCase(),
    mobileNumber,
    currentStatus: 'Enrolled',
    maritalStatus: 'Single',
    bloodGroup: 'O+',
    sex: 'M',
    citizenship: 'Bangladeshi',
    mailingAddress: faker.location.streetAddress({ useFullAddress: true }),
    fatherName: faker.person.fullName({ sex: 'male' }),
    motherName: faker.person.fullName({ sex: 'female' }),
    parentPhone,
    parentEmail: faker.internet.email().toLowerCase(),
    parentAddress: faker.location.streetAddress({ useFullAddress: true }),
  };
}
