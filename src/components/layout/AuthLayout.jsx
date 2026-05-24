function AuthLayout({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-text">
      <div className="w-full max-w-md bg-background p-8 rounded-xl shadow-md">
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;