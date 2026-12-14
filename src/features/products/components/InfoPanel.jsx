const InfoPanel = ({title, info, icon = ''}) => {
    return <>
        <div className="info-panel border border-[#D0D7D5] p-3.75 flex justify-between items-center flex-1 rounded-xl">
            <div>
                <span className="text-[#3E4947] font-medium">{title}</span>
                <div className="product-info font-bold text-4xl">{info}</div>
            </div>

            <div className="icon">s {icon}</div>
        </div>


    </>
}

export default InfoPanel;