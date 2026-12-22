import React, { useEffect, useState } from 'react'
import InputPage from '../Form-Elements/Input'
import MSSelect from '../Form-Elements/DropDown.component'
import MSTextArea from '../Form-Elements/TextArea.component'
import MSDatePicker from '../Form-Elements/DatePicker.component'
import MSButton from '../Form-Elements/Button'
import RMBackButton from '../Form-Elements/BackButton'
import { checkFormValidity } from '../../../Shared/form-validator'
import { getImageFromArrayBuffer } from '../../../Shared/Utils/Utility'

// Literal class maps keep Tailwind's scanner able to generate every variant used.
const SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-12 sm:col-span-1 md:col-span-1',
  2: 'col-span-12 sm:col-span-2 md:col-span-2',
  3: 'col-span-12 sm:col-span-3 md:col-span-3',
  4: 'col-span-12 sm:col-span-4 md:col-span-4',
  5: 'col-span-12 sm:col-span-5 md:col-span-5',
  6: 'col-span-12 sm:col-span-6 md:col-span-6',
  7: 'col-span-12 sm:col-span-7 md:col-span-7',
  8: 'col-span-12 sm:col-span-8 md:col-span-8',
  9: 'col-span-12 sm:col-span-9 md:col-span-9',
  10: 'col-span-12 sm:col-span-10 md:col-span-10',
  11: 'col-span-12 sm:col-span-11 md:col-span-11',
  12: 'col-span-12 sm:col-span-12 md:col-span-12',
}

const toSpanClass = (className: string = '', fallback: number) => {
  const match = className.match(/col-(?:lg-|md-|sm-)?(\d+)/)
  const span = match ? Number(match[1]) : fallback
  return SPAN_CLASSES[span >= 1 && span <= 12 ? span : 12] || SPAN_CLASSES[12]
}

const MSForm = (props: any) => {
  const { formData, onFormChange, title, subtitle, onFieldChange, onFormSubmit, text, hidden, showBackButton } = props
  const [formState, setFormState] = useState({ ...formData })
  const [formFlatData, setFormFlatData] = useState<any>({})

  const inputChangeHandler = (value: any, name: string, fieldStatus: any, rowIndex: number, colIndex: number) => {
    const updatedState: any = { ...formState }
    updatedState.data[rowIndex].items[colIndex].data.value = value
    updatedState.data[rowIndex].items[colIndex].data.valid = fieldStatus.valid
    updatedState.data[rowIndex].items[colIndex].data.touched = true
    updatedState.valid = checkFormValidity(flatFormData(updatedState).nestedData)
    setFormState(updatedState)
    onFieldChange && onFieldChange(name, value, rowIndex, colIndex, flatFormData(updatedState).nestedData)
  }

  const flatFormData = (item: any) => {
    const data: any = {}
    const nestedData: any = {}
    item?.data?.forEach((row: any) => {
      row?.items?.forEach((col: any) => {
        data[col.data.name] = col.data.value
        nestedData[col.data.name] = { ...col.data }
      })
    })
    return { data, nestedData }
  }

  const save = () => {
    onFormSubmit && onFormSubmit(formFlatData)
  }

  const getImagePrev = (src: any) => (
    <img
      src={getImageFromArrayBuffer(src)}
      alt="preview"
      className="mt-2 h-20 w-20 rounded-xl border border-slate-200 object-cover"
    />
  )

  useEffect(() => {
    const { data } = flatFormData(formState)
    setFormFlatData(data)
    onFormChange && onFormChange()
  }, [formState, onFormChange])

  const renderField = (col: any, rowIndex: number, colIndex: number) => {
    const common = {
      name: col.data.name,
      placeholder: col.data.placeholder,
      value: col.data.value,
      valid: col.data.valid,
      validation: col.data.validation,
      touched: col.data.touched,
      label: col.data.label,
      readOnly: col.data.readonly,
      disabled: col.data.disabled,
      onChange: (value: any, name: string, fieldStatus: any) =>
        inputChangeHandler(value, name, fieldStatus, rowIndex, colIndex),
    }
    switch (col.data.type) {
      case 'select':
        return <MSSelect {...common} options={col.data.options} />
      case 'textarea':
        return <MSTextArea {...common} />
      case 'datetime':
        return <MSDatePicker {...common} />
      default:
        return (
          <>
            <InputPage {...common} type={col.data.type} />
            {col.data.type === 'file' && col.data.value && getImagePrev(col.data.value)}
          </>
        )
    }
  }

  return (
    <section className="mx-auto w-full max-w-5xl">
      <div className="mb-6 text-center">
        {title && <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">{title}</h2>}
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>

      <form name="edulinka-form" className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        {showBackButton && <RMBackButton />}
        <div className="space-y-6">
          {formState.data.map((row: any, rowIndex: number) => (
            <div className="grid grid-cols-12 gap-x-5 gap-y-5" key={row.id || rowIndex}>
              {row.items.map((col: any, colIndex: number) => (
                <div
                  className={toSpanClass(col.data.className, row.items.length ? 12 / row.items.length : 12)}
                  key={col.data.name}
                >
                  {col.data.label && (
                    <label className="mb-1.5 block text-sm font-medium text-slate-700">{col.data.label}</label>
                  )}
                  {renderField(col, rowIndex, colIndex)}
                </div>
              ))}
            </div>
          ))}
        </div>

        {!hidden && (
          <div className="mt-8 flex items-center justify-end gap-3 border-t border-slate-100 pt-6">
            {showBackButton && <RMBackButton className="!mb-0" />}
            <MSButton disabled={!formState.valid} text={text ? text : 'Save'} onClick={save} />
          </div>
        )}
      </form>
    </section>
  )
}

export default MSForm
