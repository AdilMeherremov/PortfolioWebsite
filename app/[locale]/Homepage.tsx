'use client'

import Link from "next/link"
import GithubLight from '@/assets/GithubLight.png'
import GithubDark from '@/assets/GithubDark.png'
import NextLogoLight from '@/assets/NextLogoLight.png'
import NextLogoDark from '@/assets/NextLogoDark.png'
import { motion } from 'motion/react'
import { useTheme } from "next-themes"
import HeroComponent from "@/components/HeroComponent"
import MyProjectsComponent from "@/components/MyProjectsComponent"
import { useEffect, useState } from "react"
import { Spinner } from "@/components/ui/spinner"
import { useTranslations } from 'next-intl';

function Homepage() {

  const theme = useTheme()
  const translation = useTranslations('home')
  const [loading, setLoading] = useState<boolean>(true)

  useEffect(() => {
    setLoading(false)
  })

  if (loading) {
    return (
      <main className="flex w-full h-[92vh] items-center justify-center">
        <Spinner className="size-10" />
      </main>
    )
  }
  return (
    <main className="flex flex-col w-full h-[92vh] mt-5 items-center gap-y-20">

      <HeroComponent />

      {/* SLOGAN  START */}
      <motion.small
        initial={{ opacity: 0 }}
        animate={{ opacity: 100 }}
        className="w-[80%] text-lg md:text-xl text-center italic">
        {translation('Slogan')}
      </motion.small>
      {/* SLOGAN SECTION END */}

      {/* MY TECH STACK SECTION START */}
      <div className="flex flex-col w-full md:w-[70%] lg:w-[60%] items-center gap-y-5">
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 100 }}
          className="text-2xl">{translation('TechStack')}</motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:bg-gray-800">
          <h1 className="text-xl dark:text-white">Frontend</h1>
          <div className="flex w-full justify-evenly p-3">
            <img
              src="https://img.icons8.com/
              external-tal-revivo-color-tal-revivo/
              48/
              external-react-a-javascript-library-for-building-user-interfaces-logo-color-tal-revivo.png"/>

            <img
              src="https://img.icons8.com/color/48/tailwindcss.png" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:dark:bg-gray-800">
          <h1 className="text-xl dark:text-white">Backend</h1>
          <div className="flex w-full justify-evenly p-3">
            <img
              src={theme.theme == 'light' ? NextLogoLight.src : NextLogoDark.src} />

            <img
              src="https://img.icons8.com/color/48/postgreesql.png" />

            <img
              className="rounded-sm"
              src="https://img.icons8.com/
              external-tal-revivo-color-tal-revivo/
              48/
              external-typescript-an-open-source-programming-language-developed-and-maintained-by-microsoft-logo-color-tal-revivo.png"/>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:dark:bg-gray-800">
          <h1 className="text-xl dark:text-white">{translation('TechTools')}</h1>
          <div className="flex w-full justify-evenly p-3">
            <img
              src={theme.theme == 'light' ? GithubLight.src : GithubDark.src} />

            <img
              src="https://img.icons8.com/color/48/git.png" />

            <img
              src="https://img.icons8.com/color/48/visual-studio-code-2019.png" />
          </div>
        </motion.div>
      </div>
      {/* MY TECH STACK SECTION END */}

      <MyProjectsComponent />

      {/* ABOUT ME SECTION START */}
      <div className="flex flex-col w-full lg:w-[50%] items-center p-5 gap-y-5">
        <h1 className="text-2xl">{translation('AboutMeTitle')}</h1>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="text-center">
          {translation('AboutMeContext')}
        </motion.p>
      </div>
      {/* ABOUT ME SECTION START END */}

      {/* CONTACT ME SECTION START */}
      <section id="contactMe">
        <div className="flex flex-col w-full items-center text-center px-5 gap-y-5">
          <h1 className="text-2xl">{translation('HaveAProjectInMind')}</h1>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 100, y: 0 }}
            transition={{ delay: .10 }}
            className="flex w-full justify-center p-3 gap-x-5">
            <Link href={'https://wa.me/9940503374032'} target="_blank">
              <img
                src="https://img.icons8.com/color/48/whatsapp--v2.png" />
            </Link>
          </motion.div>
        </div>
      </section>
      {/* CONTACT ME SECTION END */}
    </main>
  )
}

export default Homepage