import * as clsx from 'clsx';
import './Loading.scss';

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  overlay?: boolean;
  className?: string;
}

export const Loading: React.FC<LoadingProps> = ({
  size = 'md',
  message,
  overlay = false,
  className
}) => {
  const content = (
    <div className={clsx('loading', `loading--${size}`, className)}>
      <div className="loading__spinner">
        <div className="loading__spinner-circle"></div>
        <div className="loading__spinner-circle"></div>
        <div className="loading__spinner-circle"></div>
      </div>
      {message && (
        <p className="loading__message">{message}</p>
      )}
    </div>
  );

  if (overlay) {
    return (
      <div className="loading-overlay">
        {content}
      </div>
    );
  }

  return content;
};