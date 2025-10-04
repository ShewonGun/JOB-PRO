import React from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { CATEGORIES, JOB_TYPES } from '../../../utils/data'
import SalaryRangeSlider from '../../../components/input/salaryRangeSlider'

const FilterSection = ({ title, isExpanded, onToggle, children }) => {
  return (
    <div className='border-b border-gray-200 mb-4 pb-4 last:border-b-0'>
      <button
        onClick={onToggle}
        className='flex items-center justify-between w-full text-left font-semibold text-gray-900 mb-3 hover:text-blue-600 transition-colors'>
          {title}
          {isExpanded ? (
              <ChevronUp className='w-4 h-4' />
          ) : (
              <ChevronDown className='w-4 h-4 ' />
          )}
      </button>
      {isExpanded && children}
    </div>
  )
}

const FilterContent = ({
    toggleSection,
    clearAllFilters,
    expandedSections,
    filters,
    handleFilterChange
}) => {
  return (
    <div>
      <div className='flex items-center justify-between mb-6'>
        <button
          onClick={clearAllFilters}
          className='text-blue-600 hover:text-blue-700 font-semibold text-sm'>
            Clear All
        </button>
      </div>

      <FilterSection
        title='Job Type'
        isExpanded={expandedSections?.jobType}
        onToggle={() => toggleSection('jobType')}
      >
        <div className='space-y-2'>
            {JOB_TYPES.map((type) => (
                <label key={type.value} className='flex items-center space-x-2 cursor-pointer'>
                    <input
                        type='checkbox'
                        checked={filters?.type === type.value}
                        onChange={(e) => handleFilterChange('type', e.target.checked ? type.value : '')}
                        className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                    />
                    <span className='text-sm text-gray-700'>{type.value}</span>
                </label>
            ))}
        </div>
      </FilterSection>

      <FilterSection
        title="Salary Range"
        isExpanded={expandedSections.salaryRange}
        onToggle={() => toggleSection('salaryRange')}
      >
        <SalaryRangeSlider filters={filters} handleFilterChange={handleFilterChange} />
      </FilterSection>

      <FilterSection
        title="Category"
        isExpanded={expandedSections.categories}
        onToggle={() => toggleSection('categories')}
      >
        <div className='space-y-2'>
            {CATEGORIES.map((type) => (
                <label key={type.value} className='flex items-center space-x-2 cursor-pointer'>
                    <input
                        type='checkbox'
                        checked={filters?.category === type.value}
                        onChange={(e) => handleFilterChange('category', e.target.checked ? type.value : '')}
                        className='rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                    />
                    <span className='text-sm text-gray-700'>{type.value}</span>
                </label>
            ))}
        </div>
      </FilterSection>
    </div>
  )
}

export default FilterContent