"use client";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between p-4 bg-gray-800 text-white mb-12">
      <span className="text-lg font-semibold">Reown Wallet Demo App</span>
      <appkit-button label="Connect Wallet" size="sm" />
    </nav>
  );
}
