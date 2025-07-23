'use client';

import InputField from '../inputs/InputField';
import { MdAlternateEmail, MdOutlineLockOpen } from 'react-icons/md';
import SubmitionButton from '../buttons/SubmitionButton';
import AuthError from '../errors/AuthError';
import { useAppDispatch, useAppSelector } from '@/hooks/stateHooks';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { login } from '@/lib/actions/auth.action';
import { loginSchema, LoginSchemaType } from '@/lib/schemas/login.schema';
import { authError } from '@/lib/features/user.slice';

const LoginForm = () => {
  const dispatch = useAppDispatch();
  const error = useAppSelector(authError);

  const { handleSubmit } = useForm<LoginSchemaType>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginSchemaType) => {
    dispatch(login(data));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="text-sm flex flex-col gap-3"
    >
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

      {error && <AuthError />}

      <SubmitionButton>تسجيل الدخول</SubmitionButton>
    </form>
  );
};

export default LoginForm;
