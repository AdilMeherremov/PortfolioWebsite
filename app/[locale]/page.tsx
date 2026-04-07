import { setRequestLocale } from "next-intl/server";
import Homepage from "./Homepage";
import { use } from 'react'

export default function Page({
  params
}: {
  params: Promise<{ locale: string }>;
}) {

  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <>
      <Homepage />
    </>
  )
}
