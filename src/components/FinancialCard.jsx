import React from 'react'
import { dashboardStyles } from '../assets/dummyStyles'

const FinancialCard = ({ 
    icon, 
    label, 
    value, 
    additionalContent,
    borderColor,
    bgColor = "bg-[#1F2A24]", 
}) => (
    <div className={`${bgColor} rounded-xl p-5 lg:-mx-2 lg:p-2 shadow-sm
        border hover:shadow-md transition-all ${borderColor} ${dashboardStyles.cardHover}`}>
        <div className='text-sm font-medium text-[#F2EEE6]/70 flex items-center gap-2'>
            {icon}
            {label}
        </div>
        <p className='text-2xl font-bold text-[#F2EEE6] mt-1'>
            {value}
        </p>
        {additionalContent}
    </div> 
)

export default FinancialCard