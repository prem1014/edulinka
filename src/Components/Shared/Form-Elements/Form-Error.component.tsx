import React from 'react'

const FormErrorMessage = (props: any) => {
  const { message, style } = props
  if (!message) return null
  return (
    <p className="mt-1.5 text-xs font-medium text-rose-600" style={style}>
      {message}
    </p>
  )
}

export default FormErrorMessage
