import React, { useState, useEffect } from 'react';
import LazyImage from "@/components/LazyImage";
import type { ApiData } from "@/interfaces/dbData";
import ButtonContent_2 from '@/components/button/ButtonContent_2';

interface SocialMediaHomeProps {
    dataGlobal: ApiData;
}

const SocialMediaHome: React.FC<SocialMediaHomeProps> = ({ dataGlobal }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [visibleSlides, setVisibleSlides] = useState(4);
    const combinedArray = [...dataGlobal.directorios, ...dataGlobal.redesSociales];
    const slideWidth = 250; // Ancho de cada slide

    useEffect(() => {
        // Ajuste de slides visibles basado en el ancho de la ventana
        const updateVisibleSlides = () => {
            setVisibleSlides(window.innerWidth < 768 ? 2 : 4);
        };

        // Configura la navegación automática
        const intervalId = setInterval(() => {
            setCurrentIndex(prevIndex => {
                const newIndex = prevIndex + 1;
                return newIndex % combinedArray.length; // Reinicia el índice al llegar al final del arreglo
            });
        }, 1000); // Cambia cada 3000 milisegundos (3 segundos)

        // Agrega un evento para manejar el cambio de tamaño
        window.addEventListener('resize', updateVisibleSlides);
        updateVisibleSlides();  // Llama inmediatamente para establecer el valor inicial

        return () => {
            clearInterval(intervalId);
            window.removeEventListener('resize', updateVisibleSlides);
        };
    }, [visibleSlides, combinedArray.length]);

    return (
        <div className="mb-10">
            <div className=" w-3/4 mx-auto flex flex-col md:flex-row justify-between items-center pb-10 md:pb-0">
                <a
                    href={dataGlobal.gmb.length ? dataGlobal.gmb : '/'}
                    aria-label="Google my Business"
                    target={dataGlobal.gmb.length ? "_blank" : "_self"}
                >
                    <LazyImage
                        src={"https://firebasestorage.googleapis.com/v0/b/clientesimages.appspot.com/o/directorios%2Fgmb-reviews.png?alt=media&token=791a077e-6f07-4a18-9226-32c0bf9cb2d1"}
                        alt={"Google my Business"}
                        className="w-52 h-52 object-contain aspect-auto"
                        height={200}
                    />
                </a>
                <div className="pb-5">
                    <h2 className="text-5xl font-bold capitalize">Find Us on</h2>
                </div>
                <div>
                    <ButtonContent_2 titleBtn="Write A Review" gmbUrl linkBtn={dataGlobal.gmb.length ? dataGlobal.gmb : '/'} />
                </div>
            </div>

            {
                combinedArray.length >= 5 ? (
                    <div className="w-11/12 md:w-3/4 mx-auto overflow-hidden relative">

                        <div className="flex justify-start items-center transition-transform duration-300" style={{ transform: `translateX(-${currentIndex * slideWidth}px)` }}>
                            {/* Duplica visualmente el arreglo para un bucle sin interrupciones */}
                            {[...combinedArray, ...combinedArray].map((item, index) => (
                                <div key={index} className="min-w-[250px] flex justify-start items-center" style={{ width: `${slideWidth}px` }}>
                                    <a href={item.link} target="_blank" className="flex items-center h-full p-3">
                                        <LazyImage
                                            src={item.logo}
                                            alt={item.name}
                                            className="w-full h-auto object-contain aspect-auto"
                                            height={150}
                                        />
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                )
                    :

                    (
                        <div className="flex flex-wrap justify-center items-center gap-5">
                            {
                                combinedArray.length > 0 && combinedArray.map((item, index) => (
                                    <a key={index} href={item.link} target="_blank" className="flex items-center h-full p-3">
                                        <LazyImage
                                            src={item.logo}
                                            alt={item.name}
                                            className="w-[250px] h-auto object-contain aspect-auto"
                                            height={150}
                                        />
                                    </a>
                                ))
                            }
                        </div>
                    )

            }

        </div>
    );
};

export default SocialMediaHome;