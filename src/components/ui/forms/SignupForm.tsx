'use client';

import { FaRegUser } from 'react-icons/fa';
import InputField from '../inputs/InputField';
import { MdAlternateEmail, MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import {
  signupSchema,
  SignupFormData,
} from '@/app/signup/_schema/signup.schema';
import { signup } from '@/services/auth.action';
import { authError } from '@/store/slices/user.slice';
import { useRouter } from 'next/navigation';
import { Form, Formik } from 'formik';

const SignupForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const error = useAppSelector(authError);

  return (
    <Formik
      initialValues={{
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
      }}
      validationSchema={signupSchema}
      onSubmit={async (user: SignupFormData, { setSubmitting, resetForm }) => {
        dispatch(signup(user))
          .unwrap()
          .then(() => {
            resetForm();
            router.push('/check-email');
          });

        setSubmitting(false);
      }}
    >
      {() => (
        <Form className="text-sm flex flex-col gap-3">
          <InputField
            id="firstName"
            label="الاسم الأول"
            Icon={FaRegUser}
            type="text"
            placeholder="Your Username"
          />
          <InputField
            id="lastName"
            label="الاسم الثاني"
            Icon={FaRegUser}
            type="text"
            placeholder="Your Username"
          />
          <InputField
            id="email"
            label="البريد الالكتروني"
            Icon={MdAlternateEmail}
            type="email"
            placeholder="Your Email"
          />
          <InputField
            id="password"
            label="كلمة المرور"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="Your Password"
            forPassword={true}
          />

          <InputField
            id="confirmPassword"
            label="تأكيد كلمة المرور"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="Confirm Your Password"
            forPassword={true}
          />

          {typeof error === 'string' && <AuthError />}

          <SubmitionButton>أنشيء حسابا</SubmitionButton>
        </Form>
      )}
    </Formik>
  );
};

export default SignupForm;
