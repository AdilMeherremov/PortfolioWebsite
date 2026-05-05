'use client'

import ChitchatDesktopSS from '@/assets/ChitchatDesktopSS.png'
import BlogmanDesktopSS from '@/assets/BlogmanDesktopSS.png'
import ChitchatSS from '@/assets/ChitchatSS.png'
import BlogmanSS from '@/assets/BlogmanSS.jpg'
import { useTranslations } from 'next-intl'
import { useEffect, useState } from 'react'
import { LinkIcon } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'

function MyProjectsComponent() {

    const translate = useTranslations('home')
    const [IsLargeScreen, setIsLargeScreen] = useState<boolean>(false)

    useEffect(() => {
        if (screen.width >= 1024) {
            setIsLargeScreen(true)
        }
    }, [])

    return (
        <>
            {IsLargeScreen ?
                <div className='flex flex-col w-full items-center justify-center gap-y-5'>
                    <h1 className='text-2xl'>{translate('MyProjects')}</h1>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 100, y: 0 }}
                        className='flex flex-col w-[50%] justify-center items-center rounded-lg p-3 mb-3 shadow-xl bg-gray-200'>
                        <Link
                            href={'https://github.com/AdilMeherremov/Blogman'}
                            target="_blank"
                            className='flex gap-x-5 m-3 underline dark:text-black'>
                            {translate('ProjBlogman')}
                            <LinkIcon className="size-5" />
                        </Link>
                        <Image
                            width={800}
                            height={800}
                            src={BlogmanDesktopSS.src}
                            alt="Project-Blogman"
                            className='rounded-lg' />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 100, y: 0 }}
                        className='flex flex-col w-[50%] justify-center items-center rounded-lg p-3 shadow-xl bg-gray-200'>
                        <Link
                            href={'https://github.com/AdilMeherremov/ChitChat'}
                            target="_blank"
                            className='flex gap-x-5 m-3 underline dark:text-black'>
                            {translate('ProjChitchat')}
                            <LinkIcon className="size-5" />
                        </Link>
                        <Image
                            width={800}
                            height={800}
                            src={ChitchatDesktopSS.src}
                            alt="Project-Chitchat"
                            className='rounded-lg' />
                    </motion.div>
                </div>
                :
                <div className="flex flex-col w-full items-center gap-y-4">
                    <h1 className="text-2xl">{translate('MyProjects')}</h1>
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 100, y: 0 }}
                        transition={{ delay: .10 }}
                        className="flex flex-col w-[90%] p-3 gap-y-5 mb-5 items-center rounded-2xl bg-gray-200 dark:dark:bg-gray-800">
                        <div className="flex gap-x-4 items-center justify-evenly underline dark:text-white">
                            <Link href={'https://github.com/AdilMeherremov/Blogman'} target="_blank">
                                {translate('ProjBlogman')}
                            </Link>
                            <LinkIcon className="size-6" />
                        </div>

                        <Image
                            width={400}
                            height={400}
                            className="rounded-sm shadow-xl"
                            src={BlogmanSS.src}
                            alt="Blogman" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 100, y: 0 }}
                        transition={{ delay: .10 }}
                        className="flex flex-col w-[90%] p-3 gap-y-5 items-center rounded-2xl bg-gray-200 dark:dark:bg-gray-800">
                        <div className="flex items-center justify-evenly underline dark:text-white">
                            <Link href={'https://github.com/AdilMeherremov/ChitChat'} target="_blank">
                                {translate('ProjChitchat')}
                            </Link>
                            <LinkIcon className="size-8" />
                        </div>

                        <Image
                            width={400}
                            height={400}
                            className="rounded-sm shadow-xl"
                            src={ChitchatSS.src}
                            alt="Blogman" />
                    </motion.div>
                </div>}
        </>

    )
}

export default MyProjectsComponent