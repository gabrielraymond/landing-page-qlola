/**
 * Test Section Component
 * Simple section for testing navbar scroll behavior
 */

import React from 'react';

export const TestSection: React.FC = () => {
  return (
    <section className="lp-py-20 lp-px-6 lp-bg-gradient-to-b lp-from-white lp-to-gray-50">
      <div className="lp-max-w-7xl lp-mx-auto">
        <h2 className="lp-text-4xl lp-font-bold lp-text-center lp-text-gray-900 lp-mb-8">
          Test Section
        </h2>
        <p className="lp-text-center lp-text-gray-600 lp-text-lg lp-mb-12">
          Scroll up to see navbar behavior
        </p>
        
        <div className="lp-grid lp-grid-cols-1 md:lp-grid-cols-3 lp-gap-8">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="lp-bg-white lp-rounded-xl lp-shadow-lg lp-p-8 lp-border lp-border-gray-100"
            >
              <div className="lp-w-16 lp-h-16 lp-bg-blue-100 lp-rounded-full lp-flex lp-items-center lp-justify-center lp-mb-4">
                <span className="lp-text-2xl lp-font-bold lp-text-blue-600">{item}</span>
              </div>
              <h3 className="lp-text-xl lp-font-semibold lp-text-gray-900 lp-mb-3">
                Feature {item}
              </h3>
              <p className="lp-text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
          ))}
        </div>

        <div className="lp-mt-16 lp-h-96 lp-bg-blue-50 lp-rounded-xl lp-flex lp-items-center lp-justify-center">
          <p className="lp-text-gray-500 lp-text-lg">Additional content area</p>
        </div>
      </div>
    </section>
  );
};

export default TestSection;
