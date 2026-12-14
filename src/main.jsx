import { StrictMode } from 'react'
import PropTypes from 'prop-types'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Products from './components/products.jsx';
import Login from './components/login.jsx';
import {Cart} from './components/cart.jsx';
import Details from './components/details.jsx';
import './styles/homeStyle.css';
import './styles/headerStyle.css';
import './styles/productsStyle.css';
import './styles/detailsStyle.css';
import './styles/cartStyle.css'
import './styles/loginStyle.css';
import './styles/footerStyle.css';
import { CartProvider } from './components/CartContext';
import Header from './components/header';
import Footer from './components/footer';

// Every route uses the same navigation and footer.
function Layout({ children }) { return <><Header />{children}<Footer /></>; }
Layout.propTypes = { children: PropTypes.node.isRequired };



const router=createBrowserRouter([
  {
    path:'/',
    element:<Layout><App/></Layout>
  },
  {
    path:'/products',
    element:<Layout><Products/></Layout>
  },
  {
    path:'/login',
    element:<Layout><Login/></Layout>
  },
  {
    path:'/cart',
    element:<Layout><Cart/></Layout>
  },
  {
    path:'/details',
    element:<Layout><Details/></Layout>
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Keep the provider above the router so cart state is shared across pages. */}
    <CartProvider><RouterProvider router={router}/></CartProvider>
  </StrictMode>,
)


