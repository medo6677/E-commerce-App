import CheckoutPageContent from '@/components/checkout/checkout-page-content';
import React from 'react'


export const metadata = {
    title: "Checkout",
    description: "Complete your FreshCart order securely with cash on delivery or online payment.",
};

export default async function CheckoutPage() {


    // Checkout page layout
    return (
        <div className="w-full bg-background min-h-[calc(100vh-200px)]">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
                <CheckoutPageContent />
            </div>
        </div>
    );
}
