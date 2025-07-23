'use client';

import { signupSchema, SignupSchemaType } from '@/lib/schemas/signup.schema';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { FieldError, useForm } from 'react-hook-form';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { IconType } from 'react-icons';

type FieldName = keyof SignupSchemaType;

type Props = {
  id: FieldName;
  label: string;
  type: string;
  placeholder: string;
  Icon?: IconType | null;
  forPassword?: boolean | null;
};

const InputField = ({
  id,
  label,
  type,
  placeholder,
  Icon = null,
  forPassword = false,
}: Props) => {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    formState: { errors },
  } = useForm<SignupSchemaType>({
    resolver: zodResolver(signupSchema),
  });

  const error: FieldError | undefined = errors[id];

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <div className="mt-1 relative rounded-md shadow-sm">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-2 flex items-center pointer-events-none text-gray-400">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        <input
          type={showPassword ? 'text' : type}
          {...register(id)}
          id={id}
          className={`block w-full ${
            Icon ? 'pl-10' : 'pl-3'
          } pr-3 py-2 border ${
            error ? 'border-red-500' : 'border-gray-300 dark:border-grayish-700'
          } rounded-md focus:outline-none focus:ring-neon-500 focus:border-neon-500 sm:text-sm`}
          placeholder={placeholder}
        />
        {forPassword && (
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
            <button
              type="button"
              onClick={() => setShowPassword((prev: boolean) => !prev)}
              className="text-gray-400 hover:text-gray-500 focus:outline-none"
            >
              {showPassword ? (
                <FiEyeOff className="h-5 w-5" />
              ) : (
                <FiEye className="h-5 w-5" />
              )}
            </button>
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error.message}</p>}
    </div>
  );
};

export default InputField;
