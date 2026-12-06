import { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
  ViewStyle,
} from 'react-native';

export const colors = {
  background: '#F3F5F7',
  surface: '#FFFFFF',
  text: '#1B2733',
  muted: '#66727F',
  border: '#D5DCE3',
  primary: '#1F6FB2',
  danger: '#B3261E',
  warning: '#A15C00',
  ok: '#2E7D32',
};

export type LoadStatus = 'idle' | 'loading' | 'ready' | 'error';

export function StateView({
  status,
  error,
  isEmpty,
  emptyText,
  onRetry,
  children,
}: {
  status: LoadStatus;
  error?: string | null;
  isEmpty: boolean;
  emptyText: string;
  onRetry?: () => void;
  children: ReactNode;
}) {
  if (status === 'loading' || status === 'idle') {
    return (
      <View style={styles.center} testID="state-loading">
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.muted}>Завантаження…</Text>
      </View>
    );
  }
  if (status === 'error') {
    return (
      <View style={styles.center} testID="state-error">
        <Text style={[styles.title, { color: colors.danger }]}>Не вдалося завантажити дані</Text>
        <Text style={styles.muted}>{error}</Text>
        {onRetry && <Button title="Спробувати ще раз" onPress={onRetry} />}
      </View>
    );
  }
  if (isEmpty) {
    return (
      <View style={styles.center} testID="state-empty">
        <Text style={styles.muted}>{emptyText}</Text>
      </View>
    );
  }
  return <>{children}</>;
}

export function Button({
  title,
  onPress,
  kind = 'primary',
  disabled,
  testID,
  style,
}: {
  title: string;
  onPress: () => void;
  kind?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
  testID?: string;
  style?: ViewStyle;
}) {
  const filled = kind === 'primary';
  const tint = kind === 'danger' ? colors.danger : colors.primary;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: filled ? tint : colors.surface, borderColor: tint },
        (pressed || disabled) && { opacity: 0.6 },
        style,
      ]}
    >
      <Text style={[styles.buttonText, { color: filled ? '#fff' : tint }]}>{title}</Text>
    </Pressable>
  );
}

export function Field({
  label,
  error,
  ...inputProps
}: TextInputProps & { label: string; error?: string }) {
  return (
    <View style={{ marginBottom: 12 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={colors.muted}
        {...inputProps}
        style={[styles.input, error ? { borderColor: colors.danger } : null, inputProps.style]}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

export function Chips<T extends string | number>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <View style={styles.chips}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={String(option.value)}
            testID={`chip-${option.value}`}
            onPress={() => onChange(option.value)}
            style={[styles.chip, active && { backgroundColor: colors.primary, borderColor: colors.primary }]}
          >
            <Text style={{ color: active ? '#fff' : colors.text }}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Card({ children, onPress, testID }: { children: ReactNode; onPress?: () => void; testID?: string }) {
  return (
    <Pressable testID={testID} onPress={onPress} disabled={!onPress} style={styles.card}>
      {children}
    </Pressable>
  );
}

export const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 16, gap: 8 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, gap: 12 },
  title: { fontSize: 18, fontWeight: '600', color: colors.text },
  text: { fontSize: 15, color: colors.text },
  muted: { fontSize: 14, color: colors.muted, textAlign: 'center' },
  label: { fontSize: 14, color: colors.muted, marginBottom: 4 },
  error: { fontSize: 13, color: colors.danger, marginTop: 4 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    backgroundColor: colors.surface,
    color: colors.text,
  },
  button: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    marginVertical: 4,
  },
  buttonText: { fontSize: 16, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: colors.surface,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 10,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 4,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
});
