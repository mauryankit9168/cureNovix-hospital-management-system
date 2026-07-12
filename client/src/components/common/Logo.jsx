function Logo({ size = "text-3xl", showTagline = true }) {
  return (
    <div className="flex flex-col items-center">
      <h1 className={`${size} font-bold text-blue-600`}>
        Cure<span className="text-green-600">Novix</span>
      </h1>

      {showTagline && (
        <p className="mt-1 text-sm text-gray-500">
          Smart Hospital Management System
        </p>
      )}
    </div>
  );
}

export default Logo;