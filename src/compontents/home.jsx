import { useState } from "react"

export default function Home() {

    const [value, setValue] = useState("")
    const [value2, setValue2] = useState("")
    // const [value3, setValue3] = useState("")
    const [res, setRes] = useState("")
    const [res1, setRes1] = useState("")
    const [res2, setRes2] = useState("")
    const [res3, setRes3] = useState(0)
    const [user, setUser] = useState([])

    const add100 = () => {
        setRes3(prev => prev + Number(value))
    }

    function sumdata() {
        setRes(Number(value) + Number(value2))

        setUser(10)
        console.log(user);

    }
    function multiplication() {
        setRes1(Number(value) * Number(value2))

        setUser(10)
        console.log(user);

    }
    function division() {
        setRes2(Number(value) / Number(value2))

        setUser(10)
        console.log(user);

    }
    // function add100() {
    //     setRes3(Number(value) + Number(value2) + 100)

    //     setValue2("")
    //     console.log(user);

    // }

    return <>

        <input type="text" value={value} onChange={(e) => setValue(e.target.value)} />
        <br />
        <input type="text" value={value2} onChange={(v) => setValue2(v.target.value)} />
        <br />

        <button onClick={sumdata}>button</button>
        <button onClick={multiplication}>multiplication</button>
        <button onClick={division}>division</button>
        <button onClick={add100}>Add 100</button>

        <h2 style={{ color: "blue" }} > the result is {res} </h2 >
        <h2 style={{ color: "blue" }} > the multiplication result is {res1} </h2 >
        <h2 style={{ color: "blue" }} > the division result is {res2} </h2 >
        <h2 style={{ color: "blue" }} > the result is {res3} </h2 >
    </>
}