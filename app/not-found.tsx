import Link from "next/link";
export default function NotFound() {
  return (<main className="flex min-h-screen flex-col items-center justify-center gap-6 px-4 text-center"><Link href="/" className="text-2xl font-bold tracking-tighter">scalescribe</Link><h1 className="font-serif text-4xl">This page does not exist</h1>
    <div className="flex gap-3"><Link href="/signup" className="btn btn-dark">Sign up</Link><Link href="/login" className="btn btn-light">Sign in</Link></div></main>);
}
