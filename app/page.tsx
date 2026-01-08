import Image from "next/image"

export default function Home() {
  return (
    <div className="absolute inset-0 w-full h-full flex justify-center items-center">
      <Image src="/dog.jpg" alt="Makima Dog" width={1000} height={1000} className="md:h-full w-auto" />
    </div>
  )
}
