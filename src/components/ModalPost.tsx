import React, { useEffect, useState } from 'react';
import type { ApiData, SectionsHomeAbout } from '@/interfaces/dbData';

interface modalpostProps {
  dataGlobal: ApiData;
}

export const ModalPost: React.FC<modalpostProps> = ({ dataGlobal }) => {
  const [showModal, setShowModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowModal(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const dataBlocks = dataGlobal?.sectionsHomeAbout.filter(
    (section: SectionsHomeAbout) => section.section === 'blocks'
  );
  const images = dataBlocks[8]?.additionalImages || [];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <div>
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Fondo oscuro */}
          <div
            className="fixed inset-0 bg-black bg-opacity-70 z-20"
            onClick={() => setShowModal(false)}
          />

          {/* Modal */}
          <div
            className="relative z-30 transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition duration-300 ease-out scale-100 opacity-100 w-[300px] md:w-[500px] h-[400px] md:h-[550px]"
          >
            {/* Cerrar */}
            <button
              className="absolute top-3 right-3 px-2 rounded-full bg-gray-200 hover:bg-gray-300 z-40"
              onClick={() => setShowModal(false)}
            >
              <i className="fa fa-times"></i>
            </button>

            {/* Imagen actual */}
            <div className="w-full h-full relative">
              <img
                src={images[currentIndex]}
                alt={`modal_image_${currentIndex}`}
                className="w-full h-full object-cover"
              />

              {/* Botones de navegación */}
              {images.length > 1 && (
                <>
                  <button
                    className={`absolute top-1/2 left-2 transform -translate-y-1/2 bg-white bg-opacity-60 hover:bg-opacity-80 rounded-full p-2 shadow z-40`}
                    onClick={handlePrev}
                  >
                    <i className="fa fa-chevron-left"></i>
                  </button>
                  <button
                    className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-white bg-opacity-60 hover:bg-opacity-80 rounded-full p-2 shadow z-40"
                    onClick={handleNext}
                  >
                    <i className="fa fa-chevron-right"></i>
                  </button>
                </>
              )}

              {/* Indicadores */}
              {images.length > 1 && (
                <div className="absolute bottom-4 w-full flex justify-center space-x-2 z-40">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        i === currentIndex
                          ? 'bg-white'
                          : 'bg-white bg-opacity-50 hover:bg-opacity-80'
                      }`}
                      onClick={() => setCurrentIndex(i)}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
