import {
  updateUsernameFormData,
  updateUsernameSchema,
} from '@/schemas/updateUsername.schema';
import { Form, Formik } from 'formik';
import InputField from '../inputs/InputField';
import { FaRegUser } from 'react-icons/fa';
import { MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import { useAppSelector } from '@/hooks/globalState.hook';
import { authError, user } from '@/store/slices/user.slice';
import AuthError from '../errors/AuthError';
import { MAX_USERNAME_LENGTH } from '@/constants/lengths';

const UpdateUsernameForm = ({ onClose }: { onClose: () => void }) => {
  const error = useAppSelector(authError);
  const userData = useAppSelector(user);

  return (
    <Formik
      initialValues={{
        username: '',
        password: '',
      }}
      validationSchema={updateUsernameSchema}
      onSubmit={(user: updateUsernameFormData, { setSubmitting }) => {
        onClose();
      }}
    >
      {() => (
        <Form className="text-sm flex flex-col gap-3">
          <InputField
            id="username"
            label="اسم المستخدم"
            Icon={FaRegUser}
            type="text"
            value={userData.username}
            placeholder={userData.username}
            maxLength={MAX_USERNAME_LENGTH}
          />
          <InputField
            id="password"
            label="كلمة المرور"
            Icon={MdOutlineLockOpen}
            type="password"
            placeholder="كلمة مرورك..."
            forPassword={true}
          />

          {typeof error === 'string' && <AuthError />}

          <SubmitionButton>تغيير اسم المستخدم</SubmitionButton>
        </Form>
      )}
    </Formik>
  );
};

export default UpdateUsernameForm;
