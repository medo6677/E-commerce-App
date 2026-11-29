"use client"

import React, { useContext, useEffect, useState } from "react"
import Link from "next/link"
import { ArrowLeft, SquareText } from "lucide-react"
import { StorePageHeader } from "../common/store-page-header"
import { CartContext } from "@/context/cartItemsContext"
import { OrderSummary } from "../cart/order-summary"
import { getLoggedUserCart } from "@/app/actions/cart.actions"
import type { CartTypeI } from "@/types/cart/cart.type"
import { PaymentMethodSection } from "./payment-method-section"
import { ShippingAddressSection } from "./shipping-address-section"
import { CheckoutSkeleton } from "./checkout-skeleton"
import type { PaymentMethod } from "./payment-option"
import { useForm } from "react-hook-form"
import {
    shippingAddressSchema,
    type ShippingAddressValues,
} from "@/lib/schemas/checkout.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { cashPayment, onlinePayment } from "@/app/actions/checkout.action"
import { useRouter } from "next/navigation"
import { sileo } from "sileo"

type CheckoutResponse = {
    status?: string
    message?: string
    session?: { url?: string }
}

export default function CheckoutPageContent() {
    // Cart, payment, and form state
    const { numOfCartItems } = useContext(CartContext)!
    const [userCart, setUserCart] = useState<CartTypeI | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [cartError, setCartError] = useState<string | null>(null)
    const [paymentMethod, setPaymentMethod] =
        useState<PaymentMethod>("cash-on-delivery")
    const { handleCartItemsCount } = useContext(CartContext)!;
    const router = useRouter()

    const { control, handleSubmit, reset, formState: { isSubmitting } } = useForm<ShippingAddressValues>({
        defaultValues: {
            details: "",
            city: "",
            phone: ""

        }, resolver: zodResolver(shippingAddressSchema),
        mode: "onChange"
    })

    // Load cart for checkout
    async function getUserCartData() {
        try {
            const response = await getLoggedUserCart()
            if (response?.status === "success" && response.cartId && response.data) {
                setUserCart(response)
            } else {
                setCartError(
                    response?.message ?? "Unable to load your cart. Please try again.",
                )
            }
        } catch {
            setCartError("Unable to load your cart. Please try again.")
        }
        finally {
            setIsLoading(false)
        }
    }



    useEffect(() => { getUserCartData() }, [])

    const breadcrumbs = [
        { label: "Home", href: "/" },
        { label: "Cart", href: "/cart" },
        { label: "Checkout" },
    ]

    if (isLoading) {
        return <CheckoutSkeleton />
    }

    if (cartError || !userCart?.cartId || !userCart.data) {
        return (
            <>
                <StorePageHeader
                    breadcrumbs={breadcrumbs}
                    icon={SquareText}
                    title="Complete Your Order"
                    description="Review your items and complete your purchase"
                />
                <div className="mt-6 rounded-xl border border-slate-100 bg-white p-8 text-center shadow-sm">
                    <h2 className="text-lg font-semibold text-foreground">
                        Checkout is unavailable
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground">
                        {cartError ??
                            "Please sign in and add items to your cart before checking out."}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href="/cart"
                            className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            Back to Cart
                        </Link>
                        <Link
                            href="/login"
                            className="inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </>
        )
    }




    // Submit selected payment method
    async function handelUserCheckout(values: ShippingAddressValues) {
        const cartId = userCart?.cartId
        if (!cartId) {
            sileo.error({
                title: "Checkout Unavailable",
                description: "Your cart could not be loaded. Please try again.",
            })
            return
        }

        if (paymentMethod === "pay-online") {
            try {
                const response: CheckoutResponse = await onlinePayment(cartId, values)
                const checkoutUrl = response?.session?.url

                if (response?.status !== "success" || !checkoutUrl) {
                    sileo.error({
                        title: "Payment Failed",
                        description:
                            response?.message ??
                            "Could not start online payment. Please try again.",
                    })
                    return
                }

                if (!/^https?:\/\//i.test(checkoutUrl)) {
                    sileo.error({
                        title: "Payment Failed",
                        description: "The payment provider returned an invalid link.",
                    })
                    return
                }

                sileo.success({
                    title: "Redirecting to Payment",
                    description: "You will be redirected to complete your payment.",
                })
                window.location.assign(checkoutUrl)
            } catch {
                sileo.error({
                    title: "Payment Failed",
                    description: "Could not start online payment. Please try again.",
                })
            }
            return
        }

        try {
            const response: CheckoutResponse = await cashPayment(cartId, values)
            if (response?.status !== "success") {
                sileo.error({
                    title: "Order Failed",
                    description:
                        response?.message ??
                        "Could not place your order. Please try again.",
                })
                return
            }

            await handleCartItemsCount()
            sileo.success({
                title: "Order Placed",
                description: response.message ?? "Your order has been placed successfully.",
            })
            router.push("/allorders")
        } catch {
            sileo.error({
                title: "Order Failed",
                description: "Could not place your order. Please try again.",
            })
        }
    }
    return (
        <>
            <StorePageHeader
                breadcrumbs={breadcrumbs}
                icon={SquareText}
                title="Complete Your Order"
                count={numOfCartItems}
                description="Review your items and complete your purchase"
            />

            <div className="mt-5 flex justify-end">
                <Link
                    href="/cart"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/80"
                >
                    <ArrowLeft className="size-4" />
                    Back to Cart
                </Link>
            </div>

            <div className="mt-4 grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                {/* Shipping and payment form */}
                <form id="checkout-form" className="space-y-6 lg:col-span-8" onSubmit={handleSubmit(handelUserCheckout)}>
                    <ShippingAddressSection control={control} reset={reset} />
                    <PaymentMethodSection
                        paymentMethod={paymentMethod}
                        onPaymentMethodChange={setPaymentMethod}
                    />
                </form>


                {/* Checkout order summary */}
                <div className="lg:sticky lg:top-24 lg:col-span-4">
                    <OrderSummary
                        itemCount={numOfCartItems}
                        subtotal={userCart.data.totalCartPrice}
                        shipping={0}
                        isCheckout={true}
                        userCart={userCart}
                        isSubmitting={isSubmitting}
                    />
                </div>

            </div>
        </>
    )
}
