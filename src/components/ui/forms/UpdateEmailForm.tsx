'use client';

import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { EmailFormData, emailSchema } from '@/schemas/emailSchema';
import { authError, user } from '@/store/slices/user.slice';
import { Form, Formik } from 'formik';
import InputField from '../inputs/InputField';
import { FaRegUser } from 'react-icons/fa';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { CansoleButton } from '../buttons/CansoleButton';
import { updateEmail } from '@/services/auth.action';
import { useRouter } from 'next/navigation';

const UpdateEmailForm = ({ onClose }: { onClose: () => void }) => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const userData = useAppSelector(user);
  const { emailFormError } = useAppSelector(authError);

  return (
    <Formik
      initialValues={{
        email: '',
      }}
      validationSchema={emailSchema}
      onSubmit={(user: EmailFormData, { setSubmitting, resetForm }) => {
        dispatch(updateEmail(user))
          .unwrap()
          .then(() => {
            resetForm();
            router.push('/check-email?process=confirm-update-email');
          });

        setSubmitting(false);
      }}
    >
      {() => (
        <Form className="text-sm flex flex-col gap-3">
          <InputField
            id="email"
            label="البريد الالكتروني"
            Icon={FaRegUser}
            type="email"
            placeholder={userData.email}
          />

          {typeof emailFormError === 'string' && (
            <AuthError error={emailFormError} />
          )}

          <div className="flex gap-3">
            <SubmitionButton>تغيير البريد الالكتروني</SubmitionButton>
            <CansoleButton onClose={onClose} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateEmailForm;
