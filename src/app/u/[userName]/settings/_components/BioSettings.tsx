'use client';

import SubmitionButton from '@/components/ui/buttons/SubmitionButton';
import TextArea from '@/components/ui/inputs/TextArea';
import { MAX_BIO_LENGTH } from '@/constants/lengths';
import { bioFormData, bioSchema } from '@/schemas/bioSchema';
import { useAppDispatch, useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { Form, Formik } from 'formik';
import { updateUserData } from '@/services/user.action';

const BioSettings = () => {
  const dispatch = useAppDispatch();
  const userData = useAppSelector(user);

  console.log(userData);
  return (
    <div>
      <Formik
        initialValues={{
          bio: userData.bio || '',
        }}
        validationSchema={bioSchema}
        onSubmit={(user: bioFormData, { setSubmitting }) => {
          dispatch(updateUserData(user));

          setSubmitting(false);
        }}
      >
        <Form className="text-sm flex flex-col gap-3">
          <TextArea
            id="bio"
            label="نبذة عني"
            placeholder="اكتب نبذة عنك، تفضيلاتك، هواياتك..."
            maxLength={MAX_BIO_LENGTH}
          />

          <SubmitionButton>تغيير النبذة</SubmitionButton>
        </Form>
      </Formik>
    </div>
  );
};

export default BioSettings;
