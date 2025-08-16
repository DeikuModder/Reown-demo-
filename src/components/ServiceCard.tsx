"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { UserService } from "@/type";
import { categoriesLabelValues } from "@/categories";

interface ServiceCardProps {
  service: UserService;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  const [showToast, setShowToast] = useState({ content: "", flag: false });
  const router = useRouter();

  useEffect(() => {
    if (showToast.flag) {
      const timer = setTimeout(
        () => setShowToast({ content: "", flag: false }),
        2000
      );

      return () => clearTimeout(timer);
    }
  }, [showToast.flag]);

  // Desktop version with original framer-motion animations
  return (
    <article
      className={`bg-white rounded-t-[12px] md:h-[100%] shadow-sm overflow-hidden`}
    >
      <div
        className="relative overflow-hidden cursor-pointer z-0"
        onClick={() => router.push(`/discover/${service._id}`)}
      >
        <div>
          {/**TODO: Adjust aspect ratio to match images correctly */}
          <Image
            src={service.image}
            alt={service.title}
            className="w-full h-[180px] aspect-[7/5]"
            width={400}
            height={180}
            priority={false}
          />
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

        {/* Logo */}
        {service.ownerdata.avatar && (
          <div className="absolute top-3 left-3 bg-white opacity-40 hover:opacity-100 transition-opacity rounded px-2 py-1">
            <Image
              src={service.ownerdata.avatar}
              alt="Company logo"
              className="h-4 object-contain"
              width={40}
              height={16}
              priority={false}
            />
          </div>
        )}
      </div>

      <div
        className="p-4 cursor-pointer z-0"
        onClick={() => router.push(`/discover/${service._id}`)}
      >
        <div className="flex items-start justify-between mb-2">
          <p className="text-blue-600 text-sm font-semibold">{service.title}</p>
          <div className="flex items-center">
            <span className="text-[#0058FF] mr-1">★</span>
            <span className="text-gray-900 text-sm font-medium">
              {service.stars}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-2">
          <span className="text-gray-900 text-lg font-semibold">
            $
            {parseFloat(service.price) <= 0 &&
            service.plans &&
            service.plans.length > 0
              ? `${service.plans[0].price}-${
                  service.plans[service.plans.length - 1].price
                }`
              : service.price}
          </span>
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
            {(() => {
              const found = categoriesLabelValues.find(
                (cat) => cat.value === service.category
              );
              return found ? found.label : service.category;
            })()}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {service.description}
        </p>

        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{service.ownerdata.username}</span>
          <span>{service.ownerdata.website}</span>
        </div>
      </div>
    </article>
  );
};
