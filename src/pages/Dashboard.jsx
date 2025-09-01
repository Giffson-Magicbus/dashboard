import { useEffect, useState } from 'react';
import { Link, Outlet } from 'react-router-dom'
const Dashboard = () => {

    const [count, setCount] = useState(0)
    const [countTwo, setCounterTwo] = useState(0)

    useEffect(() => {
        console.log("useEffect")
    }, [countTwo])

    return (
        <>

            <h1>Dashbaord</h1>
            <button onClick={() => setCount(count + 1)}>counter {count}</button>
            <button onClick={() => setCounterTwo(countTwo + 1)}>alert {countTwo}</button>
            <Link to={'profile'}>Profile</Link>
            <br />
            <Link to={'setting'}>Setting</Link>
            <br />
            <Link to={'bookmarks'}>Bookmarks</Link>
            <Outlet />
        </>

    )
}
export default Dashboard;