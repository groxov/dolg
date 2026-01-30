import { useState, createContext, useContext } from "react";
import { HomePage } from "./components/HomePage";
import { MenuPage } from "./components/MenuPage";
import { ContactPage } from "./components/ContactPage";
import { AboutPage } from "./components/AboutPage";
import { BlogsPage } from "./components/BlogsPage";
import { BlogsTwoColumnsPage } from "./components/BlogsTwoColumnsPage";
import { BlogSidebarPage } from "./components/BlogSidebarPage";

export type Page =
  | "home"
  | "menu"
  | "blogs"
  | "blogs-two-columns"
  | "blogs-sidebar"
  | "about"
  | "contact";

interface NavigationContextType {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const NavigationContext = createContext<NavigationContextType | null>(null);

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo }}>
      {currentPage === "home" && <HomePage />}
      {currentPage === "menu" && <MenuPage />}
      {currentPage === "blogs" && <BlogsPage />}
      {currentPage === "blogs-two-columns" && <BlogsTwoColumnsPage />}
      {currentPage === "blogs-sidebar" && <BlogSidebarPage />}
      {currentPage === "about" && <AboutPage />}
      {currentPage === "contact" && <ContactPage />}
    </NavigationContext.Provider>
  );
}