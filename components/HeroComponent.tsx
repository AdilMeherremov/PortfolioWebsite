'use client'

import { motion } from 'motion/react'
import {
    Button
} from '@/components/ui/button'
import {
    Avatar,
    AvatarFallback,
    AvatarImage
} from '@/components/ui/avatar'
import ProfilePic from '@/assets/PortfolioSeklim.jpg'
import Link from 'next/link'
import { ArrowBigDown } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTranslations } from 'next-intl'

function HeroComponent() {

    const translation = useTranslations('hero')
    const [IsLargeScreen, setIsLargeScreen] = useState<boolean>(false)

    useEffect(() => {
        if (screen.width >= 1024) {
            setIsLargeScreen(true)
        }
    }, [])

    return (
        <>
            {IsLargeScreen ?
                <div className='flex w-full xl:w-[75%] justify-evenly items-center'>
                    <Avatar className="size-80">
                        <AvatarImage src={ProfilePic.src} />
                        <AvatarFallback>A</AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col w-[50%] items-center gap-y-3'>
                        <motion.small
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 100 }}
                            transition={{ delay: .05 }}
                            className="text-xl">{translation('title')}</motion.small>
                        <motion.h1
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 100 }}
                            transition={{ delay: .10 }}
                            className="text-3xl">Adil Maharramov</motion.h1>
                        <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 100 }}
                            transition={{ delay: .15 }}
                            className="h-px w-[55%] bg-black dark:bg-white" />
                        <motion.small
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 100 }}
                            transition={{ delay: .20 }}
                            className="text-2xl">Fullstack Web Developer</motion.small>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 100 }}
                            className="flex w-[90%] mt-5 justify-evenly">
                            <Link
                                href={'/PortfolioCV.pdf'}
                                download={'AdilMaharramovCV'}
                                className='cursor-pointer'>
                                <Button className="p-5 bg-gray-200 text-black dark:bg-white">
                                    {translation('DownloadCV')} <ArrowBigDown />
                                </Button>
                            </Link>

                            <Link
                                href={'#contactMe'}
                                className='cursor-pointer'>
                                <Button
                                    className="p-5 bg-gray-200 text-black dark:bg-white">
                                    {translation('ContactMe')}
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>
                :
                <div className="flex flex-col w-full sm:w-[70%] md:w-[60%] items-center gap-y-2">
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                    >
                        <Avatar className="size-60 mb-5">
                            <AvatarImage src={ProfilePic.src} />
                            <AvatarFallback>A</AvatarFallback>
                        </Avatar>
                    </motion.span>
                    <motion.small
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                        transition={{ delay: .05 }}
                        className="text-lg">{translation('title')}</motion.small>
                    <motion.h1
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                        transition={{ delay: .10 }}
                        className="text-2xl">Adil Maharramov</motion.h1>
                    <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                        transition={{ delay: .15 }}
                        className="h-px w-[65%] bg-black dark:bg-white" />
                    <motion.small
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                        transition={{ delay: .20 }}
                        className="text-xl">Fullstack Web Developer</motion.small>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 100 }}
                        className="flex w-[90%] mt-5 justify-between">
                        <Link
                            href={'/PortfolioCV.pdf'}
                            download={'AdilMaharramovCV'}
                            className='cursor-pointer'>
                            <Button className="p-4.5 bg-gray-200 text-black">
                                {translation('DownloadCV')} <ArrowBigDown />
                            </Button>
                        </Link>

                        <Link
                            href={'#contactMe'}
                            className='cursor-pointer'>
                            <Button className="p-4.5 bg-gray-200 text-black">
                                {translation('ContactMe')}
                            </Button>
                        </Link>
                    </motion.div>
                </div>
            }
        </>

    )
}

export default HeroComponent