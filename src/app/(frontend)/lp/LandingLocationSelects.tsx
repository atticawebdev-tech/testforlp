'use client'

import { useState, type InputHTMLAttributes } from 'react'

type Props = {
  states: string[]
}

type LandingNumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'inputMode' | 'onInput' | 'type'
> & {
  allowDecimal?: boolean
}

type LandingTextInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onInput' | 'type'>

const fieldClassName =
  'h-9 w-full min-w-0 rounded border border-yellow-400 bg-white px-3 text-xs text-neutral-700 outline-none transition placeholder:text-neutral-400 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-400/25'

export function LandingNumberInput({
  allowDecimal = false,
  className,
  maxLength,
  style,
  ...inputProps
}: LandingNumberInputProps) {
  const [hasInvalidCharacters, setHasInvalidCharacters] = useState(false)

  return (
    <input
      {...inputProps}
      aria-invalid={hasInvalidCharacters || undefined}
      className={`${className || ''} ${
        hasInvalidCharacters
          ? 'border-red-500 ring-2 ring-red-500/20 focus:border-red-500 focus:ring-red-500/20'
          : ''
      }`}
      inputMode={allowDecimal ? 'decimal' : 'numeric'}
      maxLength={maxLength}
      onInput={(event) => {
        const input = event.currentTarget
        const enteredValue = input.value
        let sanitizedValue = enteredValue.replace(allowDecimal ? /[^\d.]/g : /\D/g, '')

        if (allowDecimal) {
          const [wholeNumber, ...decimalParts] = sanitizedValue.split('.')
          sanitizedValue = decimalParts.length
            ? `${wholeNumber}.${decimalParts.join('')}`
            : wholeNumber
          if (sanitizedValue.startsWith('.')) sanitizedValue = `0${sanitizedValue}`
        }

        setHasInvalidCharacters(enteredValue !== sanitizedValue)
        input.value =
          typeof maxLength === 'number' ? sanitizedValue.slice(0, maxLength) : sanitizedValue
      }}
      style={{ ...style, borderColor: hasInvalidCharacters ? '#ef4444' : style?.borderColor }}
      type="text"
    />
  )
}

export function LandingTextInput({
  className,
  style,
  ...inputProps
}: LandingTextInputProps) {
  const [hasInvalidCharacters, setHasInvalidCharacters] = useState(false)

  return (
    <input
      {...inputProps}
      aria-invalid={hasInvalidCharacters || undefined}
      className={`${className || ''} ${
        hasInvalidCharacters
          ? 'border-red-500 ring-2 ring-red-500/20 focus:border-red-500 focus:ring-red-500/20'
          : ''
      }`}
      onInput={(event) => {
        const input = event.currentTarget
        const sanitizedValue = input.value.replace(/\d/g, '')

        setHasInvalidCharacters(input.value !== sanitizedValue)
        input.value = sanitizedValue
      }}
      style={{ ...style, borderColor: hasInvalidCharacters ? '#ef4444' : style?.borderColor }}
      type="text"
    />
  )
}

export function LandingLocationSelects({ states }: Props) {
  return (
    <>
      <select aria-label="State" className={fieldClassName} defaultValue="" name="state" required>
        <option disabled value="">
          Select State
        </option>
        {states.map((stateOption) => (
          <option key={stateOption} value={stateOption}>
            {stateOption}
          </option>
        ))}
      </select>
      <LandingTextInput
        aria-label="City"
        className={fieldClassName}
        maxLength={100}
        name="city"
        placeholder="City"
        required
      />
      <LandingTextInput
        aria-label="Area"
        className={fieldClassName}
        maxLength={150}
        name="area"
        placeholder="Area"
        required
      />
    </>
  )
}
