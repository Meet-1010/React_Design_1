import React from 'react'

const Sec2 = () => {
  return (
    <div className='sec2 h-screen rounded-2xl ml-3 mr-3 mt-3'>
        <div className="slide flex justify-between items-center">
            <div className="slidecard bg-[#1e1e1e] h-50 text-center">
                <h1>INDEPENDENCY</h1>
                <p className='mt-4 font-stretch-50% font-light'>Explore the creativity of independent<br />designers from around the globe.</p>
                <div className='flex justify-center items-center gap-2.5 mt-5'>
                    <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
                    <h4 className='font-stretch-50%'>LEARN MORE</h4>
                </div>                
            </div>
            <div className="slidecard bg-[#1e1e1e] h-50 text-center">
                <h1>UNIQUITY</h1>
                <p className='mt-4 font-stretch-50% font-light'>Discover the charm of unique pieces<br />that stand out effortlessly.</p>
                <div className='flex justify-center items-center gap-2.5 mt-5'>
                    <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
                    <h4 className='font-stretch-50%'>LEARN MORE</h4>
                </div>
            </div>
            <div className="slidecard bg-[#1e1e1e] h-50 text-center">
                <h1>QUALITY</h1>
                <p className='mt-4 font-stretch-50% font-light'>Experience unparalleled<br />craftmanship and attention to detail.</p>
                <div className='flex justify-center items-center gap-2.5 mt-5'>
                    <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
                    <h4 className='font-stretch-50%'>LEARN MORE</h4>
                </div>
            </div>
            <div className="slidecard bg-[#1e1e1e] h-50 text-center">
                <h1>SUSTAINABILTY</h1>
                <p className='mt-4 font-stretch-50% font-light'>Embrance eco-coincious fashion choices<br />without compromising on style.</p>
                <div className='flex justify-center items-center gap-2.5 mt-5'>
                    <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
                    <h4 className='font-stretch-50%'>LEARN MORE</h4>
                </div>
            </div>
        </div>
        <div className="data py-3 px-15 mt-2 h-40">
            <div className="datacards flex justify-between items-center mt-3">
                <div className="dcard bg-black p-5">
                    <h6 className='text-[12px]'>DESIGNERS</h6>
                    <h3 className='text-[35px]'>150+</h3>
                </div> 
                <div className="dcard bg-black p-5">
                    <h6 className='text-[12px]'>CLIENTS</h6>
                    <h3 className='text-[35px]'>500+</h3>
                </div>
                <div className="dcard bg-black p-5">
                    <h6 className='text-[12px]'>MASTERPIECES</h6>
                    <h3 className='text-[35px]'>20K+</h3>
                </div>
                <div className="dcard bg-black p-5">
                    <h6 className='text-[12px]'>EVENTS</h6>
                    <h3 className='text-[35px]'>50+</h3>
                </div>
            </div>
        </div>
        <div className='flex justify-between items-center'>
            <div className="inleft bg-amber-800 p-9 rounded-2xl">
                <h1 className='text-[10px]'>ABOUT</h1>
                <h1 className='text-[40px] mt-10'>WHERE FASHION MEETS</h1>
                <h1 className='text-[40px] mt-0'>FREEDOM</h1>
                <div className='flex gap-10 mt-5'>
                    <p className='text-[12px]'>
                        We believe that fashion should be <br></br>
                        an expression of individuality. We encourage<br/>
                        creativity and originality in every item we<br></br>
                        offer, presenting customers with exclusive<br></br>
                        collections from independent designers.<br></br>
                        With a commitment to forsecuring<br></br>
                        a community of creativity and innovation.
                    </p>
                    <p className='text-[12px]'>
                        We strive to connect designers with fashion<br></br>
                        enthusiasts who appreciate the artistry and<br></br>
                        individuality behind each piece. Driven<br></br>
                        by our dedication to authenticity, we create<br></br>
                        each collection with a keen eye for unique <br />
                        designs that inspire confidence and <br />
                        self expression.
                    </p>
                </div>
            </div>
            <div className="inright">
                
            </div>
        </div>
    </div>
  )
}

export default Sec2