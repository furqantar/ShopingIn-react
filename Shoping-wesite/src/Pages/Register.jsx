import { useState } from "react"

function Register() {

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [password, setPassword] = useState("")
  const [agree, setAgree] = useState(false)

  return (
    <div className="max-w-md mx-auto bg-white p-6 mt-6 rounded shadow-lg shadow-gray-400">
      
      <h2 className="text-2xl font-bold mb-6 text-center">
        Register Form
      </h2>

      {/* Inputs */}
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full mb-5 px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full mb-5 px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
      />

      <input
        type="tel"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        className="w-full mb-5 px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full mb-4 px-2 py-2 outline-none border-b-2 border-sky-300 focus:border-sky-500"
      />

      {/* Checkbox */}
      <div className="flex items-center mb-6">
        <input
          type="checkbox"
          checked={agree}
          onChange={() => setAgree(!agree)}
          className="mr-2 accent-sky-400"
        />
        <p className="text-sm text-gray-600">
         I agree All the Sateements in <span>Terms of Service</span>
        </p>
      </div>

      {/* Button */}
      <button
        disabled={!agree}
        className={`w-full py-2 rounded font-semibold transition
          ${agree 
            ? "bg-sky-400 text-white hover:bg-sky-500" 
            : "bg-sky-200 text-white cursor-not-allowed"}`}
      >
        Create Account
      </button>

      {/* Sign in */}
      <p className="text-center text-sm text-gray-600 mt-4">
        Already have an account?{" "}
        <span className="text-sky-500 cursor-pointer hover:underline">
          Sign in
        </span>
      </p>

    </div>
  )
}

export default Register
