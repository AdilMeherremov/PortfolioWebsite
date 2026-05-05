'use client'

import GithubLight from '@/assets/icons/GithubLight.png'
import GithubDark from '@/assets/icons/GithubDark.png'
import LocaleSwitcher from "./LocaleSwitcher"
import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import Image from "next/image"
import Link from "next/link"

function Header() {

    const theme = useTheme()
    const [showThemeIcon, setShowThemeIcon] = useState<boolean>(false)

    useEffect(() => {
        setShowThemeIcon(true)
    })

    function ToggleTheme() {
        if (theme.theme == 'light') {
            theme.setTheme('dark')
        }
        else {
            theme.setTheme('light')
        }
    }
    return (
        <header
            className="sticky flex w-full h-[8vh] top-0 justify-end items-center gap-x-5 px-3 backdrop-blur-2xl z-99999">

            <LocaleSwitcher />

            {showThemeIcon ?
                <button onClick={ToggleTheme} >
                    {theme.theme == 'light' ? <Moon /> : <Sun />}
                </button> : null}
            {showThemeIcon ?
                <Link href={'https://github.com/AdilMeherremov'} >
                    <Image
                        width={38}
                        height={38}
                        alt="GithubIcon"
                        src={theme.theme == 'light' ? GithubLight.src : GithubDark.src} />
                </Link> : null}
        </header>
    )
}

export default Header