import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';

type DuckButtonProps = {
  onPress?: () => void;
  label?: string;
  loading?: boolean;
  disabled?: boolean;
};

export function DuckButton({ onPress, label = 'Send a Duck', loading, disabled }: DuckButtonProps) {
  return (
    <Button
      variant="duck"
      size="lg"
      label={label}
      onPress={onPress}
      loading={loading}
      disabled={disabled}
      icon={<ThemedText style={{ fontSize: 18 }}>🦆</ThemedText>}
    />
  );
}
