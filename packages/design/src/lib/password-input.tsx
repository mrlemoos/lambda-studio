import {useState, type JSX} from 'react';

import {Icon} from './icon';
import {Input} from './input';

export namespace PasswordInput {
  export type Props = Omit<Input.Props, 'type'>
}

export function PasswordInput({...props}: PasswordInput.Props): JSX.Element {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="relative w-full">
      <Input {...props} type={showPassword ? 'text' : 'password'} />
      <button
        type="button"
        className="absolute top-1/2 right-2 -translate-y-1/2"
        onClick={() => setShowPassword((prev) => !prev)}
      >
        <Icon name={showPassword ? 'eye-slash' : 'eye'} className="size-4" />
      </button>
    </div>
  );
}
