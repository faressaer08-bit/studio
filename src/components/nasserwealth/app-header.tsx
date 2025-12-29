
"use client";

import Image from 'next/image';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';


export default function AppHeader({ onReset, onGameChange }: { onReset: () => void; onGameChange: () => void; }) {
  return (
    <header className="p-4 flex justify-between items-center">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <Menu className="w-8 h-8" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem onClick={onGameChange}>
                   تغيير اللعبة
                </DropdownMenuItem>
                <DropdownMenuItem onClick={onReset}>
                    تسجيل الخروج
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>

        <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
             <Image src="https://i.postimg.cc/gjCsyq9G/photo_2025_11_28_21_43_52.jpg" alt="Nasserusdt Logo" width={64} height={64} style={{objectFit: 'contain'}} />
        </div>
    </header>
  );
}
