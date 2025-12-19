interface ProfileInfoCardProps {
  label: string;
  value: string;
  type?: 'text' | 'password';
  showToggle?: boolean;
  isPasswordVisible?: boolean;
  onToggle?: () => void;
  className?: string;
}