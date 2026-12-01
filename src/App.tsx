import React from 'react';
import { StoreProvider } from './context/StoreContext';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FlashDealsSection } from './components/FlashDealsSection';
import { CatalogSection } from './components/CatalogSection';
import { RecentlyViewed } from './components/RecentlyViewed';
import { AboutSection } from './components/AboutSection';
import { EditorialFooter } from './components/EditorialFooter';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';
import { CompareModal } from './components/CompareModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AccountModal } from './components/AccountModal';
import { ToastContainer } from './components/ToastContainer';

export const App: React.FC = () => {
  return (
    <StoreProvider>
      <div className="app-shell">
        <AnnouncementBar />
        <Header />
        <main>
          <HeroSection />
          <FlashDealsSection />
          <CatalogSection />
          <RecentlyViewed />
          <AboutSection />
        </main>
        <EditorialFooter />

        {/* Drawers & Modals */}
        <ProductModal />
        <CartDrawer />
        <WishlistDrawer />
        <SearchModal />
        <CompareModal />
        <CheckoutModal />
        <AccountModal />
        <ToastContainer />
      </div>
    </StoreProvider>
  );
};

export default App;
