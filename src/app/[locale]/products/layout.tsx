import { PropsWithChildren } from "react";

export default function ProductsLayout({ children }: PropsWithChildren) {
  return (
    <div className="flex flex-col items-center p-4 gap-4">
      <div className="py-5 border border-gray-300 self-stretch">
        <h1 className="text-2xl font-bold text-center">Multi Market Product</h1>
      </div>
      {children}
    </div>
  );
}
