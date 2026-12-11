import { ShoppingBagIcon } from "lucide-react";
import { PropsWithChildren } from "react";

export default function ProductsLayout({ children }: PropsWithChildren) {
  return (
    <div className="p-4 space-y-4">
      <div className="p-4 flex justify-center items-center gap-3 border border-gray-300">
        <ShoppingBagIcon />
        <h1 className="text-2xl font-bold">Multi Market Product</h1>
      </div>
      <div className="grid place-items-center">{children}</div>
    </div>
  );
}
