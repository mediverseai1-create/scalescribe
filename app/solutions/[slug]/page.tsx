import Nav from "@/components/Nav"; import Footer from "@/components/Footer"; import { Detail, CTA } from "@/components/Sections"; import { solutions } from "@/lib/content"; import { notFound } from "next/navigation";
export function generateStaticParams(){return solutions.map(s=>({slug:s.slug}))}
export default async function P({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const i=solutions.find(s=>s.slug===slug);if(!i)notFound();return <><Nav/><Detail item={i} eyebrow="Solution"/><CTA/><Footer/></>}
