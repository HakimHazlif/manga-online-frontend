'use client';

import InputField from '../inputs/InputField';
import { MdAlternateEmail, MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import { login } from '@/lib/actions/auth.action';
import { LoginFormData, loginSchema } from '@/lib/schemas/login.schema';
import { authError } from '@/lib/features/user.slice';
import { Formik, Form } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const LoginForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const error = useAppSelector(authError);

  return (
    <Formik
      initialValues={{
        email: '',
        password: '',
      }}
      validationSchema={loginSchema}
      onSubmit={(user: LoginFormData, { setSubmitting, resetForm }) => {
        console.log(user);
        dispatch(login(user))
          .unwrap()
          .then(() => {
            resetForm();
            router.push('/');
          });
        setSubmitting(false);
      }}
    >
      {() => {
        return (
          <Form className="text-sm flex flex-col gap-3">
            <InputField
              id="email"
              label="البريد الالكتروني"
              Icon={MdAlternateEmail}
              type="text"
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

            {typeof error === 'string' && <AuthError />}

            <div className="flex justify-center">
              <Link
                href="/reset-password"
                className="text-primary-500 font-medium hover:text-primary-600 text-center -mb-4"
              >
                نسيت كلمة السر؟
              </Link>
            </div>

            <SubmitionButton>تسجيل الدخول</SubmitionButton>
          </Form>
        );
      }}
    </Formik>
  );
};

export default LoginForm;
