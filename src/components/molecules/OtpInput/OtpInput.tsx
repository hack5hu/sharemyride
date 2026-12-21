import React, { useCallback, useRef, useState } from 'react';
import {
  type NativeSyntheticEvent,
  type TextInputKeyPressEventData,
} from 'react-native';
import { useTheme } from 'styled-components/native';
import { Container, DigitBox, DigitInput } from './OtpInput.styles';

interface FocusableInput {
  focus: () => void;
}

export interface OtpInputProps {
  length?: number;
  onTextChange: (text: string) => void;
  onFilled?: (text: string) => void;
  error?: boolean;
  disabled?: boolean;
}

export const OtpInput: React.FC<OtpInputProps> = React.memo(
  ({ length = 6, onTextChange, onFilled, error, disabled }) => {
    const theme = useTheme();
    const inputRefs = useRef<Array<FocusableInput | null>>([]);
    const [digits, setDigits] = useState<string[]>(() =>
      Array.from({ length }, () => ''),
    );
    const [focusedIndex, setFocusedIndex] = useState<number | null>(null);

    const emitValue = useCallback(
      (nextDigits: string[]) => {
        const value = nextDigits.join('');
        onTextChange(value);
        if (value.length === length && nextDigits.every(Boolean)) {
          onFilled?.(value);
        }
      },
      [length, onFilled, onTextChange],
    );

    const focusAt = useCallback(
      (index: number) => {
        const clamped = Math.max(0, Math.min(length - 1, index));
        inputRefs.current[clamped]?.focus();
      },
      [length],
    );

    const handleChangeText = useCallback(
      (index: number, raw: string) => {
        if (disabled) return;
        const cleaned = raw.replace(/\D/g, '');

        if (!cleaned) {
          const next = [...digits];
          next[index] = '';
          setDigits(next);
          emitValue(next);

          return;
        }

        // Single replacement digit typed into an already-filled box (e.g. "59" -> "9")
        if (cleaned.length === 2 && digits[index]) {
          const replacement = cleaned.startsWith(digits[index])
            ? cleaned[1]
            : cleaned[0];
          const next = [...digits];
          next[index] = replacement;
          setDigits(next);
          emitValue(next);
          if (index < length - 1) {
            focusAt(index + 1);
          }

          return;
        }

        // Paste / SMS autofill of multiple digits
        if (cleaned.length > 1) {
          const chars = cleaned.slice(0, length).split('');
          const next = Array.from({ length }, (_, i) => chars[i] ?? '');
          setDigits(next);
          emitValue(next);
          focusAt(Math.min(chars.length, length - 1));

          return;
        }

        // Single digit typed — always overwrite this exact slot
        const next = [...digits];
        next[index] = cleaned;
        setDigits(next);
        emitValue(next);

        if (index < length - 1) {
          focusAt(index + 1);
        }
      },
      [digits, disabled, emitValue, focusAt, length],
    );

    const handleKeyPress = useCallback(
      (
        index: number,
        event: NativeSyntheticEvent<TextInputKeyPressEventData>,
      ) => {
        if (event.nativeEvent.key !== 'Backspace' || disabled) return;

        if (digits[index]) {
          const next = [...digits];
          next[index] = '';
          setDigits(next);
          emitValue(next);

          return;
        }

        if (index > 0) {
          const prevIndex = index - 1;
          const next = [...digits];
          next[prevIndex] = '';
          setDigits(next);
          emitValue(next);
          focusAt(prevIndex);
        }
      },
      [digits, disabled, emitValue, focusAt],
    );

    return (
      <Container>
        {digits.map((digit, index) => (
          <DigitBox
            key={index}
            $focused={focusedIndex === index}
            $error={error}
            onPress={() => !disabled && focusAt(index)}
          >
            <DigitInput
              ref={(el: unknown) => {
                inputRefs.current[index] = el as FocusableInput | null;
              }}
              value={digit}
              editable={!disabled}
              keyboardType="number-pad"
              selectTextOnFocus
              textContentType={index === 0 ? 'oneTimeCode' : 'none'}
              autoComplete={index === 0 ? 'sms-otp' : 'off'}
              cursorColor={error ? theme.colors.error : theme.colors.primary}
              selectionColor={
                error ? theme.colors.error : theme.colors.primary
              }
              $error={error}
              onFocus={() => setFocusedIndex(index)}
              onBlur={() =>
                setFocusedIndex(prev => (prev === index ? null : prev))
              }
              onChangeText={text => handleChangeText(index, text)}
              onKeyPress={event => handleKeyPress(index, event)}
            />
          </DigitBox>
        ))}
      </Container>
    );
  },
);

OtpInput.displayName = 'OtpInput';
