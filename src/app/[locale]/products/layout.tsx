import ChangeLanguage from "@/components/change-language";
import { ShoppingBagIcon } from "lucide-react";

export default async function ProductsLayout({
  children,
}: LayoutProps<"/[locale]/products">) {
  return (
    <div className="p-4 space-y-4">
      <div className="p-4 flex justify-center items-center gap-3 border border-gray-300">
        <ShoppingBagIcon />
        <h1 className="text-2xl font-bold">Multi Market Product</h1>
        {/* <ChangeLanguage /> */}
      </div>
      <div className="grid place-items-center">{children}</div>
    </div>
  );
}
