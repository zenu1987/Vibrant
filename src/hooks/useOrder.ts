import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { insforge } from '../lib/insforge';
import { useCartStore } from '../store/useCartStore';
import { useAppContext } from '../lib/AppContext';
import toast from 'react-hot-toast';

export const useOrder = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const { items, clearCart } = useCartStore();
    const { user } = useAppContext();
    const navigate = useNavigate();

    const placeOrder = async (formData: FormData, total: number) => {
        if (items.length === 0) {
            toast.error("Your basket requires items to perform a checkout.");
            return;
        }

        const email = formData.get('email') as string;
        const phone = formData.get('phone') as string;
        const name = formData.get('name') as string;
        const emirate = formData.get('emirate') as string;
        const area = formData.get('area') as string;
        const building = formData.get('building') as string;

        if (!name || !email || !phone || !emirate || !area || !building) {
            toast.error("Please complete all shipping address fields before placing your order.");
            return;
        }

        setIsSubmitting(true);
        try {
            const payload = {
                user_id: user?.id,
                email,
                phone,
                name,
                emirate,
                area,
                building,
                total,
                items,
                status: 'pending'
            };

            const { error } = await insforge.database.from('orders').insert(payload);

            if (error) throw error;

            clearCart();
            toast.success("Order PLACED successfully! Thank you for shopping with RYVA.");
            navigate('/profile');
        } catch (error: any) {
            toast.error(error.message || "Failed to place order. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        placeOrder,
        isSubmitting
    };
};
