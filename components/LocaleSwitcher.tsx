'use client'

import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuRadioItem,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
} from '@/components/ui/dropdown-menu'
import { ChevronDown } from 'lucide-react'
import { usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';

function LocaleSwitcher() {

  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: string) => {
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale });
      router.refresh();
    }
  };

  const currentFlag = locale === 'en' ? 'fi-us' : 'fi-az'

  return (
    <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <div className="flex p-2 rounded-lg gap-x-2 cursor-pointer bg-gray-200 dark:bg-gray-700">
                        <span className={`fi ${currentFlag}`}></span>
                        <ChevronDown className="size-5 text-black dark:text-white" />
                    </div>
                </DropdownMenuTrigger>

                <DropdownMenuContent>
                    <DropdownMenuRadioGroup value={locale} onValueChange={switchLocale}>
                        <DropdownMenuRadioItem value="en">
                            <span className="fi fi-us p-2"></span>
                        </DropdownMenuRadioItem>

                        <DropdownMenuRadioItem value="az">
                            <span className="fi fi-az p-2"></span>
                        </DropdownMenuRadioItem>
                    </DropdownMenuRadioGroup>
                </DropdownMenuContent>
            </DropdownMenu>
  )
}

export default LocaleSwitcher