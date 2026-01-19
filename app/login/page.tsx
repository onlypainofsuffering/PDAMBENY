import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="w-full h-dvh flex justify-center items-center bg-gray-100">
        <div className="w-96 p-6 bg-white rounded shadow space-y-4">
    <h1 className="text-2xl font-bold flex justify-center items-center">
        Login
    </h1>
    <input type="text" className="w-full p-2 border"/>
    <input type="password" className="w-full p-2 border"/>
    <button className="w-full p-2 bg-blue-500 text-white font-bold">
        <Link href="/dashboard">Login</Link>
    </button>
    <button className="w-full p-2 bg-gray-500 text-white font-bold">
        <Link href="/register">Register</Link>
    </button>
    </div>
    </div>
  );
}