
import OrdersPageContent from "@/components/orders/orders-page-content";

export const metadata = {
  title: "My Orders | FreshCart",
  description: "Track and manage your FreshCart orders.",
};

export default function AllOrdersPage() {


  return (
    <div className="w-full bg-background min-h-[calc(100vh-200px)]">
      <OrdersPageContent />
    </div>
  );
}
