'use client'

import { LinkIcon } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import BlogmanSS from '@/assets/BlogmanSS.jpg'
import FirebaseAuthSS from '@/assets/FirebaseAuthSS.jpg'
import { useEffect, useState } from 'react'
import BlogmanDesktopSS from '@/assets/BlogmanDesktopSS.png'
import FirebaseAuthDesktopSS from '@/assets/FirebaseAuthDesktopSS.png'
import { useTranslations } from 'next-intl'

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
                        <img
                            src={BlogmanDesktopSS.src}
                            alt="Blogman"
                            className='rounded-lg' />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 100, y: 0 }}
                        className='flex flex-col w-[50%] justify-center items-center rounded-lg p-3 shadow-xl bg-gray-200'>
                        <Link
                            href={'https://github.com/AdilMeherremov/Firebase-Authentification-React'}
                            target="_blank"
                            className='flex gap-x-5 m-3 underline dark:text-black'>
                            {translate('ProjFirebase')}
                            <LinkIcon className="size-5" />
                        </Link>
                        <img
                            src={FirebaseAuthDesktopSS.src}
                            alt="Blogman"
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

                        <img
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
                            <Link href={'https://github.com/AdilMeherremov/Firebase-Authentification-React'} target="_blank">
                                {translate('ProjFirebase')}
                            </Link>
                            <LinkIcon className="size-8" />
                        </div>

                        <img
                            className="rounded-sm shadow-xl"
                            src={FirebaseAuthSS.src}
                            alt="Blogman" />
                    </motion.div>
                </div>}
        </>

    )
}

export default MyProjectsComponent