import {useState, useEffect} from 'react'

export default function useCustomPointer(content){
    const [pointer, setPointer] = useState({x : 0, y : 0})

    useEffect(() => {
        document.body.style.cursor = 'none'
      const handlemove = (e) => {
            setPointer({x: e.clientX, y: e.clientY})}
        
        window.addEventListener('mousemove',handlemove) 

        return () =>  {
            window.removeEventListener( 'mousemove', handlemove)
            document.body.style.cursor = 'auto'}}
    , [])
    return (
        <div style={{
            position: 'fixed',
            left: pointer.x + 'px',
            top: pointer.y + 'px',
            pointerEvents: 'none'}
        }>{content}</div>
    )}