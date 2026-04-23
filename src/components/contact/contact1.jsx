export default function Contact1() {

    function RandomColor(r, g, b, a) {
        r = Math.floor(Math.random() * 256)
        g = Math.floor(Math.random() * 256)
        b = Math.floor(Math.random() * 256)
        a = Math.random().toFixed(2)
        return `rgba(${r},${g},${b},${a})`
    }

    return (
        <div style={{ background: RandomColor() }} className={`h-[60vh] flex items-center justify-center text-[100px] `}>
            Contact1
        </div >
    )
}