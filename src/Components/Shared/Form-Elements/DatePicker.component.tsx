import React from 'react'
import dayjs from 'dayjs'
import * as FormValidation from '../../../Shared/form-validator'
import { inputStyles } from './Input'

/**
 * Native datetime control styled with Tailwind. Keeps the legacy contract:
 * onChange(value: Dayjs, name, fieldStatus).
 */
const MSDatePicker: React.FC<any> = (props: any) => {
  const { onChange, touched, valid, name, value, disabled, readOnly, validation, label } = props

  const toInputValue = (v: any) => {
    if (!v) return ''
    const d = dayjs(v instanceof Date ? v : new Date(String(v)))
    return d.isValid() ? d.format('YYYY-MM-DDTHH:mm') : ''
  }

  const inputChangeHandler = (e: any) => {
    const newValue = e.target.value ? dayjs(e.target.value) : null
    const fieldStatus = FormValidation.checkValidation(
      newValue ? newValue.format('DD-MM-YYYY') : '',
      validation,
      label,
    )
    onChange(newValue, name, fieldStatus)
  }

  const invalid = touched ? !valid : false

  return (
    <>
      <input
        type="datetime-local"
        className={`${inputStyles} ${invalid ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
        value={toInputValue(value)}
        onChange={inputChangeHandler}
        name={name}
        disabled={disabled}
        readOnly={readOnly}
      />
    </>
  )
}

export default MSDatePicker
