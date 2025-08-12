import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Component() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate() // 

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log("Form submitted");
    e.preventDefault()
    setLoading(true)
    setError("")

    if (!email || !password) {
      setError("All fields are required")
      setLoading(false)
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address")
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long")
      setLoading(false)
      return
    }

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      })

      const result = await response.json();

      if (response.status === 200) {
        setTimeout(() => {
          navigate("/timeline") // change to your target page
        }, 2000)
      } else {
        setError(result.message || "An error occurred during login. Please try again.")
      }

    } catch (err) {
      console.error("Signup error:", err)
      setError("An error occurred during signup. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#eeeeee] p-6">
      <div className="max-w-md mx-auto">
        {/* Back Button */}
        <div className="mb-5">
          <div className="w-12 h-12 bg-[#4ade80] hover:bg-[#4ade80]/90 rounded-2xl flex items-center justify-center">
            <ArrowLeft className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1d1d20] mb-2">Hello!</h1>
          <p className="text-[#818181] text-lg">Sign in to your account</p>
        </div>
        {/* Form */}
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-[#4ade80] text-sm font-medium">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-14 border-2 border-[#4ade80] rounded-xl pl-4 bg-white text-[#1d1d20] text-base focus:border-[#4ade80] focus:ring-0 w-full"
            />
          </div>

          {/* Password Field */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-[#4ade80] text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-14 border-2 border-[#4ade80] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 w-full"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Forgot Password Link */}
          {/* <div className="text-left"></div> */}

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full h-14 bg-[#4ade80] hover:bg-[#4ade80]/90 text-black text-lg font-medium rounded-xl mt-8"
          >
            Sign in
          </button>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-dotted border-[#c4c3c3]"></div>
            <span className="px-4 text-[#818181] text-sm">Or with</span>
            <div className="flex-1 border-t border-dotted border-[#c4c3c3]"></div>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-4">
            <button
              type="button"
              className="w-full h-14 border-2 border-[#dddddd] rounded-xl bg-white hover:bg-gray-50 text-[#1d1d20] text-base font-medium flex items-center justify-center"
            >
              {/* Google SVG */}
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </button>

            <button
              type="button"
              className="w-full h-14 border-2 border-[#dddddd] rounded-xl bg-white hover:bg-gray-50 text-[#1d1d20] text-base font-medium flex items-center justify-center"
            >
              {/* Twitter SVG */}
              <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
              </svg>
              Sign in with Twitter
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-8">
            <span className="text-[#818181] text-base">
              Don't have account? Let's{" "}
              <Link to="/sign-up" className="text-[#4ade80] underline">Sign up</Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}