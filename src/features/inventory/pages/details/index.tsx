import React, { useState } from 'react';
import { ProductDetailCard } from './components/ProductDetailCard';
import InventoryLogs from './components/InventoryLogs';
import Icon from '@/components/base/Icon';
import { 
  ProductInventoryData, 

  DetailField,
  ActionButton
} from './components/inventoryDetails';
import { dummyProductInventoryData } from '@/features/inventory/utils/dummyData';
import { getStockBadge } from '@/features/inventory/utils/getStockStatus';

const ProductInventoryDetailPage: React.FC = () => {
  const [productData] = useState<ProductInventoryData>(dummyProductInventoryData);
  const [currentPage, setCurrentPage] = useState(1);

  const detailFields: DetailField[] = [
    {
      label: "Color",
      value: productData.color.name,
      icon: productData.color.hex ? (
        <div 
          className="w-5 h-5 rounded-full border border-base-content/20"
          style={{ backgroundColor: productData.color.hex }}
        />
      ) : (
        <Icon name="Palette" size={20} />
      )
    },
    {
      label: "Quantity in Stock",
      value: productData.quantityInStock,
      icon: <Icon name="Package" size={20} />,
      badge: getStockBadge(productData.quantityInStock)
    },
    {
      label: "Expiry Date",
      value: productData.expiryDate,
      icon: <Icon name="Calendar" size={20} />
    },
    {
      label: "Location",
      value: productData.location,
      icon: <Icon name="MapPin" size={20} />
    },
    {
      label: "Country Origin",
      value: productData.countryOrigin,
      icon: <Icon name="Globe" size={20} />
    }
  ];

  const actionButtons: ActionButton[] = [
    {
      label: "Request New Stock",
      onClick: () => console.log("Request new stock"),
      variant: "filled",
      color: "primary",
      icon: "Plus" as any
    },
    {
      label: "Transfer",
      onClick: () => console.log("Transfer"),
      variant: "outline",
      color: "secondary",
      icon: "ArrowRight" as any
    }
  ];

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    console.log("Fetching page:", page);
  };




  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      <ProductDetailCard
        sku={productData.sku}
        title={productData.title}
        image={productData.image}
        fields={detailFields}
        actions={actionButtons}
        fieldsPerRow={2}
      />

      <InventoryLogs
        data={productData.logs}
        meta={productData.logsMeta}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default ProductInventoryDetailPage;