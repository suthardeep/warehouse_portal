import React from 'react';
import { Input } from '@/components/base/Input';
import { Button } from '@/components/base/Button';
import { Icon } from '@/components/base/Icon';
import Switch from '@/components/base/Switch';
import type { ShipmentBox } from '../types/shipment';

interface ShipmentDataFormProps {
  boxes: ShipmentBox[];
  onBoxChange: (boxId: string, field: keyof ShipmentBox, value: string | boolean | number) => void;
  onAddBox: () => void;
  onRemoveBox: (boxId: string) => void;
  errors?: Record<string, any>;
}

const ShipmentDataForm: React.FC<ShipmentDataFormProps> = ({
  boxes,
  onBoxChange,
  onAddBox,
  onRemoveBox,
  errors,
}) => {
  const handleNumberChange = (boxId: string, field: keyof ShipmentBox, value: string) => {
    const numValue = parseFloat(value) || 0;
    onBoxChange(boxId, field, numValue);
  };

  return (
    <div>
      <h3 className="text-base font-medium text-base-content mb-4">Shipment Data</h3>
      
      <div className={`space-y-4 ${boxes.length > 2 ? 'max-h-[600px] overflow-y-auto pr-2' : ''}`}>
        {boxes.map((box, index) => (
          <div key={box.id} className="bg-base-1 rounded-xl ">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-base-content">Box {index + 1}</h4>
              {boxes.length > 1 && (
                <button
                  onClick={() => onRemoveBox(box.id)}
                  className="p-1 hover:bg-base-2 rounded transition-colors"
                >
                  <Icon name="X" size={16} className="text-body-content" />
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <Input
                label="Height (cm)"
                type="number"
                value={box.height.toString()}
                onChange={(e) => handleNumberChange(box.id, 'height', e.target.value)}
                leftElement={<Icon name="Height" size={16} className="text-body-content" />}
                placeholder="26"
                error={errors?.[`boxes.${index}.height`]}
              />
              <Input
                label="Width (cm)"
                type="number"
                value={box.width.toString()}
                onChange={(e) => handleNumberChange(box.id, 'width', e.target.value)}
                leftElement={<Icon name="Width" size={16} className="text-body-content" />}
                placeholder="12"
                error={errors?.[`boxes.${index}.width`]}
              />
              <Input
                label="Length (cm)"
                type="number"
                value={box.length.toString()}
                onChange={(e) => handleNumberChange(box.id, 'length', e.target.value)}
                leftElement={<Icon name="Ruler" size={16} className="text-body-content" />}
                placeholder="87"
                error={errors?.[`boxes.${index}.length`]}
              />
              <Input
                label="Weight (kg)"
                type="number"
                value={box.weight.toString()}
                onChange={(e) => handleNumberChange(box.id, 'weight', e.target.value)}
                leftElement={<Icon name="Weight" size={16} className="text-body-content" />}
                placeholder="67"
                error={errors?.[`boxes.${index}.weight`]}
              />
            </div>

            <Switch
              label="Is this a fragile product?"
              checked={box.isFragile}
              onCheckedChange={(checked) => onBoxChange(box.id, 'isFragile', checked)}
              labelPosition="right"
              required={true}
            />
          </div>
        ))}

        <div className="flex justify-end">
          <Button
            variant="outline"
            onClick={onAddBox}
            startIcon="Plus"
            color="neutral"
            size='md'
          >
            Add Box
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ShipmentDataForm;