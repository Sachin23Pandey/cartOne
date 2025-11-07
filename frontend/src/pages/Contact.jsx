// import React from 'react'
// import Title from '../component/Title'
// import contact from "../assets/contact.jpg"
// import NewLetterBox from '../component/NewLetterBox'
// import { useNavigate } from 'react-router-dom';
// import { MdMail } from "react-icons/md";
// import { IoLogoLinkedin, IoLogoGithub, IoCall } from "react-icons/io5";
// import { FaSquareXTwitter } from "react-icons/fa6";

// function Contact() {
//   return (
//     <div className='w-[99vw] min-h-[100vh] flex items-center justify-center flex-col  bg-gradient-to-l from-[#141414] to-[#0c2025] gap-[50px] pt-[80px]'>
//       <Title  text1={'CONTACT'} text2={'US'}/>
//       <div className='w-[100%]  flex items-center justify-center flex-col lg:flex-row'>
//         <div className='lg:w-[50%] w-[100%] flex items-center justify-center '>
//           <img src={contact} alt=""  className='lg:w-[70%] w-[80%] shadow-md shadow-black rounded-sm'/>
//         </div>
//         <div className='lg:w-[50%] w-[80%] flex items-start justify-center gap-[20px]  flex-col mt-[20px] lg:mt-[0px]'>
//         <p className='lg:w-[80%] w-[100%] text-[white] font-bold lg:text-[18px] text-[15px]'>Our Store</p>
//         <p className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>
//           <p>211012, subhash chauraha, civil lines</p>
//           <p>Prayagraj ,Uttar Pradesh , India</p>
//         </p>
//         <p className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>
//           <p><IoCall />: +91-9876543210</p>
//           <p><MdMail />: pandeysachin8953.com</p>
//         </p>
//         <p className='lg:w-[80%] w-[100%] text-[15px] text-[white] lg:text-[18px] mt-[10px] font-bold'>You can connect with cartOne through</p>
//         </div>
//       </div>
//       <NewLetterBox/>
      
//     </div>
//   )
// }

// export default Contact



import React from 'react'
import Title from '../component/Title'
import contact from "../assets/contact.jpg"
import NewLetterBox from '../component/NewLetterBox'
import { useNavigate } from 'react-router-dom';
import { MdMail } from "react-icons/md";
import { IoLogoLinkedin, IoLogoGithub, IoCall } from "react-icons/io5";
import { FaSquareXTwitter } from "react-icons/fa6";

function Contact() {
  return (
    <div className='w-[99vw] min-h-[100vh] flex items-center justify-center flex-col bg-gradient-to-l from-[#141414] to-[#0c2025] gap-[50px] pt-[80px]'>
      <Title text1={'CONTACT'} text2={'US'}/>
      <div className='w-[100%] flex items-center justify-center flex-col lg:flex-row'>
        <div className='lg:w-[50%] w-[100%] flex items-center justify-center '>
          <img src={contact} alt="" className='lg:w-[70%] w-[80%] shadow-md shadow-black rounded-sm'/>
        </div>
        <div className='lg:w-[50%] w-[80%] flex items-start justify-center gap-[20px] flex-col mt-[20px] lg:mt-[0px]'>
          <p className='lg:w-[80%] w-[100%] text-[white] font-bold lg:text-[18px] text-[15px]'>Our Store</p>
          <div className='lg:w-[80%] w-[100%] text-[white] md:text-[16px] text-[13px]'>
            <p>211012, subhash chauraha, civil lines</p>
            <p>Prayagraj ,Uttar Pradesh , India</p>
          </div>
          <div className='lg:w-[80%] w-[100%] flex flex-col gap-[8px] text-[white] md:text-[16px] text-[13px]'>
            <div className="flex items-center gap-[8px]">
              <IoCall className="text-[20px] text-[#24e2d8]" />
              <span>: +91-8953605647</span>
            </div>
            <div className="flex items-center gap-[8px]">
              <MdMail className="text-[20px] text-[#24e2d8]" />
              <span>: pandeysachin8953.com</span>
            </div>
          </div>
          <p className='lg:w-[80%] w-[100%] text-[15px] text-[white] lg:text-[18px] mt-[10px] font-bold'>You can connect with cartOne through</p>
          <div className="flex gap-[18px] mt-[7px] lg:w-[80%] w-[100%] text-[#ccc]">
            <a
              href="https://github.com/Sachin23Pandey/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all hover:text-[#24e2d8] hover:bg-white hover:scale-110 p-2 rounded-full duration-200"
              title="GitHub"
            >
              <IoLogoGithub size={26} />
            </a>
            <a
              href="https://linkedin.com/in/sachin-pandey-9455a7262"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all hover:text-[#0077b5] hover:bg-white hover:scale-110 p-2 rounded-full duration-200"
              title="LinkedIn"
            >
              <IoLogoLinkedin size={26} />
            </a>
            <a
              href="https://x.com/Sachin23Pandey?t=GQbesCZoYvFXEK1uMw8Lqw&s=08 "
              target="_blank"
              rel="noopener noreferrer"
              className="transition-all hover:text-[#000000] hover:bg-white hover:scale-110 p-2 rounded-full duration-200"
              title="X (Twitter)"
            >
              <FaSquareXTwitter size={26} />
            </a>
          </div>
        </div>
      </div>
      <NewLetterBox/>
    </div>
  )
}

export default Contact
