import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { ToastContainer, toast } from 'react-toastify'
import { apiRequestCompleted } from '../../../store/actions/common/common.actions'

const Toaster = (props: any) => {
  const { message, type } = props
  const dispatch = useDispatch()

  const onClose = () => {
    dispatch(apiRequestCompleted({ message: '', toasterType: '' }))
  }

  const showMessage = () => {
    const config = {
      position: 'top-center' as const,
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      onClose: onClose,
    }
    switch (type) {
      case 'error':
        toast.error(message, config)
        break
      case 'success':
        toast.success(message, config)
        break
      default:
        toast.info(message, config)
        break
    }
  }

  useEffect(() => {
    if (message) showMessage()
  }, [message])

  return <ToastContainer position="top-center" autoClose={5000} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover />
}

export default Toaster
