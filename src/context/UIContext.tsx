'use client';

import React, { createContext, useContext, useState } from 'react';
import { Product, ProductCategory } from '../types/product';
import { Recipe } from '../types/recipe';

interface UIContextType {
  isSiteLoaded: boolean;
  setIsSiteLoaded: (loaded: boolean) => void;

  selectedProduct: Product | null;
  openProductModal: (product: Product) => void;
  closeProductModal: () => void;

  selectedRecipe: Recipe | null;
  openRecipeModal: (recipe: Recipe) => void;
  closeRecipeModal: () => void;

  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;

  isWholesaleOpen: boolean;
  setIsWholesaleOpen: (open: boolean) => void;

  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;

  activeCategory: ProductCategory;
  setActiveCategory: (cat: ProductCategory) => void;

  scrollToSection: (id: string) => void;
}

const UIContext = createContext<UIContextType | undefined>(undefined);

export const UIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isSiteLoaded, setIsSiteLoaded] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWholesaleOpen, setIsWholesaleOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');

  const openProductModal = (product: Product) => {
    setSelectedProduct(product);
  };

  const closeProductModal = () => {
    setSelectedProduct(null);
  };

  const openRecipeModal = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeRecipeModal = () => {
    setSelectedRecipe(null);
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <UIContext.Provider
      value={{
        isSiteLoaded,
        setIsSiteLoaded,
        selectedProduct,
        openProductModal,
        closeProductModal,
        selectedRecipe,
        openRecipeModal,
        closeRecipeModal,
        isSearchOpen,
        setIsSearchOpen,
        isWholesaleOpen,
        setIsWholesaleOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        activeCategory,
        setActiveCategory,
        scrollToSection,
      }}
    >
      {children}
    </UIContext.Provider>
  );
};

export const useUI = () => {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUI must be used within a UIProvider');
  }
  return context;
};
