const Button = ({text, variant = 'basic'}, disabled = false) => {

    // Possible variants: primary, info, danger, disabled



    return <>
        <button className="text-[#3E4947] font-semibold bg-[#005C55] rounded-md p-2 text-white disabled:bg-none">{text}</button>
    </>

}

export default  Button;