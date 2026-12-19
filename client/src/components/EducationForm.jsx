import { GraduationCap, Plus, Trash2 } from 'lucide-react'
import React from 'react'

const EducationForm = ({data, onChange}) => {

    const addEducation = () => {
        const newEducation = {
            institution: "",
            degree: "",
            field: "",
            graduation_date: "",
            gpa: ""
        }

        onChange([...data, newEducation])
    }

    const removeEducation = (index) => {
        const updatedEducation = data.filter((_, i) => i !== index)
        onChange(updatedEducation)
    }

    const updateEducation = (index, field, value) => {
        const updatedEducation = [...data]
        updatedEducation[index] = {...updatedEducation[index], [field]: value}
        onChange(updatedEducation)
    }

  return (
    <div className='space-y-6'>
        <div className='flex items-center justify-between'>
            <div>
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Education</h3>
                <p className='text-sm text-gray-500'>Add your educational background</p>
            </div>

            <button onClick={addEducation} className='flex items-center gap-2 px-3 py-1 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors'>
                <Plus className='size-4'/>
                Add Education
            </button>
        </div>

        {
            data.length === 0 ? (
                <div className='flex flex-col items-center text-center py-8 text-gray-500'>
                    <GraduationCap className='w-12 h-12 max-auto mb-3 text-gray-300'/>
                    <p className='text-sm'>No education added yet</p>
                    <p className='text-sm'>Click "Add Education" to get started</p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {data.map((education, index) => (
                        <div key={index} className='p-4 border border-gray-200 rounded-lg space-y-3'>
                            <div className='flex justify-between items-start'>
                                <h4>Education #{index+1}</h4>
                                <button onClick={() => removeEducation(index)} className='text-red-500 hover:text-red-700 transition-colors'>
                                    <Trash2 className='size-4' />
                                </button>
                            </div>

                            <div className='grid md:grid-cols-2 gap-3'>
                                <input onChange={(e) => updateEducation(index, "institution", e.target.value)} type="text" value={education.institution || ''} placeholder='Institution Name' className='px-3 py-2 text-sm rounded-lg' />
                                <input onChange={(e) => updateEducation(index, "degree", e.target.value)} type="text" value={education.degree || ''} placeholder='Degree' className='px-3 py-2 text-sm rounded-lg' />
                                <input onChange={(e) => updateEducation(index, "field", e.target.value)} type="text" value={education.field || ''} placeholder='Field of Study' className='px-3 py-2 text-sm rounded-lg' />
                                <input onChange={(e) => updateEducation(index, "graduation_date", e.target.value)} type="month" value={education.graduation_date || ''} className='px-3 py-2 text-sm rounded-lg' />
                                <input onChange={(e) => updateEducation(index, "gpa", e.target.value)} type="text" value={education.gpa || ''} placeholder='GPA' className='px-3 py-2 text-sm rounded-lg' />
                            </div>
                        </div>
                    ))}
                </div>
            )
        }
    </div>
  )
}

export default EducationForm