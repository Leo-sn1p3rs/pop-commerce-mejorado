"use client";

import Link from "next/link";
import Image from "next/image";
import { getCurrencySymbol } from "../../utils/getCurrencySymbol";
import { Product } from "../../../types/Product";
import { useAppDispatch } from "../../store/hooks";
import { addToCart } from "../../store/slices/cartSlice";
import { useLocalization } from "../../context/LocalizationContext";
import { showMiniCart } from "../../utils/MiniCartController";
import { ShoppingCart, Eye } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const effectivePrice = parseFloat(product.SalePrice || product.RegularPrice);
  const isFree = effectivePrice === 0;
  const hasDiscount = parseFloat(product.SalePrice) < parseFloat(product.RegularPrice);
  const currencySymbol = getCurrencySymbol(product.Currency);
  const dispatch = useAppDispatch();
  const { labels } = useLocalization();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    window.scrollTo({ top: 0, behavior: "smooth" });
    showMiniCart();
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden transition-all duration-300 ease-out hover:-translate-y-3 hover:shadow-2xl hover:shadow-primary-500/20 border border-gray-100/50 hover:border-primary-200/50 relative">
      {/* Product Image with Link to Product Page */}
      <Link href={`/product/${product.Slug}`}>
        <div className="w-full overflow-hidden relative">
          <Image
            src={product.FeatureImageURL}
            alt={product.Title}
            width={400}
            height={0}
            className="w-full h-auto object-contain rounded-t-2xl transition-transform duration-500 group-hover:scale-105"
          />
          {/* Badge de descuento */}
          {hasDiscount && (
            <span className="absolute top-3 right-3 bg-gradient-to-r from-red-500 to-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              -{Math.round((1 - parseFloat(product.SalePrice) / parseFloat(product.RegularPrice)) * 100)}%
            </span>
          )}
          {isFree && (
            <span className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-green-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
              GRATIS
            </span>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-display font-bold text-gray-900 truncate">
          <Link href={`/product/${product.Slug}`} className="hover:text-primary-600 transition-colors">
            {product.Title}
          </Link>
        </h3>

        <p className="text-gray-500 text-sm mt-1 line-clamp-2">{product.ShortDescription}</p>

        <div className="mt-3">
          {isFree ? (
            <span className="text-2xl font-extrabold text-green-600">
              Gratis
            </span>
          ) : hasDiscount ? (
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-primary-600">
                {currencySymbol}
                {product.SalePrice}
              </span>
              <span className="text-gray-400 line-through text-sm">
                {currencySymbol}
                {product.RegularPrice}
              </span>
            </div>
          ) : (
            <span className="text-2xl font-extrabold text-gray-900">
              {currencySymbol}
              {product.RegularPrice}
            </span>
          )}
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <div className="flex gap-2">
            <Link href={`/product/${product.Slug}`} className="flex-1">
              <span className="w-full inline-flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-900 text-white px-4 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_4px_0_#1f2937] hover:shadow-[0_2px_0_#1f2937] active:shadow-[0_0px_0_#1f2937] active:translate-y-1">
                <Eye size={16} />
                {labels.viewProduct || "Ver"}
              </span>
            </Link>

            {isFree && product.DownloadURL ? (
              <a
                href={product.DownloadURL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_4px_0_#15803d] hover:shadow-[0_2px_0_#15803d] active:shadow-[0_0px_0_#15803d] active:translate-y-1"
              >
                Descargar
              </a>
            ) : !isFree ? (
              <button
                onClick={handleAddToCart}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200 hover:scale-105 active:scale-95 shadow-[0_4px_0_#4a56e6] hover:shadow-[0_2px_0_#4a56e6] active:shadow-[0_0px_0_#4a56e6] active:translate-y-1"
              >
                <ShoppingCart size={16} />
                {labels.addToCart || "Añadir"}
              </button>
            ) : null}
          </div>

          {product.DemoURL && (
            <a
              href={product.DemoURL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200 hover:scale-[1.02] active:scale-95 shadow-[0_4px_0_#2563eb] hover:shadow-[0_2px_0_#2563eb] active:shadow-[0_0px_0_#2563eb] active:translate-y-1"
            >
              🚀 DEMO
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
