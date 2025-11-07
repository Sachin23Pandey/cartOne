// import React from 'react'
// import logo from "../assets/logo.png"
// import { useNavigate } from 'react-router-dom';
// import { IoLogoLinkedin } from "react-icons/io5";
// import { FaSquareXTwitter } from "react-icons/fa6";
// import { IoLogoGithub } from "react-icons/io5";
// import { IoCall } from "react-icons/io5";
// import { MdMail } from "react-icons/md";


// function Footer() {

//     let navigate = useNavigate()
//   return (
//     <div className='w-[100%] md:h-[36vh] h-[21vh] mb-[77px] md:mb-[0px]'>
//         <div className='w-[100%] md:h-[30vh] h-[15vh]  md:mb-[0px] bg-[#dbfcfcec] flex items-center justify-center md:px-[50px] px-[5px]'>
//             <div className='md:w-[30%] w-[35%] h-[100%] flex items-start justify-center flex-col gap-[5px]  '>
//                 <div className='flex items-start justify-start gap-[5px] mt-[10px] md:mt-[40px] cursor-pointer' onClick={()=>navigate("/contact")} >
//                     <img src={logo} alt=""  className='md:w-[40px] md:h-[40px] w-[30px] h-[30px]'/>
//                     <p className='text-[19px] md:text-[20px] text-[black] font-extrabold'>cartOne</p>
            
//                 </div>
//                 <p className='text-[15px] text-[#1e2223] hidden md:block'>OneCart is your all-in-one online shopping destination, offering top-quality products, unbeatable deals, and fast delivery—all backed by trusted service designed to make your life easier every day.</p>
//                     <p className='text-[15px] text-[#1e2223] flex md:hidden'>Fast. Easy. Reliable. OneCart Shopping</p>

                
//             </div>
//             <div className='md:w-[25%] w-[30%] h-[100%] flex items-center justify-center flex-col text-center'>
//                     <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
//                         <p className='text-[19px] md:text-[20px] text-[#1e2223] font-sans '>COMPANY</p>

//                     </div>
//                     <ul>
//                          <li className='text-[15px] text-[#1e2223] hidden md:block cursor-pointer font-black'  onClick={()=>navigate("/")}>Home</li>
//                         <li className='text-[15px] text-[#1e2223] cursor-pointer font-black '  onClick={()=>navigate("/about")}>About us</li>
//                         <li className='text-[15px] text-[#1e2223] hidden md:block cursor-pointer font-black' onClick={()=>navigate("/contact")}>Contact</li>
//                     </ul>
//                 </div>

//                 <div className='md:w-[25%] w-[40%]  h-[100%] flex items-center justify-center flex-col text-center '>
//                      <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
//                         <p className='text-[19px] md:text-[20px] text-[#1e2223] font-sans '>GET IN TOUCH</p>

//                     </div>
//                      <ul>
//                         <li className='text-[15px] text-[#1e2223] '>+91-8953605647</li>
//                         <li className='text-[15px] text-[#1e2223] '>pandeysachin8953@gmail.com</li>
//                         <li className='text-[15px] text-[#1e2223] hidden md:block'><IoLogoGithub/></li>
//                         <li className='text-[15px] text-[#1e2223] hidden md:block'><IoLogoLinkedin/></li>
//                         <li className='text-[15px] text-[#1e2223] hidden md:block'><FaSquareXTwitter/></li>

//                     </ul>
//                 </div>

//         </div>
//         <div className='w-[100%] h-[1px] bg-slate-400'></div>
//         <div className='w-[100%] h-[5vh] bg-[#dbfcfcec] flex items-center justify-center'>Copyright 2025@cartOne-All Rights Reserved</div>
      
//     </div>
//   )
// }

// export default Footer




import React from 'react'
import logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom';
import { IoLogoLinkedin, IoLogoGithub, IoCall } from "react-icons/io5";
import { FaSquareXTwitter } from "react-icons/fa6";
import { MdMail } from "react-icons/md";

