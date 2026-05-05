'use client'

import MyProjectsComponent from "@/components/MyProjectsComponent"
import TypescriptIcon from '@/assets/icons/TypescriptIcon.png'
import TailwindIcon from '@/assets/icons/TailwindcssIcon.png'
import NextLogoLight from '@/assets/icons/NextLogoLight.png'
import NextLogoDark from '@/assets/icons/NextLogoDark.png'
import PostgresIcon from '@/assets/icons/PostgresIcon.png'
import WhatsappIcon from '@/assets/icons/WhatsappIcon.png'
import GithubLight from '@/assets/icons/GithubLight.png'
import HeroComponent from "@/components/HeroComponent"
import GithubDark from '@/assets/icons/GithubDark.png'
import VsCodeIcon from '@/assets/icons/VsCodeIcon.png'
import ReactIcon from '@/assets/icons/ReactIcon.png'
import { Spinner } from "@/components/ui/spinner"
import GitIcon from '@/assets/icons/GitIcon.png'
import { useEffect, useState } from "react"
import { useTranslations } from 'next-intl'
import { useTheme } from "next-themes"
import { motion } from 'motion/react'
import Image from "next/image"
import Link from "next/link"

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

      <HeroComponent /> {/* HERO SECTION */}

      {/* SLOGAN SECTION START */}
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
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:bg-gray-900">
          <h1 className="text-xl dark:text-white">Frontend</h1>
          <div className="flex w-full justify-evenly p-3">
            <Image
              width={48}
              height={48}
              alt="ReactIcon"
              src={ReactIcon.src}
            />

            <Image
              width={48}
              height={48}
              alt="TailwindcssIcon"
              src={TailwindIcon.src}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:dark:bg-gray-900">
          <h1 className="text-xl dark:text-white">Backend</h1>
          <div className="flex w-full justify-evenly p-3">
            <Image
              width={48}
              height={48}
              alt="NextJsIcon"
              src={theme.theme == 'light' ? NextLogoLight.src : NextLogoDark.src} />

            <Image
              width={48}
              height={48}
              alt="PostgresSqlIcon"
              src={PostgresIcon.src}
            />

            <Image
              width={48}
              height={48}
              alt="TypescriptIcon"
              src={TypescriptIcon.src}
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 100, y: 0 }}
          transition={{ delay: .10 }}
          className="flex flex-col w-[85%] items-center rounded-2xl p-2 bg-gray-200 dark:dark:bg-gray-900">
          <h1 className="text-xl dark:text-white">{translation('TechTools')}</h1>
          <div className="flex w-full justify-evenly p-3">
            <Image
              width={48}
              height={48}
              alt="GithubIcon"
              src={theme.theme == 'light' ? GithubLight.src : GithubDark.src} />

            <Image
              width={48}
              height={48}
              alt="GitIcon"
              src={GitIcon.src}
            />

            <Image
              width={48}
              height={48}
              alt="VsCodeIcon"
              src={VsCodeIcon.src}
            />
          </div>
        </motion.div>
      </div>
      {/* MY TECH STACK SECTION END */}

      <MyProjectsComponent /> {/* MY PROJECTS SECTION */}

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
              <Image
                width={48}
                height={48}
                alt="WhatsappIcon"
                src={WhatsappIcon.src}
              />
            </Link>
          </motion.div>
        </div>
      </section>
      {/* CONTACT ME SECTION END */}
    </main>
  )
}

export default Homepage