'use client';

import { useState } from 'react';

import { FiEye, FiEyeOff } from 'react-icons/fi';
import { IconType } from 'react-icons';
import { ErrorMessage, Field, useFormikContext } from 'formik';
import { LoginFormData } from '@/app/login/_schema/login.schema';
import { SignupFormData } from '@/app/signup/_schema/signup.schema';

type FormId = keyof (LoginFormData & SignupFormData);

type Props = {
  id: FormId;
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
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { errors, touched } = useFormikContext<
    LoginFormData & SignupFormData
  >();

  const error = errors[id];
  const touchedField = touched[id];

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-600">
        {label}
      </label>
      <div
        className={`direction-ltr mt-1 rounded-md shadow-sm py-0.5 px-2 flex items-center border ${
          error && touchedField ? 'border-red-500' : 'border-gray-300'
        } ${isFocused ? 'outline-primary-500' : 'outline-0'}`}
      >
        {Icon && (
          <div className="flex items-center pointer-events-none text-gray-400">
            <Icon className="h-5 w-5 text-gray-400" />
          </div>
        )}
        <Field
          id={id}
          name={id}
          type={showPassword ? 'text' : type}
          placeholder={placeholder}
          className="block w-full pl-3 py-2 sm:text-sm outline-0"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />

        {forPassword && (
          <div className="flex items-center ml-2">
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
      <ErrorMessage
        name={id}
        component="p"
        className="mt-1 text-sm text-red-600"
      />
    </div>
  );
};

export default InputField;
