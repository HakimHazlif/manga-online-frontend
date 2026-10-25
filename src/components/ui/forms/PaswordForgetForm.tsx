'use client';

import { MdAlternateEmail } from 'react-icons/md';
import InputField from '../inputs/InputField';
import { Form, Formik, FormikProps } from 'formik';
import SubmitionButton from '../buttons/SubmitionButton';
import {
  emailOrUsernameSchema,
  PasswordForgetData,
} from '@/features/auth/schemas/emailOrUsernameSchema.';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import AuthError from '../errors/AuthError';
import { passwordForget } from '@/services/auth.action';
import { authError } from '@/store/slices/user.slice';
import { useRouter } from 'next/navigation';

const PasswordForgetForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { passwordForgetError } = useAppSelector(authError);

  return (
    <Formik
      initialValues={{
        email: '',
      }}
      validationSchema={emailOrUsernameSchema}
      onSubmit={(user: PasswordForgetData, { setSubmitting, resetForm }) => {
        dispatch(passwordForget(user))
          .unwrap()
          .then(() => {
            resetForm();
            router.push('/check-email?process=password-reset');
          });
        setSubmitting(false);
      }}
    >
      {({ values }: FormikProps<PasswordForgetData>) => (
        <Form className="text-sm flex flex-col gap-3">
          <InputField
            id="email"
            label="البريد الالكتروني أو اسم المستخدم"
            Icon={MdAlternateEmail}
            type="text"
            placeholder="بريدك الالكتروني أو اسمك..."
          />

          {typeof passwordForgetError === 'string' && (
            <AuthError error={passwordForgetError} email={values.email} />
          )}

          <SubmitionButton>إرسال رابط إعادة التعيين</SubmitionButton>
        </Form>
      )}
    </Formik>
  );
};

export default PasswordForgetForm;
