import React, { useState } from 'react'
import FormErrorMessage from './Form-Error.component'
import * as FormValidation from '../../../Shared/form-validator'
import { inputStyles } from './Input'

const MSSelect = (props: any) => {
  const { value, options, onChange, disabled, name, validation, touched, index, label, placeholder } = props

  const [message, setMessage] = useState('')

  const inputChangeHandler = (e: any, fieldName: string, fieldIndex: number | undefined) => {
    const fieldStatus = FormValidation.checkValidation(e.target.value, validation, label)
    onChange(e.target.value, fieldName, fieldStatus, fieldIndex)
    setMessage(touched ? fieldStatus?.message : '')
  }

  return (
    <>
      <div className="relative">
        <select
          value={value ?? ''}
          onChange={(event) => inputChangeHandler(event, name, index)}
          className={`${inputStyles} appearance-none pr-9`}
          disabled={options?.length === 0 || !options || disabled}
          name={name}
        >
          <option value="">{placeholder ? placeholder : label ? label : '-- Select --'}</option>
          {options?.map((opts: any) => (
            <option value={opts.id} key={opts.id}>
              {opts.name}
            </option>
          ))}
        </select>
        <svg
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
        </svg>
      </div>
      <FormErrorMessage message={message} />
    </>
  )
}

export default MSSelect
