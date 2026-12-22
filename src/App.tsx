import React from 'react'
import { useSelector } from 'react-redux'
import AppRoutes from './Components/Routes/Routes.component'
import AppLoader from './Components/Shared/Loader/Loader.component'
import Toaster from './Components/Shared/Toaster/Toaster.component'

const App = () => {
  const appCommon = useSelector((state: any) => state.appCommon)

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <AppRoutes />
      {appCommon.loading && <AppLoader />}
      <Toaster message={appCommon.message} type={appCommon.toasterType} />
    </div>
  )
}

export default App
