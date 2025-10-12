import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { EmailFormData, emailSchema } from '@/schemas/emailSchema';
import { authError, user } from '@/store/slices/user.slice';
import { Form, Formik } from 'formik';
import InputField from '../inputs/InputField';
import { FaRegUser } from 'react-icons/fa';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { CansoleButton } from '../buttons/CansoleButton';
import { updateEmail, updatePassword } from '@/services/auth.action';
import { PasswordFormData, passwordsSchema } from '@/schemas/passwordsSchema';
import { MdOutlineLockOpen } from 'react-icons/md';

const UpdatePasswordForm = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const userData = useAppSelector(user);
  const error = useAppSelector(authError);

  return (
    <Formik
      initialValues={{
        currentPassword: '',
        newPassword: '',
      }}
      validationSchema={passwordsSchema}
      onSubmit={(user: PasswordFormData, { setSubmitting, resetForm }) => {
        dispatch(updatePassword(user))
          .unwrap()
          .then(() => {
            resetForm();
            onClose();
          });

        setSubmitting(false);
      }}
    >
      {() => (
        <Form className="text-sm flex flex-col gap-3">
          <InputField
            id="currentPassword"
            label="كلمة المرور الحالية"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="كلمة مرورك الحالية..."
            forPassword={true}
          />
          <InputField
            id="newPassword"
            label="كلمة المرور الجديدة"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="كلمة مرورك الجديدة..."
            forPassword={true}
          />

          {typeof error === 'string' && <AuthError error={error} />}

          <div className="flex gap-3">
            <SubmitionButton>تغيير كلمة المرور</SubmitionButton>
            <CansoleButton onClose={onClose} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdatePasswordForm;
