/**
 * FAQ Modal Component
 * 
 * Modal that slides up from bottom with FAQ content
 * Includes tabs and accordion for questions
 */

import React, { useState, useEffect } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  label: string;
  items: FAQItem[];
}

interface FAQModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories?: FAQCategory[];
}

export const FAQModal: React.FC<FAQModalProps> = ({
  isOpen,
  onClose,
  categories = [
    {
      id: 'tentang-qlola',
      label: 'Tentang Qlola',
      items: [
        {
          question: 'Apa itu Qlola?',
          answer: 'Qlola adalah platform digital banking dari BRI yang menyediakan berbagai layanan perbankan untuk memudahkan transaksi bisnis Anda.'
        },
        {
          question: 'Apa saja layanan yang tersedia pada QLola?',
          answer: 'QLola menyediakan berbagai layanan seperti Cash Management, Supply Chain Management, Foreign Exchange, dan Investment Service.'
        },
        {
          question: 'Apa saja keuntungan menggunakan QLola?',
          answer: 'QLola by BRI memiliki beberapa keuntungan yang dapat diperoleh Nasabah sebagai berikut:\n1. Memudahkan akses ke aplikasi layanan BRI seperti Cash Management, Supply Chain Management, Foreign Exchange dan Investment Service melalui Single Sign On\n2. Memantau aktivitas dan posisi keuangan perusahaan melalui layanan Financial Dashboard yang terintegrasi\n3. Mempermudah Nasabah dalam melakukan deal dan settlement jual beli valuta asing dengan rate yang kompetitif melalui Foreign Exchange\n4. Membantu Nasabah dalam memenuhi kebutuhan supply chain dan mengelola tagihan korporasi secara online melalui Supply Chain Management'
        }
      ]
    },
    {
      id: 'cara-registrasi',
      label: 'Cara Registrasi',
      items: [
        {
          question: 'Bagaimana cara mendaftar QLola?',
          answer: 'Untuk mendaftar QLola, Anda dapat menghubungi kantor cabang BRI terdekat atau menghubungi customer service kami di 1500001.'
        },
        {
          question: 'Apa saja persyaratan untuk mendaftar?',
          answer: 'Persyaratan pendaftaran meliputi dokumen perusahaan, NPWP, dan dokumen identitas pengurus perusahaan.'
        }
      ]
    }
  ]
}) => {
  const [activeTab, setActiveTab] = useState(categories[0]?.id || '');
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      onClose();
    }, 300);
  };

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const activeCategory = categories.find(cat => cat.id === activeTab);

  if (!isOpen && !isAnimating) return null;

  return (
    <div>
      {/* Backdrop */}
      <div
        className={`lp-fixed lp-inset-0 lp-bg-black lp-z-[100] lp-transition-opacity lp-duration-300 ${
          isAnimating ? 'lp-opacity-50' : 'lp-opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* Modal */}
      <div
        className={`lp-fixed lp-inset-x-0 lp-bottom-0 lp-top-0 lp-z-[101] lp-bg-white lp-rounded-t-3xl lp-flex lp-flex-col lp-transition-transform lp-duration-500 lp-ease-out ${
          isAnimating ? 'lp-translate-y-0' : 'lp-translate-y-full'
        }`}
      >
        {/* Header */}
        <div className="lp-flex lp-items-center lp-justify-between lp-p-6 lp-border-b lp-border-gray-200">
          <h2 className="lp-text-2xl lp-font-semibold lp-text-gray-900">FAQ</h2>
          <button
            onClick={handleClose}
            className="lp-w-10 lp-h-10 lp-flex lp-items-center lp-justify-center lp-rounded-full lp-text-gray-400 hover:lp-text-gray-600 hover:lp-bg-gray-100 lp-transition-all"
            aria-label="Close"
          >
            <svg className="lp-w-6 lp-h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="lp-flex-1 lp-overflow-y-auto">
          <div className="lp-max-w-5xl lp-mx-auto lp-p-6 md:lp-p-8 lg:lp-p-12">
            <div className="lp-grid lp-grid-cols-1 lg:lp-grid-cols-12 lp-gap-8">
              {/* Left Side - Title */}
              <div className="lg:lp-col-span-4">
                <h3 className="lp-text-2xl md:lp-text-3xl lp-font-normal lp-text-gray-900 lp-leading-tight">
                  Informasi Lanjutan tentang Qlola
                </h3>
              </div>

              {/* Right Side - Tabs and Accordion */}
              <div className="lg:lp-col-span-8">
                {/* Tabs */}
                <div className="lp-flex lp-gap-1.5 lp-mb-6">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => {
                        setActiveTab(category.id);
                        setExpandedIndex(null);
                      }}
                      className={`lp-px-10 lp-py-4 lp-rounded-3xl lp-text-base lp-font-semibold lp-transition-all lp-duration-[400ms] lp-ease-in-out lp-whitespace-nowrap ${
                        activeTab === category.id
                          ? 'lp-text-white lp-shadow-md lp-scale-[1.02]'
                          : 'lp-bg-transparent lp-text-gray-600 hover:lp-bg-gray-100 lp-scale-100'
                      }`}
                      style={{
                        backgroundColor: activeTab === category.id ? '#0059C9' : 'transparent',
                        height: '64px'
                      }}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>

                {/* Accordion */}
                <div className="lp-space-y-0 lp-px-10 lp-py-4 lp-bg-[#EFF7FF] lp-rounded-[24px]">
                  {activeCategory?.items.map((item, index) => (
                    <div
                      key={index}
                      className="lp-border-b lp-border-gray-200 last:lp-border-b-0"
                    >
                      {/* Question */}
                      <button
                        onClick={() => toggleAccordion(index)}
                        className="lp-w-full lp-flex lp-items-center lp-justify-between lp-py-5 lp-text-left lp-transition-colors lp-duration-200"
                      >
                        <span className="lp-text-base lp-font-medium lp-text-gray-700 lp-pr-4">
                          {item.question}
                        </span>
                        <svg
                          className={`lp-w-5 lp-h-5 lp-flex-shrink-0 lp-transition-all lp-duration-500 lp-ease-in-out ${
                            expandedIndex === index 
                              ? 'lp-rotate-180 lp-text-blue-600' 
                              : 'lp-text-gray-400'
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>

                      {/* Answer */}
                      <div
                        className={`lp-transition-all lp-duration-500 lp-ease-in-out ${
                          expandedIndex === index 
                            ? 'lp-max-h-[1000px] lp-opacity-100' 
                            : 'lp-max-h-0 lp-opacity-0'
                        }`}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="lp-pb-5 lp-pt-2">
                          <div className="lp-text-sm lp-text-gray-600 lp-leading-relaxed lp-whitespace-pre-line">
                            {item.answer}
                          </div>
                          {expandedIndex === index && item.answer.includes('\n') && (
                            <button className="lp-text-blue-600 lp-text-sm lp-font-semibold lp-mt-3 hover:lp-underline lp-transition-all">
                              Selengkapnya
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQModal;
