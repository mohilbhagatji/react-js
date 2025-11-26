import { useEffect, useState } from "react"

export default function RegisterForm() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [pass, setPass] = useState("")
    const [c_pass, setC_pass] = useState("")

    function handleSubmit(e) {
        e.preventDefault()
        console.log(name);
        console.log(email);
        console.log(pass);
        console.log(c_pass);
    }


    return <>
        <form onSubmit={handleSubmit}>
            <h2>Login</h2>

            <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={(e) => setPass(e.target.value)}
            />
            <button type="submit">
                Login
            </button>

        </form>
        <form onSubmit={handleSubmit}>
            <h2>Register</h2>

            <input
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={(e) => setName(e.target.value)}
            />

            <input
                type="email"
                name="email"
                placeholder="Email Address"
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={(e) => setPass(e.target.value)}
            />

            <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                onChange={(e) => setC_pass(e.target.value)}
            />

            <button type="submit">
                Register
            </button>
        </form>
    </>
}