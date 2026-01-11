import React from 'react';
import Listing from './components/Listing';
import etsyData from './data/etsy.json';
import { ListingItem } from './interfaces/ListingItem';
import './App.css';

const items: ListingItem[] = etsyData as ListingItem[];

const App: React.FC = () => {
  return (
    <div className="container">
      <Listing items={items} />
    </div>
  );
};

export default App;