import React from 'react'
import Container from '../../components/common/Container'
import { Link } from 'react-router-dom'

const LandingPage = () => {
    return (
        <>
            <section className="landing-banner h-screen relative z-[1]">
                <div className="banner-video absolute top-0 left-0 w-full h-full overflow-hidden z-[-1]">
                    <video
                        src="/banner.mp4"
                        autoPlay
                        loop
                        muted
                        playsInline
                        className='brightness-[0.2]'
                    />
                </div>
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

            <section className="edp-about py-[100px]">
                <Container>
                    <div className="grid grid-cols-12 gap-10 items-center">
                        <div className="col-span-6">
                            <div className="about-content">
                                <h2 className='text-[#1a1a1a] text-[80px] font-bold'>WHAT IS EDP?</h2>
                                <p className='text-[#1a1a1a] text-xl mt-5'>EDP (Entrepreneurship Development Programme) is a 2-week immersive internship-style bootcamp where students learn every core function of a real business, with heavy focus on Marketing, Sales, and AI.</p>
                                <ul className='text-[#1a1a1a] mt-5 flex gap-[10px] gap-y-5 text-[13px] justify-start flex-wrap'>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>Location: Parch Hill Tuition Centre</li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>Time: 10am – 5pm (Mon–Fri)</li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>Duration: 2 weeks (selected dates in summer)</li>
                                </ul>
                                <div className="banner-buttons flex items-center mt-10">
                                    <Link to="/apply" className='text-white text-[17px] text-center transition-all duration-500 bg-black py-[17px] w-[250px] hover:text-black relative before:absolute before:w-0 hover:before:w-full z-[1] before:z-[-1] before:h-full before:transition-all before:duration-500 before:bg-[#E5E5E5] before:top-0 before:left-0 overflow-hidden'>Apply Now</Link>
                                </div>
                            </div>
                        </div>
                        <div className="col-span-6 h-full">
                            <div className="about-img flex items-center ml-auto h-full rounded-xl">
                                <img src="/public/edp-about_compressed.webp" alt="" className='rounded-xl h-full object-contain' />
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="edp-about pb-[100px]">
                <Container>
                    <div className="grid grid-cols-12 gap-10 items-center h-full">
                        <div className="col-span-6 h-full rounded-xl">
                            <div className="about-img flex items-center mr-auto h-full rounded-xl">
                                <img src="/public/edp-about_compressed.webp" alt="" className='rounded-xl h-full object-contain' />
                            </div>
                        </div>
                        <div className="col-span-6">
                            <div className="about-content text-right">
                                <h2 className='text-[#1a1a1a] text-[80px] font-bold'>WHAT YOU’LL MASTER (NO FLUFF)</h2>
                                <p className='text-[#1a1a1a] text-xl mt-5'>By the end of EDP, you will understand:</p>
                                <ul className='text-[#1a1a1a] mt-5 flex gap-[10px] gap-y-5 text-[13px] justify-end flex-wrap'>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        How businesses actually make money
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Marketing that generates leads daily
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Sales psychology & closing
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Branding & positioning
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        AI tools for content, outreach & automation
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Teamwork & leadership under pressure
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Confidence, communication & execution
                                    </li>
                                </ul>
                                <div className="section-side-text mt-10">
                                    <p className='text-green-700'>* Every student contributes to real marketing & sales activity for Parch Hill — every single day.*</p>
                                </div>
                                <div className="banner-buttons flex items-center mt-5 justify-end">
                                    <Link to="/apply" className='text-white text-[17px] text-center transition-all duration-500 bg-black py-[17px] w-[250px] hover:text-black relative before:absolute before:w-0 hover:before:w-full z-[1] before:z-[-1] before:h-full before:transition-all before:duration-500 before:bg-[#E5E5E5] before:top-0 before:left-0 overflow-hidden'>Apply Now</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="edp-about pb-[100px]">
                <Container>
                    <div className="grid grid-cols-12 gap-10 items-center">
                        <div className="col-span-6">
                            <div className="about-content">

                                <h2 className='text-[#1a1a1a] text-[60px] font-bold'>
                                    AI IS NOT OPTIONAL.
                                </h2>

                                <h2 className='text-[#1a1a1a] text-[80px] font-bold'>
                                    IT’S THE WEAPON.
                                </h2>

                                <p className='text-[#1a1a1a] text-xl mt-8'>
                                    You’ll use AI daily to:
                                </p>

                                <ul className='text-[#1a1a1a] mt-6 flex gap-[10px] gap-y-5 text-[13px] justify-start flex-wrap'>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Generate content
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Build funnels
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Create offers
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Automate outreach
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Analyse performance
                                    </li>
                                    <li className='bg-[#E5E5E5] py-2 px-3 rounded-full flex justify-center items-center'>
                                        Work smarter than most adults
                                    </li>
                                </ul>

                                <p className='text-[#1a1a1a] text-xl mt-8'>
                                    This programme is big on AI because the future is already here.
                                </p>

                                <div className="banner-buttons flex items-center mt-12">
                                    <Link
                                        to="/apply"
                                        className='text-white text-[17px] text-center transition-all duration-500 bg-black py-[17px] w-[250px] hover:text-black relative before:absolute before:w-0 hover:before:w-full z-[1] before:z-[-1] before:h-full before:transition-all before:duration-500 before:bg-[#E5E5E5] before:top-0 before:left-0 overflow-hidden'
                                    >
                                        Apply Now
                                    </Link>
                                </div>

                            </div>
                        </div>
                        <div className="col-span-6 h-full">
                            <div className="about-img flex items-center ml-auto h-full rounded-xl">
                                <img
                                    src="/edp-about_compressed.webp"
                                    alt=""
                                    className='rounded-xl h-full object-contain'
                                />
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

            <section className="training-details py-[100px] bg-[#E5E5E5]">
                <Container>
                    <div className="grid grid-cols-12 gap-5 gap-y-10">
                        <div className="col-span-12">
                            <div className="web-title text-center mb-[50px]">
                                <h2 className='text-[#1a1a1a] text-[80px] font-bold uppercase'>Training Details</h2>
                            </div>
                        </div>
                        <div className="col-span-4">
                            <div className="detials-card rounded-lg w-full py-[30px] px-[40px] h-[700px] bg-white">
                                <h2 className='text-[#1a1a1a] text-[45px] font-semibold capitalize tracking-tighter'>Who this is for</h2>
                                <p className='my-5 text-[#1a1a1a] text-[18px]'>This programme is for students who:</p>
                                <ul className="list-disc pl-6 flex flex-col gap-3">
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Are 16–25 years old
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Love learning & self-improvement
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Have Grade 7+ GCSEs
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Are available 2 full weeks (10am–5pm)
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Want confidence, skills & real-world experience
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Not for lazy students
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Not for passive learners
                                    </li>
                                    <li className="text-[18px] text-[#1a1a1a]">
                                        Not for people who “just want a certificate”
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-span-4">
                            <div className="detials-card rounded-lg w-full py-[30px] px-[40px] h-[700px] bg-white">
                                <h2 className='text-[#1a1a1a] text-[40px] font-semibold capitalize tracking-tighter'>
                                    Compete. Win. Get Paid.
                                </h2>

                                <p className='my-5 text-[#1a1a1a] text-[18px]'>
                                    This is not participation culture.
                                </p>

                                <p className='text-[#1a1a1a] text-[18px] font-semibold'>
                                    Top performers win real money:
                                </p>

                                <ul className="mt-4 flex flex-col gap-3">
                                    <li className="text-[#1a1a1a] text-[18px]">🥇 Winner: £2,500</li>
                                    <li className="text-[#1a1a1a] text-[18px]">🥈 Silver: £1,000</li>
                                    <li className="text-[#1a1a1a] text-[18px]">🥉 Bronze: £500</li>
                                </ul>

                                <p className='mt-6 text-[#1a1a1a] text-[18px] font-semibold'>
                                    Judged on:
                                </p>

                                <ul className="mt-4 list-disc pl-6 flex flex-col gap-3">
                                    <li className="text-[#1a1a1a] text-[18px]">Execution</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Growth</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Sales results</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Leadership</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Creativity</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-span-4">
                            <div className="detials-card rounded-lg w-full py-[30px] px-[40px] h-[700px] bg-white">
                                <h2 className='text-[#1a1a1a] text-[45px] font-semibold capitalize tracking-tighter'>
                                    What You Leave With
                                </h2>

                                <p className='my-5 text-[#1a1a1a] text-[18px] font-semibold'>
                                    Every participant receives:
                                </p>

                                <ul className="mt-4 flex flex-col gap-3">
                                    <li className="text-[#1a1a1a] text-[18px]">🎓 Certificate of Completion</li>
                                    <li className="text-[#1a1a1a] text-[18px]">✍️ Written Reference</li>
                                    <li className="text-[#1a1a1a] text-[18px]">📚 Full Self-Study Course (lifetime access)</li>
                                    <li className="text-[#1a1a1a] text-[18px]">💼 Internship-level experience</li>
                                    <li className="text-[#1a1a1a] text-[18px]">🔥 Confidence & clarity most people never get</li>
                                </ul>

                                <p className='mt-6 text-[#1a1a1a] text-[18px] font-semibold'>
                                    Perfect for:
                                </p>

                                <ul className="mt-4 list-disc pl-6 flex flex-col gap-3">
                                    <li className="text-[#1a1a1a] text-[18px]">University applications</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Apprenticeships</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Job interviews</li>
                                    <li className="text-[#1a1a1a] text-[18px]">Starting a business</li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-span-12">
                            <div className="detials-card rounded-lg w-full py-[30px] px-[40px] bg-[#1a1a1a]">
                                <h2 className='text-white text-[40px] font-bold uppercase'>
                                    Flexible Summer Structure
                                </h2>

                                <p className='my-5 text-white text-[18px]'>
                                    We break the 8-week summer holidays into multiple 2-week camps.
                                </p>

                                <p className='text-white text-[18px]'>
                                    You choose one set of dates that fits you.
                                </p>

                                <p className='mt-5 text-white text-[18px] font-semibold'>
                                    ⚠️ Limited seats per cohort to maintain pressure, quality & competition.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </section>

        </>
    )
}

export default LandingPage
