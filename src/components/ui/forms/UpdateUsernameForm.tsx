import {
  UpdateUsernameFormData,
  updateUsernameSchema,
} from '@/schemas/updateUsername.schema';
import { Form, Formik } from 'formik';
import InputField from '../inputs/InputField';
import { FaRegUser } from 'react-icons/fa';
import { MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import AuthError from '../errors/AuthError';
import { MAX_USERNAME_LENGTH } from '@/constants/lengths';
import { updateUsername } from '@/services/auth.action';
import { CansoleButton } from '../buttons/CansoleButton';

const UpdateUsernameForm = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useAppDispatch();
  const usernameError = useAppSelector((state) => state.user.usernameError);
  const userData = useAppSelector(user);

  console.log(usernameError);

  return (
    <Formik
      initialValues={{
        username: userData.username,
        currentPassword: '',
      }}
      validationSchema={updateUsernameSchema}
      onSubmit={(
        user: UpdateUsernameFormData,
        { setSubmitting, resetForm },
      ) => {
        dispatch(updateUsername(user))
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
            id="username"
            label="اسم المستخدم"
            Icon={FaRegUser}
            type="text"
            placeholder={userData.username}
            maxLength={MAX_USERNAME_LENGTH}
          />
          <InputField
            id="currentPassword"
            label="كلمة المرور"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="كلمة مرورك..."
            forPassword={true}
          />

          {typeof usernameError === 'string' && (
            <AuthError error={usernameError} />
          )}

          <div className="flex gap-3">
            <SubmitionButton>تغيير اسم المستخدم</SubmitionButton>
            <CansoleButton onClose={onClose} />
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateUsernameForm;
