import Link from 'next/link';

export default function Home() {
    return (
        <div className="relative w-full h-[500px] bg-cover bg-center"  >
            <div className="absolute inset-0 from-slate-600 to-slate-400 flex flex-col items-center justify-center ">
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl font-medium">Welcome to Supply Chain Management App</h1>
                    <p className="py-6">
                        Manage your materials efficiently with our app.
                        Track your materials, update their details,
                        add new materials, or delete them.
                    </p>
                </div>
                <Link href="/materials" className="btn btn-primary btn-wide">
                    Explore Materials
                </Link>
            </div>
        </div>
    );
}
