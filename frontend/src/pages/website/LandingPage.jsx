import React from 'react'
import Container from '../../components/common/Container'
import { Link } from 'react-router-dom'
const LandingPage = () => {
    return (
        <>
            <section className="landing-banner h-screen">
                <Container>
                    <div className="grid grid-cols-12 h-full items-center">
                        <div className="col-span-12">
                            <div className="banner-content text-center">
                                <div className="banner-title">
                                    <h2 className='text-white text-[80px] font-bold'>ENTREPRENEURSHIP DEVELOPMENT PROGRAMME</h2>
                                    <p className='text-white text-xl mt-5'>Not a course. A 2-week business war-camp.</p>
                                    <p className='text-white text-xl my-2'>For ambitious 16–25 year olds who want real skills, real pressure, and real results.</p>
                                    <p className='text-white text-xl my-2'>Built at Parch Hill Tuition Centre</p>
                                    <ul className='flex items-center justify-center text-white text-xl'>
                                        <li>Marketing. Sales. AI. Execution.</li>
                                        <li>Certificates, references & cash prizes.</li>
                                    </ul>
                                    <div className="banner-buttons flex items-center justify-center gap-4 mt-10">
                                        <Link to="/apply" className='text-black text-[17px] transition-all duration-500 bg-white py-[17px] w-[250px] hover:text-white relative before:absolute before:w-0 hover:before:w-full z-[1] before:z-[-1] before:h-full before:transition-all before:duration-500 before:bg-black before:top-0 before:left-0 overflow-hidden'>Apply Now</Link>
                                        <Link to="/login" className='text-black text-[17px] transition-all duration-500 bg-white py-[17px] w-[250px] hover:text-white relative before:absolute before:w-0 hover:before:w-full z-[1] before:z-[-1] before:h-full before:transition-all before:duration-500 before:bg-black before:top-0 before:left-0 overflow-hidden'>Login</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default LandingPage
