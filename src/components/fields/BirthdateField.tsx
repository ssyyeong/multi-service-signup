import { useFormContext } from 'react-hook-form';
import { BaseInput, FieldWrapper, Label, ErrorText, HelperText } from '../common/inputs';
import { fieldValidations, type SignupFormData } from '../../features/signup/types';

export function BirthdateField() {
  const {
    register,
    formState: { errors },
  } = useFormContext<SignupFormData>();

  const rules = fieldValidations['birthdate']();

  return (
    <FieldWrapper>
      <Label htmlFor="birthdate">생년월일</Label>
      <BaseInput
        id="birthdate"
        type="text"
        inputMode="numeric"
        placeholder="YYYYMMDD"
        maxLength={8}
        autoComplete="bday"
        aria-invalid={!!errors.birthdate}
        {...register('birthdate', rules)}
      />
      <HelperText>예: 19900101</HelperText>
      <ErrorText role="alert">{errors.birthdate?.message ?? ''}</ErrorText>
    </FieldWrapper>
  );
}
