import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'


import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import { ApiContextProvider } from './components/context/ApiContext.jsx';
import { CartContextProvider } from './components/context/CartContext.jsx';
import { WishlistContextProvider } from './components/context/WishlistContext.jsx';


createRoot(document.getElementById('root')).render(
    <WishlistContextProvider>
    <CartContextProvider>
   <ApiContextProvider>
       <App />
   </ApiContextProvider>
    </CartContextProvider>
    </WishlistContextProvider>
)
