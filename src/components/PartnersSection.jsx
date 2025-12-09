// src/components/PartnersSection.jsx
import React, { useRef, useState } from 'react';
import Slider from 'react-slick';
import PartnerModal from './PartnerModal';
import { FiArrowDownLeft, FiChevronLeft, FiChevronRight } from 'react-icons/fi';


// Placeholder logos - replace with your actual partner logos
const logos = [
    'https://d1t78adged64l7.cloudfront.net/images/companies/1754302008_TMaartWAiE.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1746265677_z8PGfZ4iAP.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1746266255_ZNqPhWP3l9.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722250852_Njn1tesThE.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1763546290_2Uk0j9Q0dL.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715781471_DU8zV0JPA1.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715683038_teybldiMJz.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248929_7sLo83a2tx.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1720522318_35Ao3oaC1M.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248125_BHBcuwCqkP.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1716214136_wHamppNkAD.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715244422_PnSBRsuwEz.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715781268_zQK1sfkDBQ.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715244380_wecRRECK5X.webp?v=1764072492168'

];
const logos2 = [
    'https://d1t78adged64l7.cloudfront.net/images/companies/1746265365_ykpmOh2y4B.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1746265385_b268nLBy9v.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722249302_pc0FRu0CLk.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248287_bM7yZgnLDT.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722247974_67C3zLOA8x.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248073_NTrTw8STv8.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715781201_ZPRPIKfCTl.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248178_4SKBnUtDXS.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1722248156_Ny4xAd7vA7.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715781118_FnWDi1Chpz.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715244293_IeeUy2tJxC.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1720522421_5hNZJwNVx6.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1715244009_pXAq5fKXe3.webp?v=1764072492168',
    'https://d1t78adged64l7.cloudfront.net/images/companies/1753359511_cBU75qfq9O.webp?v=1764072492168',
    

];

const PartnersSection = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const sliderRef = useRef(null);
    
    const sliderSettings = {
        dots: false,
        infinite: false,
        speed: 500,
        slidesToShow: 6,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 0,
        arrows: false,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 4 } },
            { breakpoint: 600, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 2 } }
        ]
    };

    const maxSlides = Math.max(logos.length, logos2.length);

    const handlePrev = () => {
        if (sliderRef.current) {
            sliderRef.current.slickPrev();
        }
    };

    const handleNext = () => {
        if (sliderRef.current) {
            sliderRef.current.slickNext();
        }
    };
    

    return (
        <>
            <section className="container mx-auto py-16 text-center">
                <h2 className="text-3xl font-bold text-gray-800">Our Esteemed Partners</h2>
                <p className="text-gray-600 mt-2 mb-8">Avail Exclusive partnership benefits for your brand, clients and employees.</p>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#000066] text-white font-semibold px-8 py-3 rounded-md transition-colors"
                >
                    Partner with oladoc
                </button>

                 <div className="relative mt-12 p-8">
                    <button
                            type="button"
                            onClick={handlePrev}
                            className="absolute bottom-[41.5%] left-0 hidden md:inline-flex bg-white  w-15 h-15 items-center justify-center rounded-full shadow-xl border-[1px] border-[#dfe1e5] "
                        >
                           <FiChevronLeft className='text-[32px]'/>
                        </button>
                        <button
                            type="button"
                            onClick={handleNext}
                            className="absolute bottom-[45.5%] right-0 hidden md:inline-flex bg-white  w-15 h-15 items-center justify-center rounded-full shadow-xl border-[1px] border-[#dfe1e5] "
                        >
                            <FiChevronRight className='text-[24px]'/>
                        </button>
                    <Slider ref={sliderRef} {...sliderSettings}>
                        {Array.from({ length: maxSlides }).map((_, index) => (
                            <div key={index} className="">
                                {/* First logo from logos */}
                                {logos[index] && (
                                    <div className="p-[40px] bg-[#6060ff08] border-[1px] border-[#6060ff12]">
                                        <img
                                            src={logos[index]}
                                            alt={`Partner logo row 1 - ${index + 1}`}
                                            className="h-[79px] mx-auto object-contain"
                                        />
                                    </div>
                                )}

                                {/* Second logo from logos2 */}
                                {logos2[index] && (
                                    <div className="p-[40px] bg-[#6060ff08] border-[1px] border-[#6060ff12] mt-0">
                                        <img
                                            src={logos2[index]}
                                            alt={`Partner logo row 2 - ${index + 1}`}
                                            className="h-[79px] mx-auto object-contain"
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </Slider>
                </div>
            </section>
            
            <PartnerModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};

export default PartnersSection;