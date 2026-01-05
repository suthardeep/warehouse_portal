import React, { useState } from 'react';
import { Table } from '@/components/table/Table';
import { ColumnDef } from '@/components/table/table.types';
import { ConfirmShipmentModal, CancelProductModal, TransferProductModal } from '../../components/modals';

// Dummy Data Types
interface Product {
  id: string;
  orderId: string;
  productName: string;
  productCode: string;
  productImage: string;
  category: string;
  location: string;
  expiryDate: string;
  quantity: number;
  vendor: string;
  origin: string;
}

// Dummy Data
const DUMMY_CUSTOMER = {
  name: "Darmesh Mehta",
  mobile: "+91 9**********",
  address: "TCS Ltd, 13th Floor, B-Square 2, Iscon-Ambali Road, Vikramnagar, Ahmedabad, Gujarat 380054.",
  initials: "DM"
};

const DUMMY_PRODUCTS: Product[] = [
  {
    id: "1",
    orderId: "238474",
    productName: "OnePlus 7Pro",
    productCode: "NK-BS-M-US10-BL",
    productImage: "/images/product-placeholder.png",
    category: "Electronics",
    location: "Ahmedabad",
    expiryDate: "Mar 25, 2025",
    quantity: 5,
    vendor: "Ollie",
    origin: "France"
  },
  {
    id: "2",
    orderId: "659854",
    productName: "Magic Mouse",
    productCode: "NK-BS-M-US10-BL",
    productImage: "/images/product-placeholder.png",
    category: "Electronics",
    location: "Chandlodiya",
    expiryDate: "Mar 20, 2025",
    quantity: 2,
    vendor: "Max",
    origin: "Poland"
  },
  {
    id: "3",
    orderId: "854763",
    productName: "Wooden Chair",
    productCode: "NK-BS-M-US11-BL",
    productImage: "/images/product-placeholder.png",
    category: "Home Decor",
    location: "Gota",
    expiryDate: "Mar 15, 2025",
    quantity: 1,
    vendor: "Traci",
    origin: "Thailand"
  },
  {
    id: "4",
    orderId: "652354",
    productName: "Air Jordan",
    productCode: "NK-BS-M-US12-BL",
    productImage: "/images/product-placeholder.png",
    category: "Shoes",
    location: "Ahmedabad",
    expiryDate: "Mar 10, 2025",
    quantity: 8,
    vendor: "Darren",
    origin: "Spain"
  },
  {
    id: "5",
    orderId: "652354",
    productName: "Air Jordan",
    productCode: "NK-BS-M-US12-BL",
    productImage: "/images/product-placeholder.png",
    category: "Shoes",
    location: "Ahmedabad",
    expiryDate: "Mar 10, 2025",
    quantity: 8,
    vendor: "Darren",
    origin: "Spain"
  }
];

interface OrderDetailsProps {
  orderId?: string;
}

