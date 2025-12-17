import { useState } from "react"

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [remember, setRemember] = useState(false)

  return (
    <div className="max-w-md mx-auto  p-6 mt-6 rounded shadow-lg shadow-gray-400 bg-white">
      
      <h2 className="text-2xl font-bold mb-6 text-center">
        Login
      </h2>

      {/* Email */}
      <div className="mb-5">
        <label className="block text-sm text-gray-600 mb-1">
          Email
        </label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
        />
      </div>

      {/* Password */}
      <div className="mb-4">
        <label className="block text-sm text-gray-600 mb-1">
          Password
        </label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
        />
      </div>

      {/* Remember & Forgot */}
      <div className="flex items-center justify-between mb-6">
        <label className="flex items-center text-sm text-gray-600">
          <input
            type="checkbox"
            checked={remember}
            onChange={() => setRemember(!remember)}
            className="mr-2 accent-sky-400"
          />
          Remember me
        </label>

        <span className="text-sm text-sky-500 cursor-pointer hover:underline">
          Forgot password?
        </span>
      </div>

      {/* Login Button */}
      <button className="w-full bg-sky-400 text-white py-2 rounded font-semibold hover:bg-sky-500 transition">
        Login
      </button>

      {/* Sign Up */}
      <button className="w-full mt-3 bg-sky-200 text-sky-700 py-2 rounded font-semibold hover:bg-sky-300 transition">
        Sign Up
      </button>

    </div>
  )
}

export default Login
