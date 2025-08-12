"use client"

import { useState } from "react"
import { ArrowLeft } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "sonner"

export default function SignupForm() {
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const navigate = useNavigate() // 🔁 for redirection

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    console.log("Form submitted");
    e.preventDefault()
    setLoading(true)
    setError("")

    if (!firstName || !lastName || !username || !email || !password) {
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
      const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        firstName,
        lastName,
        username,
        email,
        password
      })
    })

    console.log("Response status:", response.status);

      // ✅ Show toast
      toast("Account created successfully! 🎉", {
        description: "Welcome to HolyConnect! Redirecting...",
        duration: 3000,
      })

      // ✅ Redirect after 2 seconds
      setTimeout(() => {
        navigate("/signin") // change to your target page
      }, 2000)

      // setFirstName("")
      // setLastName("")
      // setUsername("")
      // setEmail("")
      // setPassword("")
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
        <div className="mb-5">
          <Link to="/">
            <div className="w-12 h-12 bg-[#4ade80] hover:bg-[#4ade80]/90 rounded-2xl flex items-center justify-center transition-colors">
              <ArrowLeft className="w-6 h-6 text-white" />
            </div>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1d1d20] mb-2">Welcome!</h1>
          <p className="text-[#818181] text-lg">Create your HolyConnect account</p>
        </div>

        <form className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label htmlFor="firstName" className="text-[#4ade80] text-sm font-medium">First Name</label>
              <input id="firstName" type="text" placeholder="First name" value={firstName} onChange={(e) => setFirstName(e.target.value)}
                className="h-14 border-2 border-[#dddddd] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 focus:outline-none w-full transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="lastName" className="text-[#4ade80] text-sm font-medium">Last Name</label>
              <input id="lastName" type="text" placeholder="Last name" value={lastName} onChange={(e) => setLastName(e.target.value)}
                className="h-14 border-2 border-[#dddddd] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 focus:outline-none w-full transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="username" className="text-[#4ade80] text-sm font-medium">Username</label>
            <input id="username" type="text" placeholder="Choose a username" value={username} onChange={(e) => setUsername(e.target.value)}
              className="h-14 border-2 border-[#dddddd] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 focus:outline-none w-full transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-[#4ade80] text-sm font-medium">Email address</label>
            <input id="email" type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="h-14 border-2 border-[#dddddd] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 focus:outline-none w-full transition-colors"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-[#4ade80] text-sm font-medium">Password</label>
            <input id="password" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="h-14 border-2 border-[#dddddd] rounded-xl pl-4 bg-white text-[#1d1d20] text-base placeholder:text-[#c4c3c3] focus:border-[#4ade80] focus:ring-0 focus:outline-none w-full transition-colors"
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            className="w-full h-14 bg-[#4ade80] hover:bg-[#4ade80]/90 text-black text-lg font-medium rounded-xl mt-8 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={loading}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-2"></div>
                Creating Account...
              </div>
            ) : (
              "Create Account"
            )}
          </button>

          <div className="text-center mt-8">
            <span className="text-[#818181] text-base">
              Already have an account?{" "}
              <Link to="/signin" className="text-[#4ade80] underline hover:text-[#4ade80]/80">
                Sign in
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  )
}