const OrderDetails: React.FC<OrderDetailsProps> = ({ orderId }) => {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [confirmShipmentModalOpen, setConfirmShipmentModalOpen] = useState(false);
  const [cancelProductModalOpen, setCancelProductModalOpen] = useState(false);
  const [transferProductModalOpen, setTransferProductModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalType, setModalType] = useState<'confirmed' | 'remaining'>('confirmed');

  const DUMMY_ORDER_INFO = {
    orderId: orderId || "123456",
    totalProducts: 5,
    receivedOn: "Mar 25, 2025, 13:15",
    payment: "5,500 INR",
    paymentMethod: "COD"
  };

  // Separate products into confirmed and remaining based on selection
  const confirmedProducts = DUMMY_PRODUCTS.filter(product => selectedRows.has(product.id));
  const remainingProducts = DUMMY_PRODUCTS.filter(product => !selectedRows.has(product.id));

  // Handler functions
  const handleConfirmShipment = (type: 'confirmed' | 'remaining') => {
    setModalType(type);
    setConfirmShipmentModalOpen(true);
  };

  const handleCancelProduct = (product: Product) => {
    setSelectedProduct(product);
    setCancelProductModalOpen(true);
  };

  const handleTransferProduct = (product: Product) => {
    setSelectedProduct(product);
    setTransferProductModalOpen(true);
  };

  const handleConfirmShipmentSubmit = (products: Product[]) => {
    console.log('Confirming shipment for products:', products);
    // Handle shipment confirmation logic here
  };

  const handleCancelProductSubmit = (productId: string, reason: string, details: string) => {
    console.log('Cancelling product:', { productId, reason, details });
    // Handle product cancellation logic here
  };

  const handleTransferProductSubmit = (productId: string, reason: string, details: string) => {
    console.log('Transferring product:', { productId, reason, details });
    // Handle product transfer logic here
  };

  // Define columns for products table
  const columns: ColumnDef<Product>[] = [
    {
      key: "orderId",
      header: "ORDER ID",
      cellType: "text",
      render: (row) => (
        <span className="font-normal text-sm text-primary-600">{row.orderId}</span>
      ),
    },
    {
      key: "product",
      header: "PRODUCT",
      cellType: "custom",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-sm overflow-hidden bg-base-200">
            <img
              src={row.productImage}
              alt={row.productName}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.src = "/images/product-placeholder.png";
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="font-normal text-sm text-base-content">{row.productName}</span>
            <span className="font-normal text-xs text-body-content/60">{row.productCode}</span>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "CATEGORY",
      cellType: "text",
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.category}</span>
      ),
    },
    {
      key: "location",
      header: "LOCATION",
      cellType: "text",
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.location}</span>
      ),
    },
    {
      key: "expiryDate",
      header: "EXPIRY DATE",
      cellType: "text",
      sortable: true,
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.expiryDate}</span>
      ),
    },
    {
      key: "quantity",
      header: "QTY",
      cellType: "text",
      align: "center",
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.quantity}</span>
      ),
    },
    {
      key: "vendor",
      header: "VENDOR",
      cellType: "text",
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.vendor}</span>
      ),
    },
    {
      key: "origin",
      header: "ORIGIN",
      cellType: "text",
      render: (row) => (
        <span className="font-normal text-sm text-body-content">{row.origin}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-6 flex items-start justify-between">
          {/* Customer Info */}
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-lg bg-base-200 flex items-center justify-center">
              <span className="text-lg font-semibold text-base-content">
                {DUMMY_CUSTOMER.initials}
              </span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-xl font-semibold text-base-content">
                {DUMMY_CUSTOMER.name}
              </h1>
              <p className="text-sm text-body-content">{DUMMY_CUSTOMER.mobile}</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-start gap-3 max-w-md">
            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center flex-shrink-0 mt-1">
              <svg
                className="w-5 h-5 text-primary-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <p className="text-sm text-body-content leading-relaxed">
              {DUMMY_CUSTOMER.address}
            </p>
          </div>
        </div>
      </div>

      {/* Order Info Cards */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="p-4 border-b border-body-content/20">
          <h2 className="text-base font-semibold text-base-content">Order Info.</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-4 gap-6">
            {/* Order ID */}
            <div className="space-y-2">
              <div className="text-xl font-semibold text-base-content">
                {DUMMY_ORDER_INFO.orderId}
              </div>
              <div className="text-sm text-body-content">Order ID</div>
            </div>

            {/* Total Products */}
            <div className="space-y-2">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-100">
                <span className="text-base font-semibold text-primary-600">
                  {DUMMY_ORDER_INFO.totalProducts}
                </span>
              </div>
              <div className="text-sm text-body-content">Total Products</div>
            </div>

            {/* Received On */}
            <div className="space-y-2">
              <div className="text-base font-normal text-base-content">
                {DUMMY_ORDER_INFO.receivedOn}
              </div>
              <div className="text-sm text-body-content">Received On</div>
            </div>

            {/* Payment */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold text-base-content">
                  {DUMMY_ORDER_INFO.payment}
                </span>
                <span className="px-2 py-1 rounded text-xs font-medium bg-success-100 text-success-700">
                  {DUMMY_ORDER_INFO.paymentMethod}
                </span>
              </div>
              <div className="text-sm text-body-content">Payment</div>
            </div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div>
        <Table<Product>
          title="Products"
          data={DUMMY_PRODUCTS}
          columns={columns}
          selectable
          selectedRows={selectedRows}
          onSelectionChange={(set) => setSelectedRows(new Set(set as Set<string>))}
          rowKey="id"
          hoverable
          actions={[
            {
              label: "Ready to Ship",
              variant: "filled",
              onClick: () => handleConfirmShipment('confirmed'),
              disabled: selectedRows.size === 0
            },
          ]}
          footerActions={[
            {
              label: "Cancel",
              variant: "ghost",
              onClick: () => console.log("Cancel clicked"),
            },
            {
              label: "Confirm",
              variant: "filled",
              onClick: () => handleConfirmShipment('confirmed'),
              disabled: selectedRows.size === 0
            },
          ]}
          rowActions={[
            {
              label: "View",
              icon: "Eye",
              onClick: (row) => console.log("View", row),
            },
            {
              label: "Cancel",
              icon: "X",
              onClick: (row) => handleCancelProduct(row),
            },
            {
              label: "Transfer",
              icon: "ArrowRight",
              onClick: (row) => handleTransferProduct(row),
            },
          ]}
        />
      </div>

      {/* Modals */}
      <ConfirmShipmentModal
        isOpen={confirmShipmentModalOpen}
        onClose={() => setConfirmShipmentModalOpen(false)}
        orderId={DUMMY_ORDER_INFO.orderId}
        confirmedProducts={confirmedProducts}
        remainingProducts={remainingProducts}
        onConfirm={handleConfirmShipmentSubmit}
        type={modalType}
      />

      {selectedProduct && (
        <>
          <CancelProductModal
            isOpen={cancelProductModalOpen}
            onClose={() => {
              setCancelProductModalOpen(false);
              setSelectedProduct(null);
            }}
            product={selectedProduct}
            onCancel={handleCancelProductSubmit}
          />

          <TransferProductModal
            isOpen={transferProductModalOpen}
            onClose={() => {
              setTransferProductModalOpen(false);
              setSelectedProduct(null);
            }}
            product={selectedProduct}
            onTransfer={handleTransferProductSubmit}
          />
        </>
      )}
    </div>
  );
};

export default OrderDetails;