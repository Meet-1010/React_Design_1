import React from 'react'

const Sec3 = () => {
  return (
    <div className="sec3 h-screen ml-3 mr-3 rounded-2xl overflow-hidden">

      <div className=" h-24 flex items-center px-6">
        <h1 className="text-[40px] font-[1]">OUR ADVANTAGES</h1>
      </div>
      <div className="grid grid-cols-2 grid-rows-4 gap-3 h-[calc(100vh-6rem)] p-4">

  {/* IMAGE 1 → col 1, rows 1–2 */}
  <div className="col-start-1 row-start-1 row-span-2 rounded-2xl overflow-hidden">
    <img
      src="/src/assets/chuck-fortner-LFVBohYmtgc-unsplash.jpg"
      className="w-full h-full object-cover"
      alt=""
    />
  </div>

  {/* TEXT 1 → col 2, row 1 */}
  <div className="col-start-2 row-start-1 bg-[#1e1e1e] rounded-2xl p-2 flex justify-between items-center">
    <div>
    <h1 className="tracking-widest text-sm mb-1">INDEPENDENT DESIGNERS</h1>
    <p className="text-gray-400 text-xs mt-1">
        Our platform celebrates independence of designers, offering <br />
        a deiverse range of fashion forward garments that reflect the creativity <br />
        and innovation of the artists behind them. Explore curated collections <br />
        showcasing unique creations by independent designers.
    </p>
    </div>
    <div className='flex gap-2 items-center'>
        <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
        <h4 className='font-stretch-50%'>LEARN MORE</h4>
    </div>
  </div>

  {/* TEXT 2 → col 2, row 2 */}
  <div className="col-start-2 row-start-2 bg-[#1e1e1e] rounded-2xl p-4 flex justify-between items-center">
    <div>
    <h1 className="tracking-widest text-sm mb-1">EXCLUSIVE & UNIQUE</h1>
    <p className="text-gray-400 text-xs mt-1">
        Indulge in curated collections showcasing exclusive, one-of-a-kind pieces, <br />
        each with its own story and charms. Experience the unique fashion <br />
        pieces that shows sophistication and individuality, curated <br />
        for those who seek exclusivity.
    </p>
    </div>
    <div className='flex gap-2 items-center'>
        <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
        <h4 className='font-stretch-50%'>LEARN MORE</h4>
    </div>
  </div>

  {/* TEXT 3 → col 1, row 3 */}
  <div className="col-start-1 row-start-3 bg-[#1e1e1e] rounded-2xl p-4 flex justify-between items-center">
    <div>
    <h1 className="tracking-widest text-sm mb-1">HIGH QUALITY</h1>
    <p className="text-gray-400 text-xs mt-1">
        Embrance superior craftsmanship with our meticulously curated <br />
        enduringly high-quality garments. Discover garments crafted <br />
        with atmost attention to detail and finest materials, promising <br />
        longetivity and timeless style.
    </p>
    </div>
    <div className='flex gap-2 items-center'>
        <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
        <h4 className='font-stretch-50%'>LEARN MORE</h4>
    </div>
  </div>

  {/* TEXT 4 → col 1, row 4 */}
  <div className="col-start-1 row-start-4 bg-[#1e1e1e] rounded-2xl p-4 flex justify-between items-center">
    <div>
    <h1 className="tracking-widest text-sm mb-1">ECO FRIENDLY</h1>
    <p className="text-gray-400 text-xs mt-1">
        Join our commitment to sustainability with eco-friendly fashion options, <br />
        stylish yet mindful of our planet. Explore guilt-free shopping with our <br />
        eco-conscious collections, crafted with planet-friendly materials and <br />
        ethical practices.
    </p>
    </div>
    <div className='flex gap-2 items-center'>
        <img className='upright' src="/src/assets/up-right-arrow.png" alt="" />
        <h4 className='font-stretch-50%'>LEARN MORE</h4>
    </div>
  </div>

  {/* IMAGE 2 → col 2, rows 3–4 */}
  <div className="col-start-2 row-start-3 row-span-2 rounded-2xl overflow-hidden">
    <img
      src="/src/assets/eduardo-goody-cGH2wvIpkxQ-unsplash.jpg"
      className="w-full h-full object-cover"
      alt=""
    />
  </div>

</div>



      
    </div>
  )
}

export default Sec3
