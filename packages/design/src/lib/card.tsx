import {cn} from '@lambda-studio/css';
import type {HTMLAttributes, JSX, RefAttributes} from 'react';

export function Card({children, className, ...props}: Card.Props): JSX.Element {
  return (
    <div
      {...props}
      className={cn('rounded-lg border border-border bg-background/30 px-4 py-3 backdrop-blur-xl', className)}
    >
      {children}
    </div>
  );
}

export namespace Card {
  export interface Props extends HTMLAttributes<HTMLDivElement>, RefAttributes<HTMLDivElement> {}
}

export default Card;