function Footer() {

    let navigate = useNavigate()
    return (
        <div className='w-[100%] md:h-[36vh] h-[21vh] mb-[77px] md:mb-[0px]'>
            <div className='w-[100%] md:h-[30vh] h-[15vh] md:mb-[0px] bg-[#dbfcfcec] flex items-center justify-center md:px-[50px] px-[5px]'>
                <div className='md:w-[30%] w-[35%] h-[100%] flex items-start justify-center flex-col gap-[5px]'>
                    <div className='flex items-start justify-start gap-[5px] mt-[10px] md:mt-[40px] cursor-pointer' onClick={() => navigate("/contact")} >
                        <img src={logo} alt="" className='md:w-[40px] md:h-[40px] w-[30px] h-[30px]' />
                        <p className='text-[19px] md:text-[20px] text-[black] font-extrabold'>cartOne</p>
                    </div>
                    <p className='text-[15px] text-[#1e2223] hidden md:block'>OneCart is your all-in-one online shopping destination, offering top-quality products, unbeatable deals, and fast delivery—all backed by trusted service designed to make your life easier every day.</p>
                    <p className='text-[15px] text-[#1e2223] flex md:hidden'>Fast. Easy. Reliable. OneCart Shopping</p>
                </div>
                <div className='md:w-[25%] w-[30%] h-[100%] flex items-center justify-center flex-col text-center'>
                    <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
                        <p className='text-[19px] md:text-[20px] text-[#1e2223] font-sans '>COMPANY</p>
                    </div>
                    <ul>
                        <li className='text-[15px] text-[#1e2223] hidden md:block cursor-pointer font-black' onClick={() => navigate("/")}>Home</li>
                        <li className='text-[15px] text-[#1e2223] cursor-pointer font-black ' onClick={() => navigate("/about")}>About us</li>
                        <li className='text-[15px] text-[#1e2223] hidden md:block cursor-pointer font-black' onClick={() => navigate("/contact")}>Contact</li>
                    </ul>
                </div>
                <div className='md:w-[25%] w-[40%] h-[100%] flex items-center justify-center flex-col text-center '>
                    <div className='flex items-center justify-center gap-[5px] mt-[10px] md:mt-[40px]'>
                        <p className='text-[19px] md:text-[20px] text-[#1e2223] font-sans '>GET IN TOUCH</p>
                    </div>
                    <ul>
                        <li className='text-[15px] text-[#1e2223] flex items-center justify-center gap-[5px]'>
                            <IoCall /> +91-8953605647
                        </li>
                        <li className='text-[15px] text-[#1e2223] flex items-center justify-center gap-[5px]'>
                            <MdMail /> pandeysachin8953@gmail.com
                        </li>
                    </ul>
                    <div className='flex gap-[15px] mt-[10px] justify-center'>
                        <a href="https://github.com/Sachin23Pandey" target="_blank" rel="noopener noreferrer" className='text-[#1e2223] hover:text-[#000000] hover:scale-110 transition-transform duration-300'>
                            <IoLogoGithub size={24} />
                        </a>
                        <a href="https://linkedin.com/in/sachin-pandey-9455a7262" target="_blank" rel="noopener noreferrer" className='text-[#1e2223] hover:text-[#0077b5] hover:scale-110 transition-transform duration-300'>
                            <IoLogoLinkedin size={24} />
                        </a>
                        <a href="https://x.com/Sachin23Pandey?t=GQbesCZoYvFXEK1uMw8Lqw&s=08 " target="_blank" rel="noopener noreferrer" className='text-[#1e2223] hover:text-[#000000] hover:scale-110 transition-transform duration-300'>
                            <FaSquareXTwitter size={24} />
                        </a>
                    </div>
                </div>
            </div>
            <div className='w-[100%] h-[1px] bg-slate-400'></div>
            <div className='w-[100%] h-[5vh] bg-[#dbfcfcec] flex items-center justify-center'>Copyright 2025@cartOne-All Rights Reserved</div>
        </div>
    )
}

export default Footer
