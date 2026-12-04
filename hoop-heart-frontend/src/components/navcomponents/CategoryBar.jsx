import React from "react";
import { useNavigate } from "react-router-dom";

const categories = [
  { name: "Artificial Jewellery", icon: "💎" },
  { name: "Handmade Gifts", icon: "🎁" },
  { name: "Handmade Home Decor", icon: "🏠" },
  { name: "Women's Beauty & Accessories", icon: "💄" },
  { name: "Traditional / Ethnic Collection", icon: "🧿" },
  { name: "Floral Collection", icon: "🌸" },
  { name: "Discount / Special Offer", icon: "🏷️" },
  { name: "Handmade Craft Collection", icon: "🧵" },
  { name: "Valentine's / Love Collection", icon: "💝" },
  { name: "New Arrivals", icon: "✨" },
];

const CategoryBar = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/designs?category=${encodeURIComponent(category)}`);
  };

  return (
    <div className="w-full bg-[#111827] border-y border-[#263653] shadow-sm">
      <div className="w-full px-10">
        <div
          className="flex items-center gap-1 overflow-x-auto whitespace-nowrap py-1.5"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {categories.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => handleCategoryClick(category.name)}
              className="
                flex-shrink-0
                flex
                items-center
                gap-1
                px-2
                py-1.5
                rounded-md
                text-gray-200
                hover:bg-[#263653]
                hover:text-blue-400
                transition-all
                duration-200
                text-[12px]
                font-medium
              "
            >
              <span className="text-sm leading-none">{category.icon}</span>

              <span>{category.name}</span>
            </button>
          ))}
        </div>
      </div>

      <style>
        {`
          div::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </div>
  );
};

export default CategoryBar;
