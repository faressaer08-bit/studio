"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Upload, CheckCircle, Smartphone, Building, Wallet, Star } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useToast } from "@/hooks/use-toast"
import type { Game, AuthData, Plan } from '@/lib/types';
import PlanCard from './plan-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const baridimobLogo = PlaceHolderImages.find(p => p.id === 'baridimob-logo');
const ccpLogo = PlaceHolderImages.find(p => p.id === 'ccp-logo');
const usdtLogo = PlaceHolderImages.find(p => p.id === 'usdt-logo');

const paymentMethods = [
    { id: 'baridimob', name: 'BaridiMob', icon: Smartphone, logo: baridimobLogo?.imageUrl || '', color: 'from-green-500 to-green-600' },
    { id: 'ccp', name: 'CCP', icon: Building, logo: ccpLogo?.imageUrl || '', color: 'from-yellow-500 to-yellow-600' },
    { id: 'usdt', name: 'USDT', icon: Wallet, logo: usdtLogo?.imageUrl || '', color: 'from-blue-500 to-blue-600' }
];

type PaymentMethod = 'baridimob' | 'ccp' | 'usdt' | '';

export default function PaymentView({ game, authData }: { game: Game; authData: AuthData }) {
    const [selectedPlan, setSelectedPlan] = useState<Plan>('');
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<PaymentMethod>('');
    const [paymentProof, setPaymentProof] = useState<File | null>(null);
    const [paymentProofPreview, setPaymentProofPreview] = useState<string>('');
    const { toast } = useToast();

    const handlePaymentProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setPaymentProof(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setPaymentProofPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePayment = () => {
        if (selectedPlan && selectedPaymentMethod && paymentProof) {
            toast({
                title: "تم إرسال طلبك بنجاح!",
                description: "سيتم التواصل معك قريباً.",
                variant: "default",
            });
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.5 }}
            className="min-h-screen py-20 px-4"
        >
            <div className="max-w-4xl mx-auto">
                <h2 className="text-5xl font-bold text-primary text-center mb-12">اختر الخطة</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                   <PlanCard 
                        plan="1hour"
                        title="ساعة واحدة"
                        priceDZD="9,000"
                        priceUSDT="35"
                        selectedPlan={selectedPlan}
                        onSelect={setSelectedPlan}
                        game={game}
                        authData={authData}
                    />
                     <PlanCard 
                        plan="2hours"
                        title="ساعتان"
                        priceDZD="17,500"
                        priceUSDT="70"
                        selectedPlan={selectedPlan}
                        onSelect={setSelectedPlan}
                        isPopular
                        game={game}
                        authData={authData}
                    />
                </div>

                <Card className="rounded-3xl shadow-2xl mb-8">
                    <CardContent className="p-8">
                        <h3 className="text-3xl font-bold text-primary text-center mb-8">طريقة الدفع</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            {paymentMethods.map((method) => (
                                <motion.div key={method.id} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                        onClick={() => setSelectedPaymentMethod(method.id as PaymentMethod)}
                                        className={`p-6 rounded-2xl h-auto w-full flex-col gap-2 transition-all ${selectedPaymentMethod === method.id
                                            ? `bg-gradient-to-br ${method.color} text-white shadow-xl ring-4 ring-offset-2 ring-primary/50`
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                            }`}
                                    >
                                        <div className="h-16 w-full flex items-center justify-center">
                                            {method.logo && <Image src={method.logo} alt={`${method.name} logo`} width={100} height={64} className="object-contain" />}
                                        </div>
                                        <div className="text-xl font-bold">{method.name}</div>
                                    </Button>
                                </motion.div>
                            ))}
                        </div>

                        {selectedPaymentMethod && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-gradient-to-br from-blue-50 to-accent/30 rounded-2xl p-6 border-2 border-primary/30"
                            >
                                <h4 className="text-2xl font-bold text-primary text-center mb-4">معلومات الدفع</h4>

                                {selectedPaymentMethod === 'baridimob' && (
                                     <div className="space-y-3 text-center">
                                     <div className="bg-white rounded-xl p-4 shadow-md">
                                       <div className="text-gray-600 text-sm font-semibold mb-1">RIP BaridiMob:</div>
                                       <div className="text-blue-600 text-xl font-bold font-mono select-all">00799999002484455871</div>
                                     </div>
                                     <div className="bg-white rounded-xl p-4 shadow-md">
                                       <div className="text-gray-600 text-sm font-semibold mb-1">الاسم:</div>
                                       <div className="text-gray-800 text-lg font-bold">Saheb Wardia</div>
                                     </div>
                                   </div>
                                )}
                                {selectedPaymentMethod === 'ccp' && (
                                    <div className="space-y-3 text-center">
                                    <div className="bg-white rounded-xl p-4 shadow-md">
                                        <div className="text-gray-600 text-sm font-semibold mb-1">رقم CCP:</div>
                                        <div className="text-yellow-600 text-xl font-bold font-mono select-all">0024844558</div>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 shadow-md">
                                        <div className="text-gray-600 text-sm font-semibold mb-1">المفتاح:</div>
                                        <div className="text-yellow-600 text-xl font-bold font-mono select-all">71</div>
                                    </div>
                                    <div className="bg-white rounded-xl p-4 shadow-md">
                                        <div className="text-gray-600 text-sm font-semibold mb-1">الاسم:</div>
                                        <div className="text-gray-800 text-lg font-bold">Saheb Wardia</div>
                                    </div>
                                    </div>
                                )}
                                {selectedPaymentMethod === 'usdt' && (
                                    <div className="space-y-3 text-center">
                                    <div className="bg-white rounded-xl p-4 shadow-md">
                                      <div className="text-gray-600 text-sm font-semibold mb-1">USDT Address (TRC20):</div>
                                      <div className="text-blue-600 text-sm font-bold font-mono break-all select-all">سيتم إرسال العنوان بعد التأكيد</div>
                                    </div>
                                    <div className="bg-yellow-50 border-2 border-yellow-400 rounded-xl p-4">
                                      <p className="text-yellow-800 text-sm font-semibold">⚠️ يرجى الانتظار للحصول على عنوان USDT الصحيح</p>
                                    </div>
                                  </div>
                                )}
                            </motion.div>
                        )}
                    </CardContent>
                </Card>

                {selectedPaymentMethod && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Card className="rounded-3xl shadow-2xl p-8 mb-8">
                            <h3 className="text-2xl font-bold text-primary text-center mb-6">إثبات الدفع</h3>
                            <div className="border-2 border-dashed border-primary/40 rounded-2xl p-8 text-center">
                                <input type="file" accept="image/*" onChange={handlePaymentProofUpload} className="hidden" id="payment-proof" />
                                <label htmlFor="payment-proof" className="cursor-pointer flex flex-col items-center">
                                    {paymentProofPreview ? (
                                        <div className="mb-4">
                                            <img src={paymentProofPreview} alt="Payment Proof" className="max-w-full max-h-64 rounded-xl shadow-lg" />
                                            <div className="mt-4 flex items-center justify-center gap-2 text-green-600 font-bold">
                                                <CheckCircle className="w-6 h-6" />
                                                تم رفع الصورة بنجاح
                                            </div>
                                        </div>
                                    ) : (
                                        <div>
                                            <Upload className="w-16 h-16 text-primary/70 mb-4 mx-auto" />
                                            <p className="text-xl font-bold text-gray-700 mb-2">اضغط لرفع صورة إثبات الدفع</p>
                                            <p className="text-gray-500">PNG, JPG أو JPEG</p>
                                        </div>
                                    )}
                                </label>
                            </div>
                        </Card>
                    </motion.div>
                )}

                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                        onClick={handlePayment}
                        disabled={!selectedPlan || !selectedPaymentMethod || !paymentProof}
                        className="w-full py-6 rounded-2xl font-bold text-2xl h-auto shadow-xl bg-gradient-to-r from-primary to-blue-800"
                    >
                        <CreditCard className="w-8 h-8 ml-3" />
                        إرسال الطلب
                    </Button>
                </motion.div>

                <Card className="mt-8 text-center shadow-lg rounded-2xl">
                    <CardContent className="p-6">
                        <p className="text-lg mb-2"><span className="font-bold text-primary">اللعبة:</span> {game === 'crash' ? 'كراش 🚀' : 'تفاح الحظ 🍎'}</p>
                        <p className="text-lg mb-2"><span className="font-bold text-primary">الكازينو:</span> {authData.casino}</p>
                        <p className="text-lg"><span className="font-bold text-primary">معرف الكازينو:</span> {authData.casinoId}</p>
                    </CardContent>
                </Card>
            </div>
        </motion.div>
    );
}
