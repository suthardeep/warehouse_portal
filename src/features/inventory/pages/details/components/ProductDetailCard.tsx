import React, { useState } from "react";
import { cn } from "@/utils/helpers";
import { Button } from "@/components/base/Button";
import { IconName } from "@/components/base/Icon";
import { ProductDetailCardProps } from "./inventoryDetails";
import { RequestStockModal } from "./RequestStockModal";

export const ProductDetailCard: React.FC<ProductDetailCardProps> = ({
  sku,
  title,
  image,
  fields,
  actions = [],
  className,
  imageClassName,
}) => {
  const [isRequestStockModalOpen, setIsRequestStockModalOpen] = useState(false);

  const handleRequestStock = (quantity: number) => {
    console.log(`Requested ${quantity} units for ${sku}`);
    setIsRequestStockModalOpen(false);
  };

  const hasRequestStockAction = actions.some(action => 
    action.label === "Request Stock" || action.label?.toLowerCase().includes("request")
  );

  return (
    <>
      <div className={cn("flex flex-col lg:flex-row gap-6 bg-white p-6 items-stretch rounded-lg", className)}>
        <div className={cn(
          "bg-base-2 rounded-lg flex items-center justify-center overflow-hidden flex-shrink-0 w-full lg:w-1/2 min-h-[200px] sm:min-h-[300px] lg:min-h-[400px]",
          imageClassName
        )}>
          <img
            src={image}
            alt={title}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex flex-col flex-1 min-w-0">
          <div className="space-y-1 mb-4 sm:mb-6">
            {sku && (
              <p className="text-xs sm:text-sm text-body-content font-medium">{sku}</p>
            )}
            <h1 className="text-xl sm:text-2xl font-semibold text-base-content break-words">{title}</h1>
          </div>

          <div className="rounded-lg border border-base-content/20 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {fields[0] && (
                <div className="p-3 sm:p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    {fields[0].value}
                    <span className="text-base-content font-medium text-sm sm:text-base">
                      {fields[0].icon}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-body-content">
                    {fields[0].label}
                  </p>
                </div>
              )}

              {fields[1] && (
                <div className="p-3 sm:p-4 space-y-1 sm:border-t-0 sm:border-l border-base-content/20">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-base-content font-medium text-sm sm:text-base">
                      {fields[1].value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-body-content">
                    {fields[1].label}
                  </p>
                </div>
              )}
            </div>

            {fields[2] && (
              <div className="p-3 sm:p-4 space-y-1 ">
                <div className="flex items-center gap-2">
                  <span className="text-base-content font-medium text-sm sm:text-base">
                    {fields[2].value}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-body-content uppercase tracking-wide">
                  {fields[2].label}
                </p>
              </div>
            )}
          </div>

          <div className="rounded-lg border border-base-content/20 mb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2">
              {fields[3] && (
                <div className="p-3 sm:p-4 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-base-content font-medium text-sm sm:text-base">
                      {fields[3].value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-body-content">
                    {fields[3].label}
                  </p>
                </div>
              )}

              {fields[4] && (
                <div className="p-3 sm:p-4 space-y-1 border-t sm:border-t-0 sm:border-l border-base-content/20">
                  <div className="flex items-center gap-2">
                    <span className="text-base-content font-medium text-sm sm:text-base">
                      {fields[4].value}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-body-content">
                    {fields[4].label}
                  </p>
                </div>
              )}
            </div>
          </div>

          {actions.length > 0 && (
            <div className="flex flex-wrap gap-3 justify-end mt-auto pt-4">
              {actions.map((action, index) => (
                <Button
                  key={index}
                  onClick={() => {
                    const isRequestStock = action.label === "Request Stock" || 
                                          action.label?.toLowerCase().includes("request");
                    
                    if (isRequestStock) {
                      setIsRequestStockModalOpen(true);
                    } else {
                      action.onClick?.();
                    }
                  }}
                  variant={action.variant || "filled"}
                  color={"primary"}
                  size="md"
                  startIcon={action.icon as any}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasRequestStockAction && (
        <RequestStockModal
          isOpen={isRequestStockModalOpen}
          onClose={() => setIsRequestStockModalOpen(false)}
          onSubmit={handleRequestStock}
          productTitle={title}
          productSku={sku || ""}
          productImage={image || ""}
        />
      )}
    </>
  );
};