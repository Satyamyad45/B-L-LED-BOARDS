import { useState } from 'react';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { CustomizerStudio } from './components/CustomizerStudio';
import { DeliverySection } from './components/DeliverySection';
import { ExampleBoardsSection } from './components/ExampleBoardsSection';
import { Footer } from './components/Footer';
import { FullPreviewModal } from './components/FullPreviewModal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MaterialsSection } from './components/MaterialsSection';
import {
  DEFAULT_PLATE_CONFIG,
  DELIVERY_TIERS,
  calculatePlatePrice,
} from './data/catalog';
import { CartItem, ExampleBoard, PlateConfig } from './types/signage';

export default function App() {
  const [config, setConfig] = useState<PlateConfig>(DEFAULT_PLATE_CONFIG);
  const [bagItems, setBagItems] = useState<CartItem[]>([]);
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<string>(
    DELIVERY_TIERS[0].id
  );
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleUpdateConfig = (patch: Partial<PlateConfig>) => {
    setConfig((prev) => ({ ...prev, ...patch }));
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_PLATE_CONFIG);
  };

  const scrollToStudio = () => {
    const el = document.getElementById('studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddCustomPlateToBag = () => {
    const pricing = calculatePlatePrice(config);
    const label = config.primaryText.trim() || 'Custom LED Plate';
    const newItem: CartItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      config: { ...config },
      quantity: 1,
      unitPriceInr: pricing.totalInr,
      label,
    };
    setBagItems((prev) => [...prev, newItem]);
  };

  const handleLoadExamplePreset = (preset: PlateConfig) => {
    setConfig({ ...preset });
    scrollToStudio();
  };

  const handleQuickAddExample = (board: ExampleBoard) => {
    const pricing = calculatePlatePrice(board.presetConfig);
    const newItem: CartItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      config: { ...board.presetConfig },
      quantity: 1,
      unitPriceInr: pricing.totalInr,
      label: board.title,
    };
    setBagItems((prev) => [...prev, newItem]);
    setIsBagOpen(true);
  };

  const handleSelectMaterialFromShowcase = (materialId: string) => {
    setConfig((prev) => ({ ...prev, materialId }));
    scrollToStudio();
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F3EFE6] text-[#171717]">
      <Header bagCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main>
        <HeroSection />

        <CustomizerStudio
          config={config}
          onUpdateConfig={handleUpdateConfig}
          onResetConfig={handleResetConfig}
          onOpenFullPreview={() => setIsPreviewOpen(true)}
          onAddToBag={handleAddCustomPlateToBag}
        />

        <ExampleBoardsSection
          onLoadPreset={handleLoadExamplePreset}
          onQuickAddPreset={handleQuickAddExample}
        />

        <MaterialsSection
          selectedMaterialId={config.materialId}
          onSelectMaterial={handleSelectMaterialFromShowcase}
        />

        <DeliverySection
          selectedDeliveryId={selectedDeliveryId}
          onSelectDelivery={setSelectedDeliveryId}
          onOpenBag={() => setIsBagOpen(true)}
        />
      </main>

      <Footer />

      <FullPreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        config={config}
        onUpdateConfig={handleUpdateConfig}
        onAddToBag={() => {
          handleAddCustomPlateToBag();
          setIsBagOpen(true);
        }}
      />

      <CartCheckoutDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={bagItems}
        selectedDeliveryId={selectedDeliveryId}
        onSelectDelivery={setSelectedDeliveryId}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />
    </div>
  );
}
