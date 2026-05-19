import { useState } from 'react'

import './Layout.css'

function Layout() {
    const [count, setCount] = useState(0)

    return (
        <>
            <div className='container'>
                <div className='box1 item1'>

                    <img src='rainbow.jpg'>
                    </img>
                </div>

                <div className='box1 item2'>


                    <img src='skardu.webp'>
                    </img>
                </div>

                <div className='box1 item3'>


                    <img src='flower.webp'>
                    </img>
                </div>



                <div className='box1 item4'>

                    <img src='hunza.webp'>
                    </img>
                </div>


                <div className='box1 item5'>

                    <img src='weather.webp'>
                    </img>
                </div>

                <div className='box1 item6'>

                    <img src='cats.webp'>
                    </img>
                </div>

            </div>

        </>
    )
}

export default Layout
