'use client';

import SubmitionButton from '@/components/ui/buttons/SubmitionButton';
import TextArea from '@/components/ui/inputs/TextArea';
import { MAX_BIO_LENGTH } from '@/constants/lengths';
import { bioFormData, bioSchema } from '@/schemas/bioSchema';
import { useAppSelector } from '@/hooks/globalState.hook';
import { user } from '@/store/slices/user.slice';
import { Form, Formik } from 'formik';

const BioSettings = () => {
  const userData = useAppSelector(user);

  return (
    <div>
      <Formik
        initialValues={{
          bio: '',
        }}
        validationSchema={bioSchema}
        onSubmit={(user: bioFormData, { setSubmitting }) => {}}
      >
        <Form className="text-sm flex flex-col gap-3">
          <TextArea
            id="bio"
            label="نبذة عني"
            value={userData.bio || ''}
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
