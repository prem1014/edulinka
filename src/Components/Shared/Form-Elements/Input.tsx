import React, { useState } from 'react'
import FormErrorMessage from './Form-Error.component'
import * as FormValidation from '../../../Shared/form-validator'

export const inputStyles =
  'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400'

interface InputProps {
  onChange: (value: any, name: string, status: any, index?: number) => void
  touched?: boolean
  checked?: boolean
  style?: any
  valid?: boolean
  type?: string
  placeholder?: string
  name: string
  value?: any
  onMouseLeave?: any
  onBlur?: any
  readOnly?: boolean
  disabled?: boolean
  index?: number
  validation?: any
  label?: string
}

const InputPage: React.FC<InputProps> = (props) => {
  const {
    onChange, touched, checked, style, valid, type, placeholder, name, value,
    onMouseLeave, onBlur, readOnly, disabled, index, validation, label,
  } = props

  const [message, setMessage] = useState('')

  const inputChangeHandler = (e: any, fieldName: string, fieldIndex: number | undefined) => {
    const fieldStatus = FormValidation.checkValidation(e.target.value, validation, label)
    if (type === 'file') {
      onChange(e.target.files[0], fieldName, fieldStatus, fieldIndex)
    } else if (type === 'checkbox') {
      onChange(e.target.checked, fieldName, fieldStatus, fieldIndex)
    } else {
      onChange(e.target.value, fieldName, fieldStatus, fieldIndex)
    }
    setMessage(touched ? fieldStatus?.message : '')
  }

  const invalid = touched ? !valid : false

  if (type === 'checkbox') {
    return (
      <>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={checked}
            onChange={(event) => inputChangeHandler(event, name, index)}
            name={name}
            className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
          />
          <span>{label}</span>
        </label>
        <FormErrorMessage message={message} />
      </>
    )
  }

  if (type === 'file') {
    return (
      <>
        <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-600 transition hover:border-brand-400 hover:text-brand-600">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 16V4m0 0L8 8m4-4 4 4M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2" />
          </svg>
          {value?.name || placeholder || 'Choose a file'}
          <input
            type="file"
            className="hidden"
            onChange={(event) => inputChangeHandler(event, name, index)}
            name={name}
            disabled={disabled}
            readOnly={readOnly}
          />
        </label>
        <FormErrorMessage message={message} />
      </>
    )
  }

  return (
    <>
      <input
        className={`${inputStyles} ${invalid ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : ''}`}
        onChange={(event) => inputChangeHandler(event, name, index)}
        type={type ? type : 'text'}
        placeholder={placeholder}
        name={name}
        value={value}
        onMouseLeave={onMouseLeave}
        onBlur={onBlur}
        readOnly={readOnly}
        disabled={disabled}
        style={style}
      />
      <FormErrorMessage message={message} />
    </>
  )
}

export default InputPage
