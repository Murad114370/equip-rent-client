import type { Metadata } from "next";
import { getSessionOrRedirect } from "@/lib/session";
import PaymentSuccess from "@/components/payment/PaymentSuccess";

export const metadata: Metadata = {
  title: "Payment Successful | EquipRent",
};

const PaymentSuccessPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) => {
  await getSessionOrRedirect();
  const { session_id } = await searchParams;

  return (
    <section className="bg-white py-12 sm:py-16 dark:bg-[#0B0F17]">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <PaymentSuccess sessionId={session_id} />
      </div>
    </section>
  );
};

export default PaymentSuccessPage;