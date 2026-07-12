// import Logo from "../components/common/Logo";

import Logo from "../common/Logo";

function AuthLayout({ children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">

      {/* Left Section */}
      <div className="hidden lg:flex flex-col justify-center items-center bg-gradient-to-br from-[#1E4F8F] to-[#2BB673] text-white p-10">

        <Logo size="text-5xl" showTagline={false} />

        <h1 className="mt-8 text-4xl font-bold">
          Welcome to CureNovix
        </h1>

        <p className="mt-4 max-w-md text-center text-lg text-white/90">
          A modern Hospital Management System designed to simplify
          healthcare operations and improve patient care.
        </p>

      </div>

      {/* Right Section */}

      <div className="flex items-center justify-center bg-slate-50 p-6">

        {children}

      </div>

    </div>
  );
}

export default AuthLayout;