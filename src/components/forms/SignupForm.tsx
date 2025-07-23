'use client';

import { FaRegUser } from 'react-icons/fa';
import InputField from '../inputs/InputField';
import { MdAlternateEmail, MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema, SignupSchemaType } from '@/lib/schemas/signup.schema';
import { signup } from '@/lib/actions/auth.action';
import { authError } from '@/lib/features/user.slice';
import { useRouter } from 'next/navigation';

const SignupForm = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const error = useAppSelector(authError);

  const { handleSubmit } = useForm<SignupSchemaType>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (data: SignupSchemaType) => {
    const actionResult = await dispatch(signup(data));

    if (signup.fulfilled.match(actionResult)) router.push('/check-email');
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="text-sm flex flex-col gap-3"
    >
      <InputField
        id="firstName"
        label="الاسم الأول"
        Icon={FaRegUser}
        type="text"
        placeholder="Your Username"
      />
      <InputField
        id="lastName"
        label="الاسم الأول"
        Icon={FaRegUser}
        type="text"
        placeholder="Your Username"
      />
      <InputField
        id="email"
        label="Email Address"
        Icon={MdAlternateEmail}
        type="email"
        placeholder="Your Email"
      />
      <InputField
        id="password"
        label="Password"
        Icon={MdOutlineLockOpen}
        type="password"
        placeholder="Your Password"
        forPassword={true}
      />

      <InputField
        id="confirmPassword"
        label="Confirm Password"
        Icon={MdOutlineLockOpen}
        type="password"
        placeholder="Confirm Your Password"
        forPassword={true}
      />

      {error && <AuthError />}

      <SubmitionButton>Sign up</SubmitionButton>
    </form>
  );
};

export default SignupForm;
