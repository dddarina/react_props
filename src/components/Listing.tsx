import React from 'react';
import { ListingProps } from '../interfaces/ListingProps';

const Listing: React.FC<ListingProps> = ({ items = [] }) => {
  const truncateTitle = (title?: string): string => {
    if (!title || typeof title !== 'string') {
      return 'No title available';
    }
    return title.length > 50 ? title.substring(0, 50) + '…' : title;
  };

  const formatPrice = (currency?: string, price?: string): string => {
    if (!currency || !price) {
      return 'Price not available';
    }
    
    switch (currency) {
      case 'USD':
        return `$${price}`;
      case 'EUR':
        return `€${price}`;
      case 'GBP':
        return `£${price}`;
      default:
        return `${currency} ${price}`;
    }
  };

  const getStockLevel = (quantity?: number): string => {
    if (quantity === undefined || quantity === null) {
      return 'stock-unknown';
    }
    
    if (quantity <= 10) return 'stock-low';
    if (quantity <= 20) return 'stock-medium';
    return 'stock-high';
  };

  const validItems = items.filter(item => 
    item && item.listing_id && item.title
  );

  return (
    <div className="product-grid">
      {validItems.map((item) => (
        <div key={item.listing_id} className="product-card">
          <a 
            href={item.url || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="product-link"
          >
            {item.MainImage?.url_570xN && (
              <img
                src={item.MainImage.url_570xN}
                alt={truncateTitle(item.title)}
                className="product-image"
                loading="lazy"
              />
            )}
            <div className="product-info">
              <h3 className="product-title">{truncateTitle(item.title)}</h3>
              <div className="price-container">
                <div className="product-price">
                  {formatPrice(item.currency_code, item.price)}
                </div>
                <span className={`stock-badge ${getStockLevel(item.quantity)}`}>
                  {item.quantity ?? 0} left
                </span>
              </div>
            </div>
          </a>
        </div>
      ))}
    </div>
  );
};

export default Listing;