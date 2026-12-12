"use client";
export default function Error() {
  return (
    <div className="login">
      <h1>Something went wrong</h1>
      <p>Please login again.</p>
      <a className="btn solid" href="/api/auth/login">Login</a>
    </div>
  );
}
