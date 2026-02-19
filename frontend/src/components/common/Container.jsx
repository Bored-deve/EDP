import React, { Children } from 'react'

const Container = ({children, containerClass}) => {
    return (
        <>
            <div className={`container max-w-[1320px] h-full mx-auto ${containerClass}`}>
                {children}
            </div>
        </>
    )
}

export default Container
