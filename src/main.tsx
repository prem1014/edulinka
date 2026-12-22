import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import appStore from './store/store'
import ApiConfig from './Services/api.config'
import 'react-toastify/dist/ReactToastify.css'
import './index.css'
import App from './App'

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(
  <React.StrictMode>
    <Provider store={appStore}>
      <App />
    </Provider>
  </React.StrictMode>,
)

ApiConfig.init(appStore)
