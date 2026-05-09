import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import Header from './components/Header';

function App() {
  return (
    <Provider store={store}>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 flex-grow">
          <Suspense fallback={
            <div className="text-center mt-20 text-sm font-serif text-charcoal/50 tracking-widest uppercase animate-pulse">
              Entering ShoppyGlobe...
            </div>
          }>
            <Outlet />
          </Suspense>
        </main>
      </div>
    </Provider>
  );
}

export default App;