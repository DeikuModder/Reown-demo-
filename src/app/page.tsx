"use client";

import { baseSepoliaETH } from "@reown/appkit-pay";
import { usePay } from "@reown/appkit-pay/react";
import { useState } from "react";
import { ServiceCard } from "../components/ServiceCard";
import { UserService } from "@/type";

const service: UserService[] = [
  {
    _id: "685ff6de97cdee90c19c7e72",
    title: "Post TGE Business Advisory",
    description:
      "Advisory and navigation of the first formative months of running a newly funded business. Backed by 30+ years of cumulative startup leadership experience.",
    image:
      "https://jrzzuvqbbyxfrhxwzrrp.supabase.co/storage/v1/object/public/publicimage//business-advisory.webp",
    price: "0",
    priceForPartners: "0",
    currency: "USD",
    category: "advisory-services",
    tags: ["business", "startup", "advisory", "launch"],
    ownerdata: {
      id: "684ef4da7ae9e967171c8c07",
      partner_id: "rwa-inc",
      username: "RWA Inc",
      website: "www.rwa.inc",
      avatar:
        "https://jrzzuvqbbyxfrhxwzrrp.supabase.co/storage/v1/object/public/publicimage//rwalogo.svg",
    },
    status: "active",
    sales_history: [],
    reviews: 1,
    stars: 4,
    perUnit: false,
    plans: [
      {
        title: "Basic",
        description: "Initial advisory for the early months post-TGE.",
        price: 1,
        priceForPartners: 1700,
        features: [
          "Initial review of launch strategy",
          "Early operational guidance",
        ],
      },
      {
        title: "Standard",
        description: "Comprehensive advisory and ongoing support post-TGE.",
        price: 5000,
        priceForPartners: 4700,
        features: [
          "30+ years of startup leadership experience",
          "Guidance for early-stage growth and operational setup",
          "Post-TGE strategic advisory",
        ],
      },
    ],
    FAQs: [],
  },
];

export default function Home() {
  const [status, setStatus] = useState("");
  const { open, isPending } = usePay({
    onSuccess: () => setStatus("Payment successful!"),
    onError: (err) => {
      console.error("Payment Error:", err);
      setStatus(`Payment failed: ${err || "Unknown error"}`);
    },
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const rwaincToken = {
    network: "eip155:11155111",
    asset: "0xe2b1dc2d4a3b4e59fdf0c47b71a7a86391a8b35a", // Replace this
    metadata: {
      name: "RWAINC Token",
      symbol: "RWAINC",
      decimals: 18,
    },
  };

  const handlePay = async () => {
    setStatus("Opening payment modal...");
    try {
      await open({
        recipient: "0x332c6A8bcd0C407CF01570aBFeAd840948e01893",
        amount: 0.001,
        paymentAsset: baseSepoliaETH, // we can replace it with rwainc token
      });
    } catch (e) {
      console.error("Open failed:", e);
      setStatus("Payment modal failed to open.");
    }
  };

  return (
    <div className="flex items-center justify-center flex-col">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex flex-col items-center">
          <ServiceCard service={service[0]} />
          <button
            onClick={handlePay}
            disabled={isPending}
            className="flex items-center justify-center w-full rounded-b-[12px] font-semibold cursor-pointer px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {isPending ? "Processing..." : "Pay with Crypto"}
          </button>
        </div>
      </div>

      <p>{status}</p>
    </div>
  );
}
