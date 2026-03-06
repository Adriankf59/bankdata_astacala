import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function SignIn() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      setError('Harap isi semua kolom yang diperlukan.');
      return;
    }
    setIsLoading(true);
    // Simulate an auth request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setError('Email atau kata sandi tidak valid. Silakan coba lagi.');
  };

  return (
    <>
      <Head>
        <title>Masuk - Astacala</title>
        <meta name="description" content="Masuk ke akun Astacala Anda untuk mengakses fitur eksklusif anggota." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <Header />

      <main className="bg-black min-h-screen relative overflow-hidden flex flex-col">
        {/* Animated Background */}
        <div className="fixed inset-0 z-0">
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-20 -left-4 w-72 h-72 bg-red-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
            <div className="absolute top-40 -right-4 w-72 h-72 bg-red-600 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-32 left-40 w-72 h-72 bg-red-700 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 flex items-center justify-center relative z-10 px-4 py-16 sm:py-24">
          <div className="w-full max-w-md">

            {/* Logo / Branding */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-600/20 border border-red-600/40 mb-4">
                <i className="fas fa-mountain text-red-500 text-2xl"></i>
              </div>
              <h1 className="text-3xl font-bold text-white">Selamat Datang</h1>
              <p className="text-gray-400 mt-2 text-sm">Masuk ke akun Astacala Anda</p>
            </div>

            {/* Card */}
            <div className="bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-800 p-6 sm:p-8 hover:border-gray-700 transition-colors duration-300">

              {/* Error Alert */}
              {error && (
                <div className="mb-5 flex items-start gap-3 bg-red-900/30 border border-red-600/50 rounded-lg p-4">
                  <i className="fas fa-exclamation-circle text-red-500 mt-0.5 flex-shrink-0"></i>
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                {/* Email Field */}
                <div className="mb-5">
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-300 mb-2">
                    Email
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                      <i className="fas fa-envelope text-sm"></i>
                    </span>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="nama@contoh.com"
                      className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-4 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Password Field */}
                <div className="mb-2">
                  <label htmlFor="password" className="block text-sm font-semibold text-gray-300 mb-2">
                    Kata Sandi
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
                      <i className="fas fa-lock text-sm"></i>
                    </span>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Masukkan kata sandi"
                      className="w-full bg-gray-800 border border-gray-700 text-white rounded-lg pl-10 pr-12 py-3 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-300 transition-colors"
                      aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                    >
                      <i className={`fas ${showPassword ? 'fa-eye-slash' : 'fa-eye'} text-sm`}></i>
                    </button>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="flex justify-end mb-6">
                  <Link href="/forgot-password" className="text-sm text-red-500 hover:text-red-400 transition-colors">
                    Lupa kata sandi?
                  </Link>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-red-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-red-900/30"
                >
                  {isLoading ? (
                    <>
                      <i className="fas fa-circle-notch fa-spin text-sm"></i>
                      <span>Memproses...</span>
                    </>
                  ) : (
                    <>
                      <i className="fas fa-sign-in-alt text-sm"></i>
                      <span>Masuk</span>
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="my-6 flex items-center gap-3">
                <div className="flex-1 h-px bg-gray-800"></div>
                <span className="text-gray-600 text-xs font-medium uppercase tracking-widest">atau</span>
                <div className="flex-1 h-px bg-gray-800"></div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white rounded-lg py-2.5 px-4 text-sm font-medium transition-all duration-200"
                >
                  <i className="fab fa-google text-red-400"></i>
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  className="flex items-center justify-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white rounded-lg py-2.5 px-4 text-sm font-medium transition-all duration-200"
                >
                  <i className="fab fa-github text-gray-300"></i>
                  <span>GitHub</span>
                </button>
              </div>
            </div>

            {/* Register Link */}
            <p className="text-center text-gray-500 text-sm mt-6">
              Belum punya akun?{' '}
              <Link href="/register" className="text-red-500 hover:text-red-400 font-semibold transition-colors">
                Daftar sekarang
              </Link>
            </p>

            {/* Back to Home */}
            <div className="text-center mt-4">
              <Link href="/" className="text-gray-600 hover:text-gray-400 text-sm transition-colors inline-flex items-center gap-1.5">
                <i className="fas fa-arrow-left text-xs"></i>
                Kembali ke Beranda
              </Link>
            </div>

          </div>
        </div>

        {/* CSS for animations */}
        <style jsx>{`
          @keyframes blob {
            0% {
              transform: translate(0px, 0px) scale(1);
            }
            33% {
              transform: translate(30px, -50px) scale(1.1);
            }
            66% {
              transform: translate(-20px, 20px) scale(0.9);
            }
            100% {
              transform: translate(0px, 0px) scale(1);
            }
          }

          .animate-blob {
            animation: blob 7s infinite;
          }

          .animation-delay-2000 {
            animation-delay: 2s;
          }

          .animation-delay-4000 {
            animation-delay: 4s;
          }
        `}</style>
      </main>

      <Footer />
    </>
  );
}
