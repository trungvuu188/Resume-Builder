import * as ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store, persistor } from '@/store';
import { StrictMode } from 'react';
import { PersistGate } from 'redux-persist/integration/react';
import App from './App';
import '@styles/globals.scss';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={<div>Loading...</div>} persistor={persistor}>
        <App />
      </PersistGate>
    </Provider>
  </StrictMode>
);