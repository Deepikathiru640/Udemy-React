import ReactDOM from 'react-dom/client';
import './style.css';

import Navbar from './component/Navbar';
import Category from './component/category';
import Sale from './component/sale';
import Recommended from './component/recom';
import Footer from './component/footer';
import Topics from './component/topic';
import Popular from './component/popular';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
 <div>
  <Navbar></Navbar>
  <Category></Category>
  <Sale></Sale>
  <Recommended></Recommended>
  <Topics></Topics>
  <Popular></Popular>
  <Footer></Footer>
 </div>
);

