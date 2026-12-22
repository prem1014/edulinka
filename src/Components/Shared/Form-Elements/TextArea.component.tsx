import React, { useState } from 'react'
import FormErrorMessage from './Form-Error.component'
import * as FormValidation from '../../../Shared/form-validator'

const MSTextArea = (props: any) => {
  const {
    onChange, touched, valid, placeholder, name, value,
    onMouseLeave, onBlur, readOnly, disabled, index, validation, label,
  } = props

  const [message, setMessage] = useState('')

  const inputChangeHandler = (e: any, fieldName: string, fieldIndex: number | undefined) => {
    const fieldStatus = FormValidation.checkValidation(e.target.value, validation, label)
    onChange(e.target.value, fieldName, fieldStatus, fieldIndex)
    setMessage(touched ? fieldStatus?.message : '')
  }

  const invalid = touched ? !valid : false

  return (
    <>
      <textarea
        className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-800 shadow-xs outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 disabled:bg-slate-100 disabled:text-slate-400 ${
          invalid ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : 'border-slate-300'
        }`}
        onChange={(event) => inputChangeHandler(event, name, index)}
        placeholder={placeholder}
        name={name}
        value={value}
        onMouseLeave={onMouseLeave}
        onBlur={onBlur}
        readOnly={readOnly}
        disabled={disabled}
        rows={4}
      />
      <FormErrorMessage message={message} />
    </>
  )
}

export default MSTextArea
