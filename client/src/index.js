import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Registor from './Registor';
import Login from './Login';
import RouterPage from './RouterPage';
import { BrowserRouter } from 'react-router-dom';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

    <BrowserRouter>
     <RouterPage/>
    </BrowserRouter>
   

   
    
);

