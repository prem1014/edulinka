
import React, { useEffect, useState } from 'react'
import InputPage from '../Form-Elements/Input'
import MSSelect from '../Form-Elements/DropDown.component'
import MSTextArea from '../Form-Elements/TextArea.component'
import MSDatePicker from '../Form-Elements/DatePicker.component'
import MSButton from '../Form-Elements/Button'
import RMBackButton from '../Form-Elements/BackButton'
import { checkFormValidity } from '../../../Shared/form-validator'
import { getImageFromArrayBuffer } from '../../../Shared/Utils/Utility'
import { useNavigate } from 'react-router-dom'

const SPAN_CLASSES: Record<number, string> = {
  1: 'col-span-12 sm:col-span-1',
  2: 'col-span-12 sm:col-span-2',
  3: 'col-span-12 sm:col-span-3',
  4: 'col-span-12 sm:col-span-4',
  5: 'col-span-12 sm:col-span-5',
  6: 'col-span-12 sm:col-span-6',
  7: 'col-span-12 sm:col-span-7',
  8: 'col-span-12 sm:col-span-8',
  9: 'col-span-12 sm:col-span-9',
  10: 'col-span-12 sm:col-span-10',
  11: 'col-span-12 sm:col-span-11',
  12: 'col-span-12 sm:col-span-12',
}

const toSpanClass = (className: string = '', fallback: number) => {
  const match = className.match(/col-(?:lg-|md-|sm-)?(\d+)/)
  const span = match ? Number(match[1]) : fallback
  return SPAN_CLASSES[span >= 1 && span <= 12 ? span : 12]
}

const MSForm = (props: any) => {
  const { formData, onFormChange, title, subtitle, onFieldChange, onFormSubmit, text, hidden, showBackButton } = props
  const [formState, setFormState] = useState({ ...formData })
  const [formFlatData, setFormFlatData] = useState<any>({})
  const navigate = useNavigate()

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
      alt="Student preview"
      className="mt-3 h-24 w-24 rounded-xl border border-slate-200 object-cover shadow-sm"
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
            {col.data.type === 'file' && col.data.value &&
              getImagePrev(col.data.value)}
          </>
        )
    }
  }

  const cancel = () => {
    navigate('/dashboard')
  }

  return (
    <section className="w-full min-w-0 pb-24">

      {/* Form Heading */}
      {(title || subtitle) && (
        <div className="mb-6">
          {title && (
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
          )}

          {subtitle && (
            <p className="mt-1 text-sm text-slate-500">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <form
        id="edulinka-form"
        name="edulinka-form"
        className="w-full border-0 bg-transparent shadow-none"
      >

        {/* Form Top Accent */}
        <div className="h-1 bg-gradient-to-r from-blue-600 via-indigo-500 to-violet-500" />

        {showBackButton && (
          <div className="border-b border-slate-100 px-5 py-4 sm:px-8">
            <RMBackButton />
          </div>
        )}

        {/* Form Content */}
        <div className="space-y-5 p-5 sm:p-8">

          {formState.data?.map((row: any, rowIndex: number) => (
            <section
              key={row.id || rowIndex}
              className="rounded-xl border border-slate-100 bg-slate-50/60 p-2 sm:p-2"
            >
              <div className="grid grid-cols-12 gap-x-4 gap-y-5">

                {row.items.map((col: any, colIndex: number) => (
                  <div
                    className={toSpanClass(
                      col.data.className,
                      row.items.length
                        ? Math.floor(12 / row.items.length)
                        : 12
                    )}
                    key={col.data.name}
                  >
                    {col.data.label && (
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        {col.data.label}
                        {col.data.validation?.required && (
                          <span className="ml-1 text-rose-500">*</span>
                        )}
                      </label>
                    )}

                    {renderField(col, rowIndex, colIndex)}
                  </div>
                ))}

              </div>
            </section>
          ))}

        </div>

{/* Sticky Form Footer */}
{!hidden && (
  <div
  className="fixed bottom-0 z-40 bg-white border-t border-gray-200
             shadow-[0_-4px_8px_-6px_rgba(0,0,0,0.2)]"
  style={{
    left: "var(--sidebar-width, 0px)",
    width: "calc(100% - var(--sidebar-width, 0px))",
  }}
  >
    <div
      className="
        flex w-full flex-row items-center justify-end
        gap-3 px-4 py-3
        sm:px-6 sm:py-4
        lg:px-8
      "
    >
      <button
        type="button"
        onClick={cancel}
        className="
          min-w-0 flex-1 rounded-lg
          border border-slate-300
          px-4 py-3 text-sm font-semibold
          text-slate-600 transition
          hover:bg-slate-50
          sm:flex-none sm:min-w-28
        "
      >
        Cancel
      </button>

      <button
        type="button"
        onClick={save}
        disabled={!formState.valid}
        className="
          min-w-0 flex-1 rounded-lg
          bg-blue-600 px-4 py-3
          text-sm font-semibold text-white
          transition hover:bg-blue-700
          disabled:cursor-not-allowed disabled:opacity-50
          sm:flex-none sm:min-w-28
        "
      >
        {text || 'Save'}
      </button>
    </div>
  </div>
)}

      </form>
    </section>
  )
}

export default MSForm
