import Nav from "@/components/Nav"; import Footer from "@/components/Footer"; import { Detail, CTA } from "@/components/Sections"; import { platform } from "@/lib/content"; import { notFound } from "next/navigation";
export function generateStaticParams(){return platform.map(s=>({slug:s.slug}))}
export default async function P({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=platform.find(s=>s.slug===slug);if(!i)notFound();return <><Nav/><Detail item={i} eyebrow="Platform"/><CTA/><Footer/></>}
