'use client'

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import GithubDark from '@/assets/GithubDark.png'
import GithubLight from '@/assets/GithubLight.png'
import { useEffect, useState } from "react"
import LocaleSwitcher from "./LocaleSwitcher"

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
            
            <LocaleSwitcher/>

            {showThemeIcon ?
                <button onClick={ToggleTheme} >
                    {theme.theme == 'light' ? <Moon /> : <Sun />}
                </button> : null}
            {showThemeIcon ?
                <Link href={'https://github.com/AdilMeherremov'} >
                    <img width="38" src={theme.theme == 'light' ? GithubLight.src : GithubDark.src} />
                </Link> : null}
        </header>
    )
}

export default Header