
import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <h1 className="text-8xl font-extrabold text-primary-600 dark:text-primary-500">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
        Halaman Tidak Ditemukan
      </h2>

      <p className="mt-3 max-w-md text-gray-500 dark:text-gray-400">
        Maaf, rute frontend yang Anda tuju tidak tersedia atau telah dipindahkan.
      </p>

      <Link
        to="/"
        className="mt-6 inline-flex items-center text-white bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-primary-600 dark:hover:bg-primary-700 transition-colors"
      >
        Kembali ke Beranda
      </Link>
    </section>
  );
}
