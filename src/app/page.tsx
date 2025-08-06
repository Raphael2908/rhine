import Image from "next/image";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { FileTextIcon, BlocksIcon, SearchIcon, BracesIcon, PencilIcon } from "lucide-react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { IntegrateSection } from "@/components/custom/integrate-section"

const features = [
  {
    Icon: BlocksIcon,
    name: "Integrate with your existing tools",
    description: "Improve your workflow efficiency and automate repetitive tasks. Saving you time and money.",
    href: "#",
    cta: "",
    className: "col-span-2",
    background: <IntegrateSection />
  }, 
  {
    Icon: SearchIcon,
    name: "SEO-optimized websites",
    description: "Rank your website higher on search engines to drive more traffic and sales.",
    href: "#",
    cta: "Learn more",
    className: "col-span-1",
    background: "",
  },
  {
    Icon: BracesIcon,
    name: "Complete project management",
    description: "From concept to launch, with ongoing support and maintenance",
    href: "#",
    cta: "Learn more",
    className: "col-span-1",
    background: ""
  },
  {
    Icon: PencilIcon,
    name: "Modern designs that work",
    description: "Increase retention with modern designs that work on all devices.",
    href: "#",
    cta: "Learn more",
    className: "col-span-2",
    background: ""
  }
]

export default function Home() {
  return (
    <div className="max-w-md md:max-w-2xl lg:max-w-3xl mx-auto py-10 flex flex-col gap-10 items-center h-screen px-4 md:px-0">
      <section className="flex gap-4">
        <div className="flex flex-col w-full">
          <h1 className="text-lg sm:text-3xl font-bold">Hi, I'm Raphael 👋</h1>
          <p className="md:text-lg text-xs">
            NUS Year 1 computer science student. I specialise in web development and system integration services for Singapore businesses. Boost efficiency, automate workflows, and drive growth.
          </p>
        </div>
        <div className="w-32 h-32 rounded-full flex-none overflow-hidden relative">
          <Image src="/pfp.png" alt="Raphael profile picture" width={700} height={0} className="absolute top-0 left-0 w-full h-full object-cover"/>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h1 className="w-full text-lg sm:text-2xl font-bold"> 
          What I can do for you
        </h1>
          <BentoGrid className="grid-cols-2 lg:grid-cols-3">
            {features.map((feature, idx) => (
              <BentoCard key={idx} {...feature} />
            ))}
          </BentoGrid>
      </section>

      <section className="flex flex-col w-full gap-4">
        <h1 className="w-full text-lg sm:text-2xl font-bold">My Projects</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Slice.sg</CardTitle>
              <CardDescription>Developed a software as a service for local businesses to automate replies on WhatsApp using AI</CardDescription>
              <CardAction><a href="https://slice.sg">View Project</a></CardAction>
            </CardHeader>
            <CardContent>
              <p>Card Content</p>
            </CardContent>
            <CardFooter>
              <p>Card Footer</p>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card Description</CardDescription>
              <CardAction>Card Action</CardAction>
            </CardHeader>
            <CardContent>
              <p>Card Content</p>
            </CardContent>
            <CardFooter>
              <p>Card Footer</p>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>Card Description</CardDescription>
              <CardAction>Card Action</CardAction>
            </CardHeader>
            <CardContent>
              <p>Card Content</p>
            </CardContent>
            <CardFooter>
              <p>Card Footer</p>
            </CardFooter>
          </Card>
        </div>
      </section>

      <section className="flex flex-col items-center gap-4 pb-48 pt-10">
        <h1 className="text-lg sm:text-2xl md:text-5xl font-bold">Schedule a free consultation</h1>
        <p className="text-lg text-center">Shoot me an email at <a href="mailto:raphael.lim.2908@gmail.com">raphael.lim.2908@gmail.com</a> I will respond as soon as possible!</p>
      </section>
    </div>
  );
}
